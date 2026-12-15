import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { ImageLightbox } from '../components/ImageLightbox';

export const ProjectsPage: React.FC = () => {
  const { projects } = useProjects();
  const [activeLightbox, setActiveLightbox] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);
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

      {/* Minimal Header & Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-rule pb-8">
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

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 bg-paper-deep p-1.5 rounded-full border border-rule self-start sm:self-auto">
          {(['All', 'Web', 'Mobile'] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-1.5 rounded-full font-mono text-xs font-medium transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-ink text-paper shadow-xs'
                    : 'text-pencil hover:text-ink hover:bg-dust-muted/60'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimal Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="group flex flex-col justify-between bg-paper-deep border border-rule rounded-[16px] p-5 sm:p-6 hover:border-ink/40 hover:bg-linen-soft/75 hover:shadow-page transition-all duration-300"
          >
            <div className="space-y-5">
              {/* Real Project Screenshot Preview */}
              <div
                onClick={() =>
                  setActiveLightbox({
                    src: project.image,
                    alt: project.title,
                    caption: project.imageCaption,
                  })
                }
                className="relative aspect-[16/10] rounded-[10px] overflow-hidden bg-linen-alt border border-rule cursor-zoom-in"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 p-2 rounded-full bg-paper/90 border border-rule text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Minimal Meta + Title + Concise 1-Line Summary */}
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] text-pencil">
                  <span>0{idx + 1} · {project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h2 className="font-display font-bold text-[22px] sm:text-[25px] text-ink leading-tight">
                  {project.title}
                </h2>

                <p className="text-[14.5px] text-pencil leading-relaxed line-clamp-2">
                  {project.oneLiner}
                </p>
              </div>
            </div>

            {/* Minimal Tech Pills & Links */}
            <div className="pt-5 mt-5 border-t border-rule space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 bg-paper border border-rule rounded-full font-mono text-[11px] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid text-xs min-h-[34px] px-4"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-4 min-h-[34px] rounded-full border border-rule bg-paper text-ink hover:border-ink font-mono text-xs font-medium transition-colors"
                  >
                    <span>Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
