import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  Upload,
  Eye,
  EyeOff,
  ArrowUpRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { ProjectSpreadData } from '../data/projectsData';

interface SessionState {
  loading: boolean;
  authenticated: boolean;
  configured: boolean;
  email?: string;
  storageMode?: 'kv' | 'local-file' | 'vercel-tmp';
}

function compressImageToDataUrl(file: File, maxWidth = 1280, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export const AdminPage: React.FC = () => {
  const { projects, builtInSlugs, overriddenSlugs, refresh } = useProjects();

  const [session, setSession] = useState<SessionState>({
    loading: true,
    authenticated: false,
    configured: true,
  });

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Project create/edit form state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Application');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [oneLiner, setOneLiner] = useState('');
  const [stackInput, setStackInput] = useState('React, TypeScript, Tailwind CSS');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [postMessage, setPostMessage] = useState('');
  const [postError, setPostError] = useState('');

  const resetForm = () => {
    setEditingSlug(null);
    setTitle('');
    setCategory('Web Application');
    setYear(String(new Date().getFullYear()));
    setOneLiner('');
    setStackInput('React, TypeScript, Tailwind CSS');
    setLiveUrl('');
    setGithubUrl('');
    setImageUrl('');
  };

  const startEdit = (proj: ProjectSpreadData) => {
    setEditingSlug(proj.slug);
    setTitle(proj.title);
    setCategory(proj.category);
    setYear(proj.year);
    setOneLiner(proj.oneLiner);
    setStackInput(proj.stack.join(', '));
    setLiveUrl(proj.liveUrl || '');
    setGithubUrl(proj.githubUrl || '');
    setImageUrl(proj.image);
    setPostError('');
    setPostMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/session', { credentials: 'include' });
      const data = await res.json();
      setSession({
        loading: false,
        authenticated: Boolean(data.authenticated),
        configured: data.configured !== false,
        email: data.email,
        storageMode: data.storageMode,
      });
    } catch {
      setSession({ loading: false, authenticated: false, configured: false });
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
      } else {
        setLoginPassword('');
        await checkSession();
        await refresh();
      }
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    setSession((prev) => ({ ...prev, authenticated: false, email: undefined }));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setImageUrl(compressed);
      setPostError('');
    } catch {
      setPostError('Could not process the selected image file.');
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setPostError('');
    setPostMessage('');
    setSaving(true);

    const isEditing = Boolean(editingSlug);
    try {
      const res = await fetch('/api/projects', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          slug: editingSlug || undefined,
          title,
          category,
          year,
          oneLiner,
          stack: stackInput,
          liveUrl,
          githubUrl,
          image: imageUrl || '/assets/projects/panarait.png',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPostError(data.error || 'Failed to save project.');
      } else {
        setPostMessage(
          isEditing
            ? `"${data.project.title}" updated successfully across your portfolio.`
            : `"${data.project.title}" published live to Projects & Landing Page.`
        );
        resetForm();
        await refresh();
      }
    } catch {
      setPostError('Network error while saving project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOrReset = async (slug: string) => {
    try {
      const res = await fetch(`/api/projects?slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        if (editingSlug === slug) resetForm();
        await refresh();
      }
    } catch {
      // Ignore transient error
    }
  };

  if (session.loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs text-pencil">
        Verifying admin session...
      </div>
    );
  }

  /* =========================================================================
     UNAUTHENTICATED: SECURE LOGIN GATE
  ========================================================================= */
  if (!session.authenticated) {
    return (
      <div className="py-16 sm:py-24 max-w-md mx-auto">
        <div className="bg-paper-deep border border-rule rounded-[20px] p-8 shadow-page space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-paper border border-rule flex items-center justify-center text-vermillion">
              <Lock className="w-4 h-4" />
            </div>
            <span className="mono-label text-vermillion font-semibold block pt-1">
              // RESTRICTED ACCESS
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              Admin Sign In
            </h1>
            <p className="text-sm text-pencil">
              Sign in with your administrator credentials to publish or edit portfolio projects.
            </p>
          </div>

          {!session.configured && (
            <div className="p-3.5 rounded-[10px] bg-paper border border-vermillion/40 text-xs font-mono text-vermillion">
              Server auth variables (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`) are not configured yet in this environment.
            </div>
          )}

          {authError && (
            <div className="p-3 rounded-[10px] bg-[#FFF1F0] border border-[#FFA39E] text-xs font-mono text-[#CF1322]">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="mono-label block text-ink font-bold">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Enter admin email"
                className="form-input"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="mono-label block text-ink font-bold">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="form-input pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-pencil hover:text-ink cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="btn-solid w-full text-sm mt-2 disabled:opacity-50"
            >
              {loggingIn ? 'Verifying...' : 'Sign In to Admin →'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* =========================================================================
     AUTHENTICATED: PROJECT PUBLISHER & EDITOR DASHBOARD
  ========================================================================= */
  return (
    <div className="pt-8 sm:pt-12 pb-16 max-w-site mx-auto space-y-12">
      {/* Top Status Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rule pb-6">
        <div className="space-y-1">
          <span className="mono-label text-vermillion font-semibold block">
            // ADMIN STUDIO · {session.email}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            Manage Projects
          </h1>
          <p className="text-xs font-mono text-pencil">
            Storage mode:{' '}
            <strong className="text-ink">
              {session.storageMode === 'kv'
                ? 'Persistent Cloud KV'
                : session.storageMode === 'vercel-tmp'
                ? 'Vercel Ephemeral (/tmp — add KV_REST_API_URL for permanent cloud sync)'
                : 'Local JSON Store (data/custom-projects.json)'}
            </strong>
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rule bg-paper-deep text-ink hover:border-ink font-mono text-xs font-medium transition-colors"
          >
            <span>View Live Page</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-paper hover:bg-[#2f2d29] font-mono text-xs font-medium transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT (7 cols): Create / Edit Project Form */}
        <div className="lg:col-span-7 bg-paper-deep border border-rule rounded-[20px] p-6 sm:p-8 shadow-page space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {editingSlug ? (
                <Pencil className="w-5 h-5 text-vermillion" />
              ) : (
                <Plus className="w-5 h-5 text-vermillion" />
              )}
              <h2 className="font-display font-bold text-xl text-ink">
                {editingSlug ? `Edit Project` : 'Post New Project'}
              </h2>
            </div>

            {editingSlug && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-paper border border-rule text-xs font-mono text-pencil hover:text-ink hover:border-ink transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Cancel Edit</span>
              </button>
            )}
          </div>

          {postMessage && (
            <div className="p-3.5 rounded-[12px] bg-paper border border-vermillion/40 text-xs font-mono text-ink flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-vermillion shrink-0" />
              <span>{postMessage}</span>
            </div>
          )}

          {postError && (
            <div className="p-3 rounded-[10px] bg-[#FFF1F0] border border-[#FFA39E] text-xs font-mono text-[#CF1322]">
              {postError}
            </div>
          )}

          <form onSubmit={handleSaveProject} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="p-title" className="mono-label block text-ink font-bold">
                  Project Title
                </label>
                <input
                  id="p-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. MedicineAssist AI"
                  className="form-input"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="p-year" className="mono-label block text-ink font-bold">
                  Year
                </label>
                <input
                  id="p-year"
                  type="text"
                  required
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2026"
                  className="form-input"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="p-category" className="mono-label block text-ink font-bold">
                Category
              </label>
              <input
                id="p-category"
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Web Application / Flutter Application"
                className="form-input"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="p-desc" className="mono-label block text-ink font-bold">
                Short Description
              </label>
              <textarea
                id="p-desc"
                required
                rows={3}
                value={oneLiner}
                onChange={(e) => setOneLiner(e.target.value)}
                placeholder="Describe what the project does in 1–2 crisp sentences..."
                className="form-input resize-y"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="p-stack" className="mono-label block text-ink font-bold">
                Tech Stack (comma separated)
              </label>
              <input
                id="p-stack"
                type="text"
                value={stackInput}
                onChange={(e) => setStackInput(e.target.value)}
                placeholder="React, TypeScript, Tailwind CSS, Firebase"
                className="form-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="p-live" className="mono-label block text-ink font-bold">
                  Live Demo URL
                </label>
                <input
                  id="p-live"
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://..."
                  className="form-input"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="p-github" className="mono-label block text-ink font-bold">
                  GitHub Repo URL
                </label>
                <input
                  id="p-github"
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="form-input"
                />
              </div>
            </div>

            {/* Screenshot Upload or URL */}
            <div className="space-y-2">
              <label className="mono-label block text-ink font-bold">
                Project Screenshot
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Paste image URL or upload screenshot →"
                  className="form-input flex-1"
                />
                <label className="inline-flex items-center justify-center gap-2 px-4 min-h-[46px] rounded-[8px] border border-ink bg-paper text-ink hover:bg-linen-soft font-mono text-xs font-semibold cursor-pointer shrink-0 transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>
              {imageUrl && (
                <div className="mt-2 aspect-[16/9] max-w-xs rounded-[10px] overflow-hidden border border-rule bg-paper">
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover object-top" />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-solid w-full text-sm mt-2 disabled:opacity-50"
            >
              {saving
                ? 'Saving...'
                : editingSlug
                ? 'Save Changes →'
                : 'Publish Project to Portfolio →'}
            </button>
          </form>
        </div>

        {/* RIGHT (5 cols): All Portfolio Projects (Editable) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl text-ink">
              All Projects ({projects.length})
            </h2>
            <span className="font-mono text-xs text-pencil">Click Edit on any</span>
          </div>

          <div className="space-y-3">
            {projects.map((proj) => {
              const isBuiltIn = builtInSlugs.has(proj.slug);
              const isOverridden = overriddenSlugs.has(proj.slug);
              const isSelected = editingSlug === proj.slug;

              return (
                <div
                  key={proj.slug}
                  className={`p-4 border rounded-[14px] flex items-start justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-linen-soft border-ink shadow-xs'
                      : 'bg-paper-deep border-rule hover:border-ink/40'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-16 h-12 rounded-[6px] object-cover object-top border border-rule shrink-0 bg-paper"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-display font-bold text-sm text-ink truncate">
                          {proj.title}
                        </p>
                        {!isBuiltIn && (
                          <span className="px-1.5 py-0.5 rounded-full bg-paper border border-vermillion/40 font-mono text-[9px] text-vermillion font-bold shrink-0">
                            NEW
                          </span>
                        )}
                        {isBuiltIn && isOverridden && (
                          <span className="px-1.5 py-0.5 rounded-full bg-paper border border-ink/30 font-mono text-[9px] text-ink font-bold shrink-0">
                            EDITED
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-[11px] text-pencil truncate">
                        {proj.category} · {proj.year}
                      </p>
                      <p className="text-xs text-pencil line-clamp-1">{proj.oneLiner}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEdit(proj)}
                      aria-label={`Edit ${proj.title}`}
                      title="Edit project"
                      className="p-2 rounded-full bg-paper border border-rule text-ink hover:border-ink transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>

                    {!isBuiltIn ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteOrReset(proj.slug)}
                        aria-label={`Delete ${proj.title}`}
                        title="Delete project"
                        className="p-2 rounded-full bg-paper border border-rule text-pencil hover:text-[#CF1322] hover:border-[#CF1322] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ) : isOverridden ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteOrReset(proj.slug)}
                        aria-label={`Reset ${proj.title} to default`}
                        title="Revert edits to original"
                        className="p-2 rounded-full bg-paper border border-rule text-pencil hover:text-ink hover:border-ink transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
