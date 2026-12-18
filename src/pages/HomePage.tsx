import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2,
  Layout as LayoutIcon,
  Server,
  Database,
  Smartphone,
  Wrench,
  ArrowUpRight,
  MapPin,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { contactDetails } from '../data/projectsData';
import { useProjects } from '../hooks/useProjects';
import { PaperStillLife } from '../components/PaperStillLife';
import { ImageLightbox } from '../components/ImageLightbox';
import { ProjectPreviewImage } from '../components/ProjectPreviewImage';
import { ContactCtaButton } from '../components/ContactCtaButton';
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export const HomePage: React.FC = () => {
  const roles = [
    'Full-Stack Developer',
    'Flutter Developer',
    'Software Engineer',
    'Creative Developer',
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(85);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        setTypingSpeed(70 + Math.random() * 35);
      }, typingSpeed);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
        setTypingSpeed(40);
      }, 2100);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        setTypingSpeed(32);
      }, typingSpeed);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(100);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('featured-projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { projects } = useProjects();
  const featuredProjects = projects.slice(0, 3);
  const [activeLightbox, setActiveLightbox] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  const skillGroups = [
    {
      title: 'Programming Languages',
      icon: Code2,
      items: [
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
        { name: 'Dart', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },
        { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
        { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
      ],
    },
    {
      title: 'Frontend Development',
      icon: LayoutIcon,
      items: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
        { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg' },
        { name: 'Three.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg' },
      ],
    },
    {
      title: 'Backend Development',
      icon: Server,
      items: [
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
      ],
    },
    {
      title: 'Database & Hosting',
      icon: Database,
      items: [
        { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
        { name: 'Supabase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg' },
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
        { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg' },
        { name: 'Azure', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg' },
        { name: 'DigitalOcean', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/digitalocean/digitalocean-original.svg' },
        {
          name: 'InfinityFree',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232B4C8C' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z'/%3E%3C/svg%3E",
        },
      ],
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      items: [
        { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
        { name: 'Dart', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },
        { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg' },
      ],
    },
    {
      title: 'Developer Tools',
      icon: Wrench,
      items: [
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
        { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
        { name: 'Visual Studio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/visualstudio/visualstudio-original.svg' },
        { name: 'Android Studio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/androidstudio/androidstudio-original.svg' },
        {
          name: 'Antigravity',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M12 2L20 20H15.8L12 11.2L8.2 20H4L12 2Z' fill='%23B55436'/%3E%3Ccircle cx='12' cy='16.5' r='2' fill='%23181715'/%3E%3C/svg%3E",
        },
        { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
      ],
    },
  ];

  const philosophyPillars = [
    {
      num: '01',
      title: 'Practical Solutions',
      desc: 'Software must solve authentic problems. I build features that simplify workflows, remove friction, and deliver tangible speed rather than chasing unnecessary bloat.',
    },
    {
      num: '02',
      title: 'Maintainable Code',
      desc: 'Code is read far more often than it is written. I structure components cleanly, type strictly with TypeScript, and document architectural decisions.',
    },
    {
      num: '03',
      title: 'Continuous Learning',
      desc: 'Technology evolves rapidly. I maintain a daily habit of building, testing modern frameworks, and sharpening systems fundamentals.',
    },
    {
      num: '04',
      title: 'Real-World Problem Solving',
      desc: 'Great products emerge from genuine needs—built with deep respect for accessibility, responsive breakpoints, and sub-second load times.',
    },
  ];

  return (
    <div className="space-y-24 sm:space-y-32 py-6 sm:py-10">
      {activeLightbox && (
        <ImageLightbox
          src={activeLightbox.src}
          alt={activeLightbox.alt}
          caption={activeLightbox.caption}
          onClose={() => setActiveLightbox(null)}
        />
      )}
      {/* =========================================================================
          HERO SECTION
      ========================================================================= */}
      <section className="min-h-[70vh] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column (7 cols) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Oversized Expressive Typography + Serif Italic */}
            <motion.div variants={fadeUp} className="space-y-2.5">
              <p className="flex flex-wrap items-baseline gap-x-2 leading-tight">
                <span className="font-serif italic text-[26px] sm:text-[30px] text-pencil">
                  Hi, I&apos;m
                </span>
                <span className="font-sans font-bold text-[22px] sm:text-[26px] tracking-[-0.02em] text-ink">
                  Rachit Dudhaiya<span className="text-vermillion">.</span>
                </span>
              </p>
              <h1 className="text-[38px] sm:text-[54px] md:text-[62px] font-semibold leading-[1.02] tracking-tight text-ink">
                I Build Digital Experiences That Matter<span className="text-vermillion">.</span>
              </h1>

              {/* Animated Role Cycling */}
              <div className="flex items-center text-[20px] sm:text-[24px] font-medium text-pencil pt-1">
                <span className="text-vermillion font-semibold">{displayedText}</span>
                <span className="inline-block w-[2.5px] h-6 bg-vermillion ml-1.5 animate-pulse" />
              </div>
            </motion.div>

            {/* Compelling Intro */}
            <motion.p variants={fadeUp} className="text-[19px] sm:text-[21px] text-pencil leading-relaxed max-w-xl">
              Crafting fast, dependable web platforms, responsive client applications, and cross-platform mobile software with clean architecture and tactile craft.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#featured-projects"
                onClick={scrollToWork}
                className="btn-solid text-sm rounded-sm hover:-translate-y-0.5 transition-transform duration-200"
              >
                Explore Projects ↓
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-5 min-h-[42px] rounded-full border border-rule bg-paper-deep text-ink font-medium text-sm hover:border-ink hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Contact Me</span>
                <span>→</span>
              </Link>

              <a
                href="/assets/Rachit_Dudhaiya_Resume.pdf"
                download="Rachit_Dudhaiya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-pencil hover:text-vermillion underline underline-offset-4 transition-colors px-2 py-2"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 arrow-diag" />
              </a>
            </motion.div>

            {/* Social Links & Metadata */}
            <motion.div
              variants={fadeUp}
              className="pt-3 flex flex-wrap items-center gap-4 text-xs font-mono text-pencil border-t border-rule"
            >
              <a
                href={contactDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink hover:text-vermillion transition-colors font-semibold"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 arrow-diag" />
              </a>
              <span>·</span>
              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink hover:text-vermillion transition-colors font-semibold"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 arrow-diag" />
              </a>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">Rajkot, Gujarat · 3+ Years Hands-On</span>
            </motion.div>
          </motion.div>

          {/* Right Column (5 cols): 3D Interactive Paper Still-Life */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <PaperStillLife />
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          ABOUT SECTION
      ========================================================================= */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={fadeUp}
        className="border-t border-rule pt-16 sm:pt-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Framed Portrait Photo */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="relative group max-w-[270px] w-full">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#e8deca] opacity-85 rotate-[-2deg] border border-rule shadow-xs z-10 pointer-events-none" />
              <div className="aspect-[3/4] border-2 border-rule bg-paper-deep p-2.5 shadow-md rounded-sm">
                <div className="w-full h-full overflow-hidden border border-rule bg-paper">
                  <img
                    src="/assets/rachit-profile.jpg"
                    alt="Rachit Dudhaiya"
                    className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-300"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-2.5 text-center">
                <p className="font-sans font-semibold text-xs text-ink">Rachit Dudhaiya</p>
                <p className="font-mono text-[10.5px] text-pencil">Rajkot, Gujarat · India</p>
              </div>
            </div>
          </div>

          {/* Bio + Info Cards */}
          <div className="md:col-span-8 space-y-6">
            <div>
              <span className="mono-label text-vermillion font-bold block mb-1">// 01. ABOUT</span>
              <h2 className="text-[26px] sm:text-[34px] font-semibold leading-tight text-ink">
                Building ideas into reliable software products.
              </h2>
            </div>

            <p className="text-[17px] leading-relaxed text-ink">
              I am a B.Tech Information Technology student at R.K. University with 3+ years of hands-on experience designing and engineering production web platforms, client-side stores, and cross-platform Flutter applications.
            </p>

            {/* Info Cards: Education, Location, Interests */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-4 bg-paper-deep border border-rule rounded-[12px] space-y-1 hover:border-ink/40 transition-colors">
                <GraduationCap className="w-4 h-4 text-vermillion mb-1" />
                <span className="mono-label block text-[10px]">Education</span>
                <p className="text-xs font-semibold text-ink">B.Tech IT (2022–2026)</p>
                <p className="text-[11px] text-pencil">R.K. University · 8.10 CGPA</p>
              </div>
              <div className="p-4 bg-paper-deep border border-rule rounded-[12px] space-y-1 hover:border-ink/40 transition-colors">
                <MapPin className="w-4 h-4 text-vermillion mb-1" />
                <span className="mono-label block text-[10px]">Location</span>
                <p className="text-xs font-semibold text-ink">Rajkot, Gujarat</p>
                <p className="text-[11px] text-pencil">India · IST (UTC+5:30)</p>
              </div>
              <div className="p-4 bg-paper-deep border border-rule rounded-[12px] space-y-1 hover:border-ink/40 transition-colors">
                <Sparkles className="w-4 h-4 text-vermillion mb-1" />
                <span className="mono-label block text-[10px]">Interests</span>
                <p className="text-xs font-semibold text-ink">Full-Stack &amp; Mobile</p>
                <p className="text-[11px] text-pencil">System Design &amp; Cloud</p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4 text-sm font-mono">
              <Link to="/about" className="text-link font-medium">
                Full journey &amp; timeline →
              </Link>
              <span className="text-rule">·</span>
              <a
                href={contactDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pencil hover:text-ink underline underline-offset-4"
              >
                GitHub <span className="arrow-diag">↗</span>
              </a>
              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pencil hover:text-ink underline underline-offset-4"
              >
                LinkedIn <span className="arrow-diag">↗</span>
              </a>
              <a
                href="/assets/Rachit_Dudhaiya_Resume.pdf"
                download="Rachit_Dudhaiya_Resume.pdf"
                className="text-pencil hover:text-ink underline underline-offset-4"
              >
                Resume ↓
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
          SELECTED PROJECTS PREVIEW (ScrollStack)
      ========================================================================= */}
      <section
        id="featured-projects"
        className="border-t border-rule pt-16 sm:pt-20 scroll-mt-20"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={fadeUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="mono-label text-vermillion font-bold block mb-1">// 02. SELECTED WORK</span>
            <h2 className="text-[28px] sm:text-[36px] font-semibold text-ink">
              Featured Projects
            </h2>
            <p className="text-pencil text-[15px] mt-1">
              Production applications with real deployments, clean architecture, and verified repositories.
            </p>
          </div>

          <Link
            to="/projects"
            className="btn-solid text-xs py-2 px-5 whitespace-nowrap self-start sm:self-auto"
          >
            All Projects ({projects.length}) →
          </Link>
        </motion.div>

        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          className="featured-projects-stack"
          itemDistance={80}
          itemStackDistance={22}
          stackPosition="13%"
          itemScale={0.04}
          baseScale={0.88}
          dimAmount={0.14}
          holdDistance={140}
        >
          {featuredProjects.map((project, idx) => (
            <ScrollStackItem key={project.slug} itemClassName="group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Asymmetrical Left/Right alternation on desktop */}
                <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-2.5 font-mono text-[11px] text-pencil">
                    <span className="font-bold text-vermillion">0{idx + 1}</span>
                    <span>·</span>
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display text-[24px] sm:text-[30px] font-bold text-ink leading-tight">
                    {project.title}
                  </h3>

                  <p className="text-[15.5px] leading-relaxed text-pencil">
                    {project.oneLiner}
                  </p>

                  {/* Minimal Tech Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 bg-paper border border-rule font-mono text-[11px] text-ink rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Working Links */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-solid text-xs min-h-[36px] px-4"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 arrow-diag" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-4 min-h-[36px] rounded-full border border-rule bg-paper text-ink hover:border-ink font-mono text-xs font-medium transition-colors"
                      >
                        <span>Code</span>
                        <ArrowUpRight className="w-3.5 h-3.5 arrow-diag" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Large Project Screenshot */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div
                    onClick={() =>
                      setActiveLightbox({
                        src: project.image,
                        alt: project.title,
                        caption: project.imageCaption,
                      })
                    }
                    className="relative bg-paper p-2 shadow-sm border border-rule rounded-[12px] cursor-zoom-in"
                  >
                    <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-linen-alt border border-rule">
                      <ProjectPreviewImage
                        src={project.image}
                        alt={`${project.title} interface preview`}
                        className="group-hover:scale-[1.03] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      {/* =========================================================================
          INTERACTIVE SKILLS SECTION (6 Groups with Icons)
      ========================================================================= */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={fadeUp}
        className="border-t border-rule pt-16 sm:pt-20"
      >
        <div className="max-w-2xl mb-10">
          <span className="mono-label text-vermillion font-bold block mb-1">// 03. TECHNICAL STACK</span>
          <h2 className="text-[28px] sm:text-[34px] font-semibold text-ink">
            Technologies &amp; Capabilities
          </h2>
          <p className="text-pencil text-[17px] sm:text-[18px] mt-1.5">
            Languages, frameworks, databases, and tools used across production software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-6 bg-paper-deep border border-rule rounded-[16px] hover:border-ink/40 hover:bg-linen-soft/75 hover:-translate-y-0.5 hover:shadow-page transition-all duration-200 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-paper border border-rule rounded-[10px] text-vermillion">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-display font-semibold text-[20px] sm:text-[22px] leading-snug text-ink">
                    {group.title}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-paper border border-rule font-mono text-xs text-ink font-medium rounded-full hover:border-ink hover:bg-dust-muted/40 transition-all"
                    >
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="w-4 h-4 object-contain shrink-0"
                        loading="lazy"
                      />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* =========================================================================
          DEVELOPMENT PHILOSOPHY (4 Distinct Cards)
      ========================================================================= */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={fadeUp}
        className="border-t border-rule pt-16 sm:pt-20"
      >
        <div className="max-w-2xl mb-10">
          <span className="mono-label text-vermillion font-bold block mb-1">// 04. APPROACH &amp; MINDSET</span>
          <h2 className="text-[28px] sm:text-[34px] font-semibold text-ink">
            Development Philosophy
          </h2>
          <p className="text-pencil text-[15px] mt-1">
            Principles that guide how I design, architect, and ship software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {philosophyPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="p-6 bg-paper-deep border border-rule rounded-[16px] hover:border-ink/40 hover:bg-linen-soft/75 hover:-translate-y-0.5 hover:shadow-page transition-all duration-200 space-y-2.5"
            >
              <span className="font-mono text-xs font-bold text-vermillion block">
                {pillar.num} / {pillar.title.toUpperCase()}
              </span>
              <h3 className="font-display font-semibold text-lg text-ink">
                {pillar.title}
              </h3>
              <p className="text-sm text-pencil leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* =========================================================================
          CONTACT CTA BANNER
      ========================================================================= */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={fadeUp}
        className="border-t border-rule pt-16 sm:pt-20"
      >
        <div className="p-8 sm:p-12 bg-paper-deep border border-rule rounded-[20px] shadow-page">
          <div className="max-w-2xl space-y-4">
            <span className="mono-label text-vermillion font-bold block">// 05. NEXT STEPS</span>
            <h2 className="font-display text-[30px] sm:text-[42px] font-bold text-ink leading-tight">
              Have an idea? Let&apos;s build something meaningful.
            </h2>
            <p className="text-[17px] text-pencil leading-relaxed">
              Open to software developer roles, engineering internships, and select client projects.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <ContactCtaButton to="/contact" label="Contact Me" />
              <a
                href={`mailto:${contactDetails.email}`}
                className="text-link text-sm font-medium"
              >
                {contactDetails.email} <span className="arrow-diag">↗</span>
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;
