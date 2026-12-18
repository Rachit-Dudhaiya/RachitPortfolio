import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectSpreadData } from '../data/projectsData';
import { ProjectCardBody } from './ProjectCardBody';
import { ProjectPreviewImage } from './ProjectPreviewImage';

interface ProjectGridCardProps {
  project: ProjectSpreadData;
  index: number;
}

/** Editorial 3-column grid card; clicking opens the project details page. */
export const ProjectGridCard: React.FC<ProjectGridCardProps> = ({ project, index }) => {
  const navigate = useNavigate();

  const openDetails = () => {
    navigate(`/projects/${project.slug}`);
  };

  return (
    <motion.article
      role="link"
      tabIndex={0}
      onClick={openDetails}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDetails();
        }
      }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group flex flex-col bg-paper-deep border border-rule rounded-[18px] overflow-hidden hover:border-ink/40 hover:shadow-page transition-all duration-300 cursor-pointer"
    >
      {/* Framed Top Image with All-Around Border */}
      <div className="p-3 pb-0">
        <div className="relative aspect-[16/9] w-full rounded-[12px] overflow-hidden bg-linen-alt border border-ink/15">
          <ProjectPreviewImage
            src={project.image}
            alt={`${project.title} interface preview`}
            className="group-hover:scale-[1.03] transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-paper/90 border border-rule font-mono text-[10.5px] font-semibold text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xs">
            <span>View Details</span>
            <ArrowUpRight className="w-3 h-3 text-vermillion arrow-diag" />
          </div>
        </div>
      </div>

      <ProjectCardBody project={project} />
    </motion.article>
  );
};

export default ProjectGridCard;
