import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { ProjectSpreadData } from '../data/projectsData';
import { ProjectCardBody } from './ProjectCardBody';

interface ProjectGridCardProps {
  project: ProjectSpreadData;
  index: number;
  onPreview: (lightbox: { src: string; alt: string; caption?: string }) => void;
}

/** Editorial 3-column grid card with framed image, description, tech stack, and GitHub + Live links. */
export const ProjectGridCard: React.FC<ProjectGridCardProps> = ({
  project,
  index,
  onPreview,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group flex flex-col bg-paper-deep border border-rule rounded-[18px] overflow-hidden hover:border-ink/40 hover:shadow-page transition-all duration-300"
    >
      {/* Framed Top Image with All-Around Border */}
      <div className="p-3 pb-0">
        <div
          onClick={() =>
            onPreview({
              src: project.image,
              alt: project.title,
              caption: project.imageCaption,
            })
          }
          className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-linen-alt border border-ink/15 cursor-zoom-in"
        >
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-3 right-3 p-2 rounded-full bg-paper/90 border border-rule text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xs">
            <Maximize2 className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      <ProjectCardBody project={project} />
    </motion.article>
  );
};

export default ProjectGridCard;
