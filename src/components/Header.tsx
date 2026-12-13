import React from 'react';
import { Download } from 'lucide-react';
import {
  RESUME_DATA,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_URL,
  SECTIONS,
  SectionId,
} from '../data/resumeData';

interface HeaderProps {
  mode: '3d' | '2d';
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

export const Header: React.FC<HeaderProps> = ({ mode, activeSection, onNavigate }) => {
  const isDark = mode === '3d';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isDark
          ? 'bg-[#0C0F14]/95 border-b border-white/10 text-[#F1F5F9]'
          : 'bg-[#F8F9FB]/95 border-b border-[#E2E8F0] text-[#0F172A]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('intro')}
          className={`font-display text-base sm:text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] rounded ${
            isDark ? 'text-white hover:text-[#E59A38]' : 'text-[#0F172A] hover:text-[#B45309]'
          } transition-colors`}
        >
          {RESUME_DATA.name}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] rounded ${
                  isDark
                    ? isActive
                      ? 'text-[#E59A38]'
                      : 'text-[#CBD5E1] hover:text-white'
                    : isActive
                      ? 'text-[#B45309]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {sec.shortLabel}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] transition-transform duration-200 origin-left ${
                    isDark ? 'bg-[#E59A38]' : 'bg-[#B45309]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <a
            href={RESUME_PDF_URL}
            download={RESUME_DOWNLOAD_FILENAME}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] ${
              isDark
                ? 'bg-[#E59A38] text-[#0C0F14] hover:bg-[#EEA94E]'
                : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
            }`}
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
};
