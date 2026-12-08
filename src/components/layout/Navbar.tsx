'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Download,
  Menu,
  X,
  Sparkles,
  Sun,
  Moon,
  Shield,
  Briefcase,
  Layers,
  GraduationCap,
  BookOpen,
  Mail,
  User,
  FlaskConical,
  Award,
} from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', href: '/', icon: Sparkles },
  { name: 'About', href: '/about', icon: User },
  { name: 'Qualifications', href: '/education', icon: GraduationCap },
  { name: 'Experience', href: '/experience', icon: Briefcase },
  { name: 'Skills', href: '/skills', icon: Layers },
  { name: 'Projects', href: '/projects', icon: FlaskConical },
  { name: 'Research', href: '/research', icon: BookOpen },
  { name: 'Certifications', href: '/certifications', icon: Award },
  { name: 'Blog', href: '/blog', icon: BookOpen },
  { name: 'Contact', href: '/contact', icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // On mount: read persisted preference or system preference
  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light') {
      setIsDark(false);
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else if (stored === 'dark') {
      setIsDark(true);
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      // No preference stored: check system
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
      if (!prefersDark) {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#080d1a]/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20'
            : 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm shadow-[#1F1F68]/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo / Identity */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className={`relative w-[60px] h-[40px] xl:w-[66px] xl:h-[44px] rounded-xl overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-200 border shrink-0 ${
              isDark
                ? 'border-cyan-500/40 shadow-cyan-500/20 bg-[#050a18]'
                : 'border-[#1F1F68]/25 shadow-[#1F1F68]/15 bg-[#050a18]'
            }`}>
              <Image
                src="/assets/ajeet-kumar-logo.png"
                alt="Ajeet Kumar Brand Logo"
                fill
                priority
                sizes="72px"
                className="object-cover object-center"
              />
            </div>
            <div className="whitespace-nowrap">
              <span className={`font-bold text-base xl:text-lg transition-colors ${
                isDark ? 'text-slate-100 group-hover:text-cyan-400' : 'text-[#1F1F68] group-hover:text-[#0096D9]'
              }`}>
                Ajeet Kumar
              </span>
              <span className={`hidden sm:block text-[10px] xl:text-[11px] font-medium tracking-wide ${
                isDark ? 'text-cyan-400/90' : 'text-[#0096D9]'
              }`}>
                AI/ML &amp; Agentic AI Specialist
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? isDark
                        ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 shadow-sm'
                        : 'text-[#1F1F68] bg-[#1F1F68]/[0.08] border border-[#1F1F68]/20 shadow-sm font-semibold'
                      : isDark
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                        : 'text-slate-600 hover:text-[#1F1F68] hover:bg-[#1F1F68]/[0.05]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons: Theme Switcher + Admin + CV Download */}
          <div className="hidden md:flex items-center gap-2 xl:gap-3 shrink-0">
            <Link
              href="/admin/dashboard"
              className={`p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50'
                  : 'text-slate-500 hover:text-[#1F1F68] hover:bg-[#1F1F68]/[0.06]'
              }`}
              title="Admin Panel"
            >
              <Shield className="w-4 h-4" />
            </Link>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all border ${
                isDark
                  ? 'text-slate-400 hover:text-amber-400 bg-slate-800/60 border-slate-700/60 hover:border-amber-500/40'
                  : 'text-[#1F1F68] hover:text-amber-600 bg-slate-100 border-slate-200 hover:border-amber-300'
              }`}
              title={isDark ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
              aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* CV Download Button */}
            <a
              href="/api/cv/download"
              download="Ajeet_Kumar_CV.pdf"
              className={`btn-primary-gradient relative inline-flex items-center gap-1.5 xl:gap-2 px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold !text-white whitespace-nowrap shrink-0 rounded-lg shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all ${
                isDark
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 shadow-blue-500/20 hover:shadow-cyan-500/30'
                  : 'bg-gradient-to-r from-[#1F1F68] to-[#0096D9] shadow-[#0096D9]/30 hover:shadow-[#0096D9]/50'
              }`}
            >
              <Download className="w-4 h-4 animate-bounce" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all ${
                isDark
                  ? 'text-slate-300 hover:text-amber-400 bg-slate-800/50'
                  : 'text-[#1F1F68] hover:text-amber-600 bg-slate-100'
              }`}
              aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg focus:outline-none transition-colors ${
                isDark
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  : 'text-[#1F1F68] hover:text-[#0096D9] hover:bg-[#1F1F68]/[0.06]'
              }`}
              aria-label="Open Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className={`md:hidden backdrop-blur-xl border-b px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200 ${
          isDark
            ? 'bg-[#0a101f]/95 border-slate-800'
            : 'bg-white/95 border-slate-200'
        }`}>
          <div className="grid grid-cols-2 gap-2 pt-2">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? isDark
                        ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                        : 'bg-[#1F1F68]/[0.08] text-[#1F1F68] border border-[#1F1F68]/20 font-semibold'
                      : isDark
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                        : 'text-slate-600 hover:text-[#1F1F68] hover:bg-[#1F1F68]/[0.05]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isDark ? 'text-cyan-400' : 'text-[#0096D9]'}`} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className={`pt-3 border-t flex flex-col gap-2 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <a
              href="/api/cv/download"
              download="Ajeet_Kumar_CV.pdf"
              className={`btn-primary-gradient flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg font-semibold !text-white shadow-md text-sm ${
                isDark
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 shadow-cyan-500/20'
                  : 'bg-gradient-to-r from-[#1F1F68] to-[#0096D9] shadow-[#0096D9]/25'
              }`}
            >
              <Download className="w-4 h-4" />
              <span>Download CV (Latest)</span>
            </a>

            <Link
              href="/admin/login"
              className={`flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg font-medium text-xs ${
                isDark
                  ? 'text-slate-300 bg-slate-800/80 hover:bg-slate-800'
                  : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
              }`}
            >
              <Shield className={`w-3.5 h-3.5 ${isDark ? 'text-cyan-400' : 'text-[#0096D9]'}`} />
              <span>Admin Management Portal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
