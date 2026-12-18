import React, { useEffect, useMemo, useState } from 'react';
import { Layers, X } from 'lucide-react';
import Stack, { StackLayout } from './Stack';
import { ProjectStackCard } from './ProjectStackCard';
import { ProjectSpreadData } from '../data/projectsData';

interface ProjectStackModalProps {
  projects: ProjectSpreadData[];
  initialIndex?: number;
  onClose: () => void;
}

const LAYOUTS: { value: StackLayout; label: string }[] = [
  { value: 'deck', label: 'Deck' },
  { value: 'fan', label: 'Fan' },
  { value: 'cascade', label: 'Cascade' },
  { value: 'pile', label: 'Pile' },
];

export const ProjectStackModal: React.FC<ProjectStackModalProps> = ({
  projects,
  initialIndex = 0,
  onClose,
}) => {
  const orderedProjects = useMemo(() => {
    if (!projects.length) return [];
    const safeStart = ((initialIndex % projects.length) + projects.length) % projects.length;
    return [...projects.slice(safeStart), ...projects.slice(0, safeStart)];
  }, [projects, initialIndex]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [layout, setLayout] = useState<StackLayout>('deck');

  useEffect(() => {
    setActiveIndex(0);
  }, [orderedProjects]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!orderedProjects.length) return null;

  const activeProject = orderedProjects[activeIndex] ?? orderedProjects[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Projects stack modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#181715]/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 select-none overflow-hidden"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[#f3eee3] z-20 max-w-site w-full mx-auto">
        <div className="flex items-center gap-3 font-mono text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f3eee3]/10 border border-[#e2ddd5]/20 text-[#f3eee3]">
            <Layers className="w-3.5 h-3.5 text-vermillion" />
            <span>Stack View</span>
          </span>
          <span className="text-[#f0e6d5]/75">
            {String(activeIndex + 1).padStart(2, '0')} / {String(orderedProjects.length).padStart(2, '0')}
          </span>
          <span className="hidden sm:inline text-[#e2ddd5]/40">·</span>
          <span className="hidden sm:inline font-semibold text-[#f3eee3] truncate max-w-[260px]">
            {activeProject.title}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Layout Switcher */}
          <div className="hidden sm:flex items-center gap-1 bg-[#f3eee3]/10 p-1 rounded-full border border-[#e2ddd5]/20">
            {LAYOUTS.map((item) => {
              const active = layout === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setLayout(item.value)}
                  className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${active
                    ? 'bg-[#f3eee3] text-[#181715] font-semibold'
                    : 'text-[#f3eee3]/75 hover:text-[#f3eee3]'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 h-8 rounded-full bg-[#f3eee3] hover:bg-white text-[#181715] font-mono text-xs font-bold transition-colors cursor-pointer"
            title="Close (Esc)"
          >
            <span>CLOSE</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center Interactive Card Stack */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="flex-1 flex items-center justify-center my-4 px-4 sm:px-10"
      >
        <div className="w-full max-w-[350px] sm:max-w-[520px] h-[470px] sm:h-[520px]">
          <Stack
            layout={layout}
            visible={Math.min(4, orderedProjects.length)}
            spread={0.55}
            depth={0.5}
            radius={20}
            tilt={22}
            threshold={85}
            sendToBackOnClick
            onChange={setActiveIndex}
            cards={orderedProjects.map((project, idx) => (
              <ProjectStackCard key={project.slug} project={project} index={idx} />
            ))}
          />
        </div>
      </div>

      {/* Bottom Controls / Hint */}
      <div className="flex flex-col items-center gap-2 z-20">
        <div className="flex sm:hidden items-center gap-1 bg-[#f3eee3]/10 p-1 rounded-full border border-[#e2ddd5]/20">
          {LAYOUTS.map((item) => {
            const active = layout === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setLayout(item.value)}
                className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${active
                  ? 'bg-[#f3eee3] text-[#181715] font-semibold'
                  : 'text-[#f3eee3]/75 hover:text-[#f3eee3]'
                  }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <p className="text-center font-mono text-[11px] sm:text-xs text-[#e5e0d9]/80">
          Drag, flick, or click card to cycle · Arrow / Space keys · Esc to close
        </p>
      </div>
    </div>
  );
};

export default ProjectStackModal;
