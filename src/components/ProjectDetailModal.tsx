import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectItem } from '../data/resumeData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  mode: '3d' | '2d';
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  mode,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isDark = mode === '3d';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl border ${
          isDark
            ? 'bg-[#121722] border-white/15 text-[#F1F5F9]'
            : 'bg-white border-[#CBD5E1] text-[#0F172A]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-current/10">
          <div className="space-y-2">
            <div
              className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono tabular-nums ${
                isDark ? 'text-[#94A3B8]' : 'text-[#475569]'
              }`}
            >
              <span className={isDark ? 'text-[#E59A38]' : 'text-[#B45309]'}>
                {project.classification}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight"
            >
              {project.title}
            </h3>
            {project.context !== project.classification && (
              <p className={`text-sm ${isDark ? 'text-[#CBD5E1]' : 'text-[#334155]'}`}>
                {project.context}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className={`p-2 rounded-lg shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] ${
              isDark
                ? 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <p
            className={`text-base leading-relaxed ${
              isDark ? 'text-[#CBD5E1]' : 'text-[#334155]'
            }`}
          >
            {project.summary}
          </p>

          <div>
            <h4
              className={`text-sm font-semibold mb-3 ${
                isDark ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              Key Engineering Contributions
            </h4>
            <ul className="space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className={`flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed ${
                    isDark ? 'text-[#CBD5E1]' : 'text-[#334155]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                      isDark ? 'bg-[#E59A38]' : 'bg-[#B45309]'
                    }`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-current/10">
            <h4
              className={`text-sm font-semibold mb-2 ${
                isDark ? 'text-white' : 'text-[#0F172A]'
              }`}
            >
              Technologies &amp; Tools Used
            </h4>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? 'text-[#94A3B8]' : 'text-[#475569]'
              }`}
            >
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-current/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] ${
              isDark
                ? 'bg-white/10 text-white hover:bg-white/15'
                : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
            }`}
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
