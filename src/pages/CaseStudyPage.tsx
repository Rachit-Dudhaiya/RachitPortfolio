import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Github,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { useProjects } from '../hooks/useProjects';
import { ProjectPreviewImage } from '../components/ProjectPreviewImage';
import { LoadingScreen } from '../components/LoadingScreen';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects, loading } = useProjects();

  const currentIndex = projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    if (loading) {
      return <LoadingScreen inline label="Loading Project Details" />;
    }
    return <Navigate to="/projects" replace />;
  }

  const project = projects[currentIndex];
  const hasMultiple = projects.length > 1;
  const prevProject = hasMultiple
    ? projects[(currentIndex - 1 + projects.length) % projects.length]
    : null;
  const nextProject = hasMultiple
    ? projects[(currentIndex + 1) % projects.length]
    : null;

  const liveHref = project.liveUrl || project.githubUrl;
  const completion = Math.min(100, Math.max(0, project.completion ?? 100));

  const performance = project.performance ?? {
    badge: 'Optimized Production Build',
    summary:
      project.technicalNote ||
      'Built for fast initial paint, responsive interactions, and reliable runtime behavior.',
    highlights: project.decisions.slice(0, 2).map((d) => d.reason),
  };

  const security = project.security ?? {
    badge: 'Validated Inputs · HTTPS/TLS',
    summary:
      'Designed with clean access boundaries, input validation, and encrypted transport.',
    highlights: [
      'HTTPS/TLS encrypted delivery across production deployments.',
      'Strict client and server-side validation on user inputs and routes.',
    ],
  };

  return (
    <article className="pt-8 sm:pt-12 pb-16 space-y-12 sm:space-y-16 max-w-site mx-auto">
      {/* Top Bar: Back Link + Quick Prev / Next Project Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-pencil hover:text-vermillion transition-colors duration-micro"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all projects</span>
        </Link>

        {hasMultiple && prevProject && nextProject && (
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-pencil mr-1">
              {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <Link
              to={`/projects/${prevProject.slug}`}
              title={`Previous: ${prevProject.title}`}
              aria-label={`Previous project: ${prevProject.title}`}
              className="inline-flex items-center gap-1 px-3 h-8 rounded-full border border-rule bg-paper-deep text-ink hover:border-ink hover:text-vermillion font-mono text-xs font-medium transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Prev</span>
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              title={`Next: ${nextProject.title}`}
              aria-label={`Next project: ${nextProject.title}`}
              className="inline-flex items-center gap-1.5 px-4 h-8 rounded-full bg-ink text-paper hover:bg-vermillion hover:text-[#f3eee3] font-mono text-xs font-semibold transition-colors"
            >
              <span>Next Project</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* =========================================================================
          SPLIT HERO: LEFT = CLICKABLE LIVE IMAGE, RIGHT = PROJECT DETAILS
      ========================================================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Side: Project Image (Clicking opens Live Link) */}
        <div className="lg:col-span-6 space-y-3">
          {liveHref ? (
            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              title={project.liveUrl ? `Open ${project.title} live website` : `Open ${project.title} repository`}
              className="group block rounded-[18px] bg-paper-deep border border-rule p-3 hover:border-ink/40 hover:shadow-page transition-all duration-300"
            >
              <div className="relative aspect-[16/9] w-full rounded-[12px] overflow-hidden bg-linen-alt border border-ink/15">
                <ProjectPreviewImage
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  className="group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink/90 text-paper font-mono text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
                  <Globe className="w-3.5 h-3.5 text-vermillion" />
                  <span>{project.liveUrl ? 'Open Live Site' : 'Open Link'}</span>
                  <ArrowUpRight className="w-3 h-3 arrow-diag" />
                </div>
              </div>
            </a>
          ) : (
            <div className="rounded-[18px] bg-paper-deep border border-rule p-3">
              <div className="relative aspect-[16/9] w-full rounded-[12px] overflow-hidden bg-linen-alt border border-ink/15">
                <ProjectPreviewImage
                  src={project.image}
                  alt={`${project.title} interface preview`}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 px-1 text-xs font-mono text-pencil">
            <span className="truncate">{project.imageCaption}</span>
            {project.liveUrl && (
              <span className="shrink-0 text-vermillion">Click image to open live ↗</span>
            )}
          </div>
        </div>

        {/* Right Side: Project Details + Live & GitHub Links */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2.5">
            <span className="mono-label text-vermillion font-semibold block">
              {project.category} // {project.year}
            </span>
            <h1 className="font-display font-bold text-[30px] sm:text-[42px] leading-[1.1] tracking-tight text-ink">
              {project.title}
            </h1>
            <p className="text-[16px] sm:text-[17px] text-pencil leading-relaxed">
              {project.oneLiner}
            </p>
          </div>

          {/* Role / Team / Year */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-paper-deep border border-rule rounded-[12px]">
              <span className="mono-label block text-[10px] mb-1">Role</span>
              <span className="text-xs sm:text-[13px] font-semibold text-ink block truncate">
                {project.role}
              </span>
            </div>
            <div className="p-3 bg-paper-deep border border-rule rounded-[12px]">
              <span className="mono-label block text-[10px] mb-1">Team</span>
              <span className="text-xs sm:text-[13px] font-semibold text-ink block truncate">
                {project.team}
              </span>
            </div>
            <div className="p-3 bg-paper-deep border border-rule rounded-[12px]">
              <span className="mono-label block text-[10px] mb-1">Year</span>
              <span className="text-xs sm:text-[13px] font-semibold text-ink block">
                {project.year}
              </span>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <span className="mono-label block text-[10.5px]">Tech Stack</span>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-paper-deep border border-rule rounded-full font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons: Live Link + GitHub Repository */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid text-xs min-h-[40px] px-5"
                >
                  <Globe className="w-4 h-4" />
                  <span>Open Live Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5 arrow-diag" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 min-h-[40px] rounded-full border border-rule bg-paper-deep text-ink hover:border-ink hover:bg-linen-soft font-mono text-xs font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5 arrow-diag" />
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          COMPLETION PROGRESS, PERFORMANCE & SECURITY
      ========================================================================= */}
      <section className="space-y-6 border-t border-rule pt-10">
        {/* Project Completion Progress Bar */}
        <div className="p-5 sm:p-6 bg-paper-deep border border-rule rounded-[18px] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-vermillion shrink-0" />
              <div>
                <span className="mono-label block text-[10.5px]">Delivery Status</span>
                <h2 className="font-sans font-bold text-[17px] sm:text-[19px] text-ink">
                  Project Completion Progress
                </h2>
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-[28px] sm:text-[34px] leading-none text-vermillion">
                {completion}%
              </span>
              <span className="font-mono text-xs text-pencil">
                {completion >= 100 ? 'Complete' : 'In Progress'}
              </span>
            </div>
          </div>

          <div
            role="progressbar"
            aria-valuenow={completion}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Project completion percentage"
            className="w-full h-3 rounded-full bg-paper border border-rule overflow-hidden"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completion}%` }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-vermillion"
            />
          </div>
        </div>

        {/* Performance & Security 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Performance Card */}
          <div className="p-6 bg-paper-deep border border-rule rounded-[18px] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-[10px] bg-paper border border-rule text-vermillion shrink-0">
                  <Gauge className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="mono-label block text-[10px] whitespace-nowrap">
                    Runtime &amp; Speed
                  </span>
                  <h2 className="font-sans font-bold text-[18px] text-ink leading-tight">
                    Performance
                  </h2>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-paper border border-rule font-mono text-[10.5px] font-semibold text-vermillion whitespace-nowrap shrink-0">
                {performance.badge}
              </span>
            </div>

            <p className="text-[14.5px] text-pencil leading-relaxed">
              {performance.summary}
            </p>

            <ul className="space-y-2 pt-1 list-none pl-0">
              {performance.highlights.map((item, i) => (
                <li
                  key={i}
                  className="text-[13.5px] text-ink leading-relaxed flex items-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-vermillion mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Security Card */}
          <div className="p-6 bg-paper-deep border border-rule rounded-[18px] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-[10px] bg-paper border border-rule text-vermillion shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="mono-label block text-[10px] whitespace-nowrap">
                    Hardening &amp; Auth
                  </span>
                  <h2 className="font-sans font-bold text-[18px] text-ink leading-tight">
                    Security
                  </h2>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-paper border border-rule font-mono text-[10.5px] font-semibold text-vermillion whitespace-nowrap shrink-0">
                {security.badge}
              </span>
            </div>

            <p className="text-[14.5px] text-pencil leading-relaxed">
              {security.summary}
            </p>

            <ul className="space-y-2 pt-1 list-none pl-0">
              {security.highlights.map((item, i) => (
                <li
                  key={i}
                  className="text-[13.5px] text-ink leading-relaxed flex items-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-vermillion mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PROBLEM, ARCHITECTURAL DECISIONS, OUTCOME & RETROSPECTIVE
      ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-rule pt-10">
        <div className="lg:col-span-6 space-y-4">
          <span className="mono-label text-vermillion font-bold block">// CHALLENGE</span>
          <h2 className="font-display font-bold text-[22px] sm:text-[26px] text-ink">
            The Problem
          </h2>
          {project.problem.map((p, i) => (
            <p key={i} className="text-[15.5px] leading-relaxed text-pencil">
              {p}
            </p>
          ))}
        </div>

        <div className="lg:col-span-6 space-y-4">
          <span className="mono-label text-vermillion font-bold block">// ARCHITECTURE</span>
          <h2 className="font-display font-bold text-[22px] sm:text-[26px] text-ink">
            Architectural Decisions
          </h2>
          <ul className="space-y-3.5 pl-0 list-none">
            {project.decisions.map((d, i) => (
              <li
                key={i}
                className="text-[15px] leading-relaxed text-pencil border-l-2 border-vermillion pl-4"
              >
                <strong className="font-semibold text-ink block mb-0.5">{d.decision}</strong>
                <span>{d.reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Outcome & Retrospective */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-rule pt-10">
        <section className="lg:col-span-6 space-y-3">
          <span className="mono-label text-vermillion font-bold block">// RESULT</span>
          <h2 className="font-display font-bold text-[22px] sm:text-[26px] text-ink">
            Production Outcome
          </h2>
          <p className="text-[15.5px] leading-relaxed text-pencil">{project.outcome}</p>
        </section>

        <section className="lg:col-span-6 space-y-3">
          <span className="mono-label text-vermillion font-bold block">// NEXT ITERATIONS</span>
          <h2 className="font-display font-bold text-[22px] sm:text-[26px] text-ink">
            Retrospective &amp; Tradeoffs
          </h2>
          <ul className="space-y-2.5 pl-0 list-none">
            {project.retrospective.map((r, i) => (
              <li
                key={i}
                className="text-[14.5px] leading-relaxed text-pencil pl-4 border-l-2 border-rule"
              >
                {r}
              </li>
            ))}
          </ul>
        </section>
      </div>

    </article>
  );
};

export default CaseStudyPage;
