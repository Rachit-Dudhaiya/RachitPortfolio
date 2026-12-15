import type { ServerResponse } from 'node:http';
import { ApiRequest, readJsonBody, sendJson } from './_lib/http.js';
import { getSessionFromRequest } from './_lib/auth.js';
import {
  listCustomProjects,
  saveCustomProjects,
  getStorageMode,
  StoredProject,
} from './_lib/store.js';

interface ProjectInputBody {
  slug?: string;
  title?: string;
  category?: string;
  year?: string;
  oneLiner?: string;
  stack?: string[] | string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `project-${Date.now()}`
  );
}

function isSafeHttpOrAssetUrl(url: string | undefined): boolean {
  if (!url) return true;
  if (url.startsWith('/') || url.startsWith('data:image/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function parseProjectInput(body: ProjectInputBody) {
  const title = (body.title || '').trim();
  const category = (body.category || 'Web Application').trim();
  const year = (body.year || String(new Date().getFullYear())).trim();
  const oneLiner = (body.oneLiner || '').trim();
  const liveUrl = (body.liveUrl || '').trim();
  const githubUrl = (body.githubUrl || '').trim();
  const image = (body.image || '').trim();

  if (!title || !oneLiner || !image) {
    throw new Error('Title, description, and project image are required.');
  }

  if (!isSafeHttpOrAssetUrl(image) || !isSafeHttpOrAssetUrl(liveUrl) || !isSafeHttpOrAssetUrl(githubUrl)) {
    throw new Error('Invalid URL scheme detected.');
  }

  const stackArray = Array.isArray(body.stack)
    ? body.stack.map((s) => String(s).trim()).filter(Boolean)
    : String(body.stack || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  return {
    title,
    category,
    year,
    oneLiner,
    liveUrl: liveUrl || undefined,
    githubUrl: githubUrl || undefined,
    image,
    stack: stackArray.length > 0 ? stackArray : ['React', 'TypeScript'],
  };
}

function buildStoredProject(
  slug: string,
  parsed: ReturnType<typeof parseProjectInput>,
  existingRecord?: StoredProject
): StoredProject {
  return {
    ...(existingRecord || {}),
    slug,
    year: parsed.year,
    title: parsed.title,
    category: parsed.category,
    oneLiner: parsed.oneLiner,
    role: existingRecord?.role || 'Full-Stack Developer',
    team: existingRecord?.team || 'Personal / Client Project',
    stack: parsed.stack,
    problem: existingRecord?.problem || [parsed.oneLiner],
    decisions: existingRecord?.decisions || [
      {
        decision: 'Architected for clean UI, responsive breakpoints, and fast load performance.',
        reason: 'Ensures a dependable experience across desktop and mobile devices.',
      },
    ],
    outcome: existingRecord?.outcome || parsed.oneLiner,
    retrospective: existingRecord?.retrospective || [],
    liveUrl: parsed.liveUrl,
    githubUrl: parsed.githubUrl,
    image: parsed.image,
    imageCaption: `${parsed.title} — ${parsed.category}`,
    spreadNumber: existingRecord?.spreadNumber || 'NEW',
    stampedDate:
      existingRecord?.stampedDate ||
      new Date()
        .toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
        .toUpperCase(),
    processNotes: existingRecord?.processNotes || [],
    highlightPhrase: existingRecord?.highlightPhrase || parsed.category,
    createdAt: existingRecord?.createdAt || new Date().toISOString(),
    isCustom: true,
  };
}

export default async function handler(req: ApiRequest, res: ServerResponse): Promise<void> {
  if (req.method === 'GET') {
    try {
      const projects = await listCustomProjects();
      sendJson(res, 200, { projects, storageMode: getStorageMode() });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load projects';
      sendJson(res, 500, { error: msg });
    }
    return;
  }

  // All mutating methods require an authenticated admin session cookie
  const session = getSessionFromRequest(req);
  if (!session) {
    sendJson(res, 401, { error: 'Unauthorized. Please log in at /admin.' });
    return;
  }

  if (req.method === 'POST') {
    try {
      const body = await readJsonBody<ProjectInputBody>(req);
      const parsed = parseProjectInput(body);

      const existing = await listCustomProjects();
      let slug = slugify(parsed.title);
      if (existing.some((p) => p.slug === slug)) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }

      const newProject = buildStoredProject(slug, parsed);
      const updated = [newProject, ...existing];
      await saveCustomProjects(updated);
      sendJson(res, 201, { project: newProject, storageMode: getStorageMode() });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create project';
      sendJson(res, 400, { error: msg });
    }
    return;
  }

  if (req.method === 'PUT') {
    try {
      const body = await readJsonBody<ProjectInputBody>(req);
      const slug = (body.slug || '').trim();
      if (!slug) {
        sendJson(res, 400, { error: 'Project slug is required to update.' });
        return;
      }

      const parsed = parseProjectInput(body);
      const existing = await listCustomProjects();
      const idx = existing.findIndex((p) => p.slug === slug);

      const updatedProject = buildStoredProject(slug, parsed, idx >= 0 ? existing[idx] : undefined);
      const nextList =
        idx >= 0
          ? existing.map((p, i) => (i === idx ? updatedProject : p))
          : [updatedProject, ...existing];

      await saveCustomProjects(nextList);
      sendJson(res, 200, { project: updatedProject, storageMode: getStorageMode() });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update project';
      sendJson(res, 400, { error: msg });
    }
    return;
  }

  if (req.method === 'DELETE') {
    try {
      const reqUrl = new URL(req.url || '/', 'http://localhost');
      const slug = reqUrl.searchParams.get('slug') || '';
      if (!slug) {
        sendJson(res, 400, { error: 'Missing slug query parameter.' });
        return;
      }
      const existing = await listCustomProjects();
      const filtered = existing.filter((p) => p.slug !== slug);
      await saveCustomProjects(filtered);
      sendJson(res, 200, { deleted: slug, projects: filtered });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete project';
      sendJson(res, 500, { error: msg });
    }
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed' });
}
