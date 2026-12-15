import fs from 'node:fs';
import path from 'node:path';

export interface StoredProject {
  slug: string;
  year: string;
  title: string;
  category: string;
  oneLiner: string;
  role: string;
  team: string;
  stack: string[];
  problem: string[];
  decisions: { decision: string; reason: string }[];
  outcome: string;
  retrospective: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  imageCaption?: string;
  spreadNumber: string;
  stampedDate: string;
  processNotes: { text: string; arrowDirection?: 'up-right' | 'down-right' | 'left'; target: string }[];
  highlightPhrase: string;
  createdAt: string;
  isCustom?: boolean;
}

const KV_KEY = 'portfolio:custom_projects';

function getKvConfig() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  return { url, token, enabled: Boolean(url && token) };
}

function getLocalFilePath(): string {
  if (process.env.VERCEL) {
    return path.join('/tmp', 'portfolio-custom-projects.json');
  }
  return path.resolve(process.cwd(), 'data', 'custom-projects.json');
}

export function getStorageMode(): 'kv' | 'local-file' | 'vercel-tmp' {
  if (getKvConfig().enabled) return 'kv';
  return process.env.VERCEL ? 'vercel-tmp' : 'local-file';
}

export async function listCustomProjects(): Promise<StoredProject[]> {
  const kv = getKvConfig();
  if (kv.enabled) {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
    });
    if (!res.ok) {
      throw new Error(`KV read failed (${res.status})`);
    }
    const json = (await res.json()) as { result?: string | null };
    if (!json.result) return [];
    const parsed = JSON.parse(json.result);
    return Array.isArray(parsed) ? parsed : [];
  }

  const filePath = getLocalFilePath();
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveCustomProjects(projects: StoredProject[]): Promise<void> {
  const kv = getKvConfig();
  if (kv.enabled) {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(KV_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(JSON.stringify(projects)),
    });
    if (!res.ok) {
      throw new Error(`KV write failed (${res.status})`);
    }
    return;
  }

  const filePath = getLocalFilePath();
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(projects, null, 2), 'utf8');
}
