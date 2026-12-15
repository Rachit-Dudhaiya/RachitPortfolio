import { useState, useEffect, useCallback } from 'react';
import { projectsData, ProjectSpreadData } from '../data/projectsData';

export function useProjects() {
  const [customProjects, setCustomProjects] = useState<ProjectSpreadData[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/projects', { credentials: 'include' });
      if (!res.ok) return;
      const data = (await res.json()) as { projects?: ProjectSpreadData[] };
      if (Array.isArray(data.projects)) {
        setCustomProjects(data.projects);
      }
    } catch {
      // Fallback cleanly to built-in projectsData if API is unavailable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const builtInSlugs = new Set(projectsData.map((p) => p.slug));
  const overridesBySlug = new Map(customProjects.map((p) => [p.slug, p]));

  // Purely new projects first, followed by built-in projects (with any saved edits applied in-place)
  const brandNewProjects = customProjects.filter((p) => !builtInSlugs.has(p.slug));
  const mergedBuiltIns = projectsData.map((p) => overridesBySlug.get(p.slug) || p);
  const projects: ProjectSpreadData[] = [...brandNewProjects, ...mergedBuiltIns];

  return {
    projects,
    customProjects,
    builtInSlugs,
    overriddenSlugs: new Set(customProjects.map((p) => p.slug)),
    loading,
    refresh,
  };
}
