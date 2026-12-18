import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { ProjectStackCard } from '../components/ProjectStackCard';
import { ProjectGridCard } from '../components/ProjectGridCard';
import Stack, { StackHandle } from '../components/Stack';

export const ProjectsPage: React.FC = () => {
  const { projects } = useProjects();
  const stackRef = useRef<StackHandle>(null);
  const [mobileStackIndex, setMobileStackIndex] = useState(0);
  const [filter, setFilter] = useState<'All' | 'Web' | 'Mobile'>('All');

  const filteredProjects = projects.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Mobile') return p.category.toLowerCase().includes('flutter');
    return !p.category.toLowerCase().includes('flutter');
  });

  return (
    <div className="pt-8 sm:pt-14 space-y-12 max-w-site mx-auto pb-16">
      {/* Minimal Header & Centered Filter Pills */}
      <div className="space-y-8 border-b border-rule pb-8">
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

        {/* Centered Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {(['All', 'Web', 'Mobile'] as const).map((tab) => {
            const active = filter === tab;
            const desktopLabel =
              tab === 'All' ? 'All Projects' : tab === 'Web' ? 'Web Platforms' : 'Mobile Apps';
            return (
              <button
                key={tab}
                onClick={() => {
                  setFilter(tab);
                  setMobileStackIndex(0);
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-medium border whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-ink text-paper border-ink shadow-xs'
                    : 'bg-paper-deep text-pencil border-rule hover:text-ink hover:border-ink/40'
                }`}
              >
                <span className="sm:hidden">{tab}</span>
                <span className="hidden sm:inline">{desktopLabel}</span>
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

            <div className="pt-16 pb-2">
              <div className="w-full max-w-[340px] mx-auto h-[472px]">
                <Stack
                  ref={stackRef}
                  key={`${filter}-${filteredProjects.length}`}
                  layout="deck"
                  visible={filteredProjects.length}
                  spread={filteredProjects.length > 5 ? 0.28 : filteredProjects.length > 4 ? 0.36 : 0.55}
                  depth={filteredProjects.length > 5 ? 0.32 : filteredProjects.length > 4 ? 0.38 : 0.5}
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

            {filteredProjects.length > 1 && (
              <div className="flex items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => stackRef.current?.prev()}
                  aria-label="Previous project card"
                  className="w-8 h-8 rounded-full border border-rule bg-paper-deep text-ink hover:border-ink flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {filteredProjects.map((project, idx) => {
                    const active = idx === Math.min(mobileStackIndex, filteredProjects.length - 1);
                    return (
                      <button
                        key={project.slug}
                        type="button"
                        onClick={() => stackRef.current?.goTo(idx)}
                        aria-label={`Show ${project.title}`}
                        title={project.title}
                        className={`h-2 rounded-full transition-all ${
                          active ? 'w-5 bg-vermillion' : 'w-2 bg-rule hover:bg-pencil'
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => stackRef.current?.next()}
                  aria-label="Next project card"
                  className="w-8 h-8 rounded-full border border-rule bg-paper-deep text-ink hover:border-ink flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <p className="text-center font-mono text-[11px] text-pencil pt-1">
              Tap, drag, or use arrows to cycle projects
            </p>
          </>
        )}
      </div>

      {/* Desktop / Tablet Grid View (3 columns x N rows on PC) */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <ProjectGridCard key={project.slug} project={project} index={idx} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
