import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Github, Instagram } from 'lucide-react';
import { HamburgerMenu } from './HamburgerMenu';
import { contactDetails } from '../data/projectsData';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const mailtoHref = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
    'Project Inquiry — Portfolio'
  )}&body=${encodeURIComponent(
    'Hi Rachit,\n\nI would like to connect with you regarding...'
  )}`;

  const navLinks = [
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/projects') {
      return location.pathname.startsWith('/projects');
    }
    return location.pathname === path;
  };

  return (
    <header
      className={`w-full border-b border-rule sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-paper/95 backdrop-blur-md shadow-sm' : 'bg-paper'
        }`}
    >
      <div className="w-full sm:w-[70%] mx-auto px-6 sm:px-0 h-[68px] sm:h-[76px] flex items-center justify-between gap-4">
        {/* Left: Brand Name */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-sans font-extrabold text-[20px] sm:text-[22px] md:text-[24px] leading-none tracking-[-0.02em] text-ink no-underline hover:text-vermillion transition-colors duration-micro shrink-0 whitespace-nowrap"
        >
          {contactDetails.name}
        </Link>

        {/* Middle: Navigation Links */}
        <nav aria-label="Main Navigation" className="hidden sm:flex items-center gap-6 md:gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`text-[15px] font-medium no-underline transition-colors duration-micro py-1 ${isActive(item.href)
                ? 'text-ink underline underline-offset-8 decoration-2 font-semibold'
                : 'text-pencil hover:text-ink'
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Gmail, GitHub, Instagram Icon Links */}
        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <a
            href={mailtoHref}
            aria-label="Gmail"
            title={`Send email to ${contactDetails.email}`}
            className="text-ink hover:text-vermillion transition-colors duration-micro"
          >
            <Mail className="w-[18px] h-[18px]" />
          </a>
          <a
            href={contactDetails.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="text-ink hover:text-vermillion transition-colors duration-micro"
          >
            <Github className="w-[18px] h-[18px]" />
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="text-ink hover:text-vermillion transition-colors duration-micro"
          >
            <Instagram className="w-[18px] h-[18px]" />
          </a>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="sm:hidden flex items-center">
          <HamburgerMenu
            isOpen={mobileMenuOpen}
            onToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
            barColor="#181715"
          />
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-rule bg-paper-deep px-6 py-5 flex flex-col gap-4 shadow-sm animate-fadeIn">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[17px] font-medium no-underline py-1 transition-colors duration-micro ${isActive(item.href)
                ? 'text-black underline underline-offset-4 decoration-2 font-bold'
                : 'text-ink hover:text-black'
                }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Mobile Social Icons */}
          <div className="pt-3 border-t border-rule flex items-center gap-5">
            <a
              href={mailtoHref}
              aria-label="Gmail"
              className="text-ink hover:text-vermillion transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={contactDetails.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-ink hover:text-vermillion transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-ink hover:text-vermillion transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
