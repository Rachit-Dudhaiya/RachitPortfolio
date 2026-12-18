import React from 'react';
import { ProjectSpreadData } from '../data/projectsData';
import { ProjectCardBody } from './ProjectCardBody';
import { ProjectPreviewImage } from './ProjectPreviewImage';

interface ProjectStackCardProps {
  project: ProjectSpreadData;
  index: number;
}

/** Shared project card rendered inside <Stack /> matching the PC ProjectGridCard layout. */
export const ProjectStackCard: React.FC<ProjectStackCardProps> = ({ project }) => {
  return (
    <article className="w-full h-full rounded-[20px] bg-paper-deep border border-rule overflow-hidden flex flex-col text-ink">
      {/* Framed Top Image with All-Around Border */}
      <div className="p-3 pb-0 shrink-0">
        <div className="relative aspect-[16/9] w-full rounded-[12px] overflow-hidden bg-linen-alt border border-ink/15">
          <ProjectPreviewImage
            src={project.image}
            alt={`${project.title} interface preview`}
            className="pointer-events-none"
            draggable={false}
          />
        </div>
      </div>

      <ProjectCardBody project={project} compact />
    </article>
  );
};

export default ProjectStackCard;
