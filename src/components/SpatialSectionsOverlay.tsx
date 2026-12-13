import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  Phone,
} from 'lucide-react';
import {
  ProjectCategory,
  ProjectItem,
  RESUME_DATA,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_URL,
  SectionId,
} from '../data/resumeData';

interface SpatialSectionsOverlayProps {
  inspectMode: boolean;
  onNavigate: (sectionId: SectionId) => void;
  onOpenProject: (project: ProjectItem) => void;
  onSwitchTo2D: () => void;
  sectionRefs: React.MutableRefObject<Record<SectionId, HTMLElement | null>>;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Android Infotainment',
  'Testing & Automation',
  'Web & Backend',
];

export const SpatialSectionsOverlay: React.FC<SpatialSectionsOverlayProps> = ({
  inspectMode,
  onNavigate,
  onOpenProject,
  onSwitchTo2D,
  sectionRefs,
}) => {
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const filteredProjects =
    projectFilter === 'All'
      ? RESUME_DATA.projects
      : RESUME_DATA.projects.filter((p) => p.category === projectFilter);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <main
      className={`relative z-20 pointer-events-none transition-opacity duration-200 ${
        inspectMode ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* SECTION 01: INTRO */}
      <section
        id="section-intro"
        ref={(el) => {
          sectionRefs.current.intro = el;
        }}
        className="min-h-screen flex items-center pt-24 pb-28 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div
            className={`lg:col-span-6 xl:col-span-5 rounded-2xl bg-[#10141D]/92 border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 ${
              inspectMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#94A3B8]">
              <span className="text-[#E59A38]">01. Intro</span>
              <span aria-hidden="true">·</span>
              <span>{RESUME_DATA.location}</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
                {RESUME_DATA.name}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#E59A38]">
                {RESUME_DATA.role} · {RESUME_DATA.specialty}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">
              {RESUME_DATA.summary}
            </p>

            {/* Clean automotive focus areas (zero percentage clutter) */}
            <div className="divide-y divide-white/10 pt-3 border-t border-white/10">
              {RESUME_DATA.focusAreas.map((area) => (
                <div key={area.title} className="py-2.5 first:pt-1 last:pb-0 space-y-0.5">
                  <div className="text-sm font-semibold text-white">{area.title}</div>
                  <div className="text-xs text-[#94A3B8] leading-relaxed">{area.detail}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E59A38] text-[#0C0F14] text-sm font-semibold hover:bg-[#EEA94E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Experience</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onSwitchTo2D}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#192030] border border-white/15 text-[#F1F5F9] text-sm font-medium hover:border-[#E59A38]/70 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>2D / Accessible View</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: ABOUT & EXPERIENCE */}
      <section
        id="section-experience"
        ref={(el) => {
          sectionRefs.current.experience = el;
        }}
        className="min-h-screen flex items-center py-28 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="hidden lg:block lg:col-span-5" />
          <div
            className={`lg:col-span-7 rounded-2xl bg-[#10141D]/94 border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 ${
              inspectMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-[#E59A38]">02. About &amp; Experience</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Work History, Education &amp; Recognition
              </h2>
            </div>

            {/* Experience timeline */}
            <div className="divide-y divide-white/10">
              {RESUME_DATA.experience.map((job) => (
                <article key={job.id} className="py-5 first:pt-1 last:pb-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {job.role}
                      </h3>
                      <p className="text-sm text-[#E59A38] font-medium">{job.company}</p>
                    </div>
                    <span className="font-mono text-xs text-[#94A3B8] tabular-nums whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {job.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E59A38] shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Education & Achievements side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-white/10">
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-medium text-[#E59A38]">Education</h3>
                <p className="font-display text-base font-semibold text-white">
                  {RESUME_DATA.education.degree}
                </p>
                <p className="text-sm text-[#CBD5E1]">{RESUME_DATA.education.institution}</p>
                <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
                  {RESUME_DATA.education.period}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-mono font-medium text-[#E59A38]">Achievements</h3>
                <ul className="space-y-2 text-sm text-[#CBD5E1] leading-relaxed">
                  {RESUME_DATA.achievements.map((ach) => (
                    <li key={ach} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E59A38] shrink-0"
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: PROJECTS */}
      <section
        id="section-projects"
        ref={(el) => {
          sectionRefs.current.projects = el;
        }}
        className="min-h-screen flex items-center py-28 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div
            className={`lg:col-span-7 rounded-2xl bg-[#10141D]/94 border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 ${
              inspectMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#E59A38]">03. Projects &amp; Work Highlights</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Selected Engineering Deliveries
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Every entry below is sourced directly from the resume. Select a category to filter or open any card for full details.
              </p>
            </div>

            {/* Interactive filter controls */}
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#171D2B] border border-white/10"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = projectFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setProjectFilter(category)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] ${
                      active
                        ? 'bg-[#E59A38] text-[#0C0F14]'
                        : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Project list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="group text-left p-5 rounded-xl bg-[#161C29] border border-white/10 hover:border-[#E59A38]/70 transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#94A3B8] tabular-nums">
                      <span className="text-[#E59A38]">{project.classification}</span>
                      <span>{project.period}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white group-hover:text-[#E59A38] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#94A3B8] truncate">
                      {project.technologies.slice(0, 4).join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E59A38] whitespace-nowrap shrink-0">
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: SKILLS */}
      <section
        id="section-skills"
        ref={(el) => {
          sectionRefs.current.skills = el;
        }}
        className="min-h-screen flex items-center py-28 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="hidden lg:block lg:col-span-5" />
          <div
            className={`lg:col-span-7 rounded-2xl bg-[#10141D]/94 border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 ${
              inspectMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-[#E59A38]">04. Technical Skills</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Core Stack Across Infotainment, QA &amp; Web
              </h2>
            </div>

            <div className="divide-y divide-white/10">
              {RESUME_DATA.skills.map((group) => (
                <div
                  key={group.id}
                  className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <h3 className="sm:col-span-4 text-sm font-semibold text-white">
                    {group.category}
                  </h3>
                  <p className="sm:col-span-8 text-sm leading-relaxed text-[#CBD5E1]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: CONTACT */}
      <section
        id="section-contact"
        ref={(el) => {
          sectionRefs.current.contact = el;
        }}
        className="min-h-screen flex items-center pt-24 pb-36 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div
            className={`lg:col-span-6 xl:col-span-5 rounded-2xl bg-[#10141D]/94 border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6 ${
              inspectMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#E59A38]">05. Contact</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Get in Touch
              </h2>
              <p className="text-sm leading-relaxed text-[#CBD5E1]">
                Based in {RESUME_DATA.location}. Reach out directly via email, phone, or LinkedIn, or download the original resume PDF below.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {/* Email row */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-mono text-[#94A3B8]">Email</div>
                  <a
                    href={`mailto:${RESUME_DATA.email}`}
                    className="text-sm sm:text-base font-medium text-white hover:text-[#E59A38] transition-colors truncate block"
                  >
                    {RESUME_DATA.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME_DATA.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#192030] border border-white/10 text-xs font-medium text-[#E2E8F0] hover:border-[#E59A38]/70 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E59A38]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone row */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-mono text-[#94A3B8]">Phone</div>
                  <a
                    href={RESUME_DATA.phoneHref}
                    className="font-mono text-sm sm:text-base font-medium text-white hover:text-[#E59A38] transition-colors tabular-nums block"
                  >
                    {RESUME_DATA.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME_DATA.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#192030] border border-white/10 text-xs font-medium text-[#E2E8F0] hover:border-[#E59A38]/70 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E59A38]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn row */}
              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-mono text-[#94A3B8]">LinkedIn</div>
                  <a
                    href={RESUME_DATA.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-medium text-white hover:text-[#E59A38] transition-colors truncate block"
                  >
                    {RESUME_DATA.linkedinLabel}
                  </a>
                </div>
                <a
                  href={RESUME_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#192030] border border-white/10 text-xs font-medium text-[#E2E8F0] hover:border-[#E59A38]/70 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${RESUME_DATA.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#E59A38] text-[#0C0F14] text-sm font-semibold hover:bg-[#EEA94E] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={RESUME_PDF_URL}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#192030] border border-white/15 text-[#F1F5F9] text-sm font-medium hover:border-[#E59A38]/70 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <a
                href={RESUME_DATA.phoneHref}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#192030] border border-white/15 text-[#F1F5F9] text-sm font-medium hover:border-[#E59A38]/70 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
