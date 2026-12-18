import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Globe, Tag, User } from 'lucide-react';
import { ProjectSpreadData } from '../data/projectsData';

interface ProjectCardBodyProps {
  project: ProjectSpreadData;
  compact?: boolean;
}

/** Shared body for project cards (title, description, tech stack pills, metadata, GitHub + Live Globe buttons). */
export const ProjectCardBody: React.FC<ProjectCardBodyProps> = ({
  project,
  compact = false,
}) => {
  return (
    <div
      className={`${
        compact ? 'p-4 sm:p-5 gap-2.5' : 'p-5 gap-3'
      } flex flex-col`}
    >
      <div className="space-y-2">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-sans font-bold text-[18px] sm:text-[19px] text-ink leading-snug line-clamp-2">
              <Link
                to={`/projects/${project.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="hover:text-vermillion transition-colors"
              >
                {project.title}
              </Link>
            </h3>
            {compact && (
              <Link
                to={`/projects/${project.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-paper border border-rule font-mono text-[10px] font-semibold text-vermillion hover:border-ink transition-colors"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3 h-3 arrow-diag" />
              </Link>
            )}
          </div>
          <p
            className={`text-[13px] sm:text-[13.5px] text-pencil leading-relaxed ${
              compact ? 'line-clamp-2 sm:line-clamp-3' : 'line-clamp-3'
            }`}
          >
            {project.oneLiner}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 bg-paper border border-rule rounded-full font-mono text-[10.5px] text-ink"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="space-y-1.5 text-[12px] sm:text-[12.5px] text-pencil min-w-0">
          <div className="flex items-center gap-2 truncate">
            <User className="w-3.5 h-3.5 shrink-0 opacity-75" />
            <span className="truncate">{project.role}</span>
          </div>
          <div className="flex items-center gap-2 truncate">
            <Tag className="w-3.5 h-3.5 shrink-0 opacity-75" />
            <span className="truncate">{project.category}</span>
          </div>
        </div>

        {/* Right Action Stack: GitHub above Live Internet Link */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${project.title} on GitHub`}
              title="View GitHub Repository"
              className="w-9 h-9 rounded-full border border-rule bg-paper text-ink hover:border-ink hover:text-vermillion flex items-center justify-center transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open ${project.title} live website`}
              title="Open Live Website"
              className="w-9 h-9 rounded-full bg-vermillion text-[#f3eee3] hover:bg-ink hover:text-paper flex items-center justify-center transition-colors duration-200 shadow-xs"
            >
              <Globe className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCardBody;
