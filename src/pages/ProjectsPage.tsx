import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { ImageLightbox } from '../components/ImageLightbox';
import { ProjectStackModal } from '../components/ProjectStackModal';
import { ProjectStackCard } from '../components/ProjectStackCard';
import { ProjectGridCard } from '../components/ProjectGridCard';
import Stack from '../components/Stack';

export const ProjectsPage: React.FC = () => {
  const { projects } = useProjects();
  const [activeLightbox, setActiveLightbox] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);
  const [stackModalIndex, setStackModalIndex] = useState<number | null>(null);
  const [mobileStackIndex, setMobileStackIndex] = useState(0);
  const [filter, setFilter] = useState<'All' | 'Web' | 'Mobile'>('All');

  const filteredProjects = projects.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Mobile') return p.category.toLowerCase().includes('flutter');
    return !p.category.toLowerCase().includes('flutter');
  });

  return (
    <div className="pt-8 sm:pt-14 space-y-12 max-w-site mx-auto pb-16">
      {activeLightbox && (
        <ImageLightbox
          src={activeLightbox.src}
          alt={activeLightbox.alt}
          caption={activeLightbox.caption}
          onClose={() => setActiveLightbox(null)}
        />
      )}

      {stackModalIndex !== null && (
        <ProjectStackModal
          projects={projects}
          initialIndex={stackModalIndex}
          onClose={() => setStackModalIndex(null)}
        />
      )}

      {/* Minimal Header & Centered Filter Pills */}
      <div className="space-y-8 border-b border-rule pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="mono-label text-vermillion font-semibold block">
              // SELECTED WORK
            </span>
            <h1 className="font-display font-bold text-[36px] sm:text-[50px] leading-none tracking-tight text-ink">
              Projects
            </h1>
            <p className="text-[16px] text-pencil leading-relaxed pt-1">
              A curated index of live web platforms and mobile applications.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setStackModalIndex(0)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rule bg-paper-deep hover:border-ink hover:bg-linen-soft font-mono text-xs font-semibold text-ink transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Layers className="w-3.5 h-3.5 text-vermillion" />
            <span>Stack View ({projects.length})</span>
          </button>
        </div>

        {/* Centered Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {(['All', 'Web', 'Mobile'] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setFilter(tab);
                  setMobileStackIndex(0);
                }}
                className={`px-5 py-2 rounded-full text-xs font-medium border transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-ink text-paper border-ink shadow-xs'
                    : 'bg-paper-deep text-pencil border-rule hover:text-ink hover:border-ink/40'
                }`}
              >
                {tab === 'All' ? 'All Projects' : tab === 'Web' ? 'Web Platforms' : 'Mobile Apps'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Default View: Interactive Stack */}
      <div className="sm:hidden -mx-6 px-6 overflow-x-clip py-2 space-y-4">
        {filteredProjects.length > 0 && (
          <>
            <div className="flex items-center justify-between font-mono text-xs text-pencil px-1">
              <span>
                <strong className="text-ink">
                  {String(Math.min(mobileStackIndex, filteredProjects.length - 1) + 1).padStart(2, '0')}
                </strong>{' '}
                / {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <span className="truncate max-w-[200px] text-ink font-medium">
                {filteredProjects[Math.min(mobileStackIndex, filteredProjects.length - 1)]?.title}
              </span>
            </div>

            <div className="pt-14 pb-2">
              <div className="w-full max-w-[340px] mx-auto h-[448px]">
                <Stack
                  key={`${filter}-${filteredProjects.length}`}
                  layout="deck"
                  visible={Math.min(4, filteredProjects.length)}
                  spread={0.55}
                  depth={0.5}
                  radius={20}
                  shadow={false}
                  tilt={20}
                  threshold={75}
                  sendToBackOnClick
                  onChange={setMobileStackIndex}
                  cards={filteredProjects.map((project, idx) => (
                    <ProjectStackCard key={project.slug} project={project} index={idx} />
                  ))}
                />
              </div>
            </div>

            <p className="text-center font-mono text-[11px] text-pencil pt-1">
              Tap, drag, or flick card to cycle projects
            </p>
          </>
        )}
      </div>

      {/* Desktop / Tablet Grid View (3 columns x N rows on PC) */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <ProjectGridCard
            key={project.slug}
            project={project}
            index={idx}
            onPreview={setActiveLightbox}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
