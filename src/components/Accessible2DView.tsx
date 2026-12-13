import React, { useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Check,
  Copy,
  Download,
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

interface Accessible2DViewProps {
  webglAvailable: boolean;
  onSwitchTo3D: () => void;
  onOpenProject: (project: ProjectItem) => void;
  sectionRefs: React.MutableRefObject<Record<SectionId, HTMLElement | null>>;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Android Infotainment',
  'Testing & Automation',
  'Web & Backend',
];

export const Accessible2DView: React.FC<Accessible2DViewProps> = ({
  webglAvailable,
  onSwitchTo3D,
  onOpenProject,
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
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#0F172A] pt-24 pb-20">
      <main className="max-w-5xl mx-auto px-5 sm:px-8 space-y-16">
        {/* INTRO SECTION */}
        <section
          id="section-intro"
          ref={(el) => {
            sectionRefs.current.intro = el;
          }}
          className="scroll-mt-24 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#475569]">
                <span className="text-[#B45309] font-medium">2D Accessible Portfolio</span>
                <span aria-hidden="true">·</span>
                <span>{RESUME_DATA.location}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F172A] leading-[1.08]">
                {RESUME_DATA.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#334155]">
                {RESUME_DATA.role} · {RESUME_DATA.specialty}
              </p>
              <p className="text-base leading-relaxed text-[#334155] pt-1">
                {RESUME_DATA.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {webglAvailable && (
                <button
                  type="button"
                  onClick={onSwitchTo3D}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-medium hover:bg-[#1E293B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
                >
                  <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Return to 3D View</span>
                </button>
              )}
              <a
                href={RESUME_PDF_URL}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[#0F172A] text-sm font-medium hover:border-[#0F172A] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* 2-column automotive focus areas row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RESUME_DATA.focusAreas.map((area) => (
              <div
                key={area.title}
                className="p-5 rounded-xl bg-white border border-[#E2E8F0] space-y-1.5"
              >
                <div className="font-display text-base font-semibold text-[#0F172A]">
                  {area.title}
                </div>
                <div className="text-sm text-[#475569] leading-relaxed">{area.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE, EDUCATION & ACHIEVEMENTS */}
        <section
          id="section-experience"
          ref={(el) => {
            sectionRefs.current.experience = el;
          }}
          className="scroll-mt-24 space-y-8"
        >
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#B45309] font-medium">02. Experience</div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
              Work History
            </h2>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] bg-white rounded-2xl px-6 sm:px-8 border">
            {RESUME_DATA.experience.map((job) => (
              <article key={job.id} className="py-6 sm:py-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                      {job.role}
                    </h3>
                    <p className="text-sm font-medium text-[#B45309]">{job.company}</p>
                  </div>
                  <span className="font-mono text-xs text-[#475569] tabular-nums whitespace-nowrap">
                    {job.period}
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  {job.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B45309] shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-2">
              <div className="text-xs font-mono text-[#B45309] font-medium">Education</div>
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                {RESUME_DATA.education.degree}
              </h3>
              <p className="text-sm text-[#334155]">{RESUME_DATA.education.institution}</p>
              <p className="font-mono text-xs text-[#64748B] tabular-nums">
                {RESUME_DATA.education.period}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
              <div className="text-xs font-mono text-[#B45309] font-medium">Achievements</div>
              <ul className="space-y-2.5 text-sm text-[#334155] leading-relaxed">
                {RESUME_DATA.achievements.map((ach) => (
                  <li key={ach} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B45309] shrink-0"
                    />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PROJECTS & WORK HIGHLIGHTS */}
        <section
          id="section-projects"
          ref={(el) => {
            sectionRefs.current.projects = el;
          }}
          className="scroll-mt-24 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono text-[#B45309] font-medium">03. Projects</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
                Key Project &amp; Work Highlights
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EEF2F6] border border-[#E2E8F0]"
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
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                      active
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project)}
                className="group text-left p-6 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#B45309] transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#64748B] tabular-nums">
                    <span className="text-[#B45309] font-medium">{project.classification}</span>
                    <span>{project.period}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#B45309] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#334155] leading-relaxed">{project.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B] truncate">
                    {project.technologies.join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309] whitespace-nowrap shrink-0">
                    <span>Open Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section
          id="section-skills"
          ref={(el) => {
            sectionRefs.current.skills = el;
          }}
          className="scroll-mt-24 space-y-6"
        >
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#B45309] font-medium">04. Technical Skills</div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
              Skills &amp; Tooling
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] px-6 sm:px-8 divide-y divide-[#E2E8F0]">
            {RESUME_DATA.skills.map((group) => (
              <div
                key={group.id}
                className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <h3 className="sm:col-span-4 text-sm font-semibold text-[#0F172A]">
                  {group.category}
                </h3>
                <p className="sm:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="section-contact"
          ref={(el) => {
            sectionRefs.current.contact = el;
          }}
          className="scroll-mt-24 space-y-6"
        >
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#B45309] font-medium">05. Contact</div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
              Direct Contact &amp; Resume
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#64748B]">Email</div>
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  className="text-sm font-semibold text-[#0F172A] hover:text-[#B45309] break-all block"
                >
                  {RESUME_DATA.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME_DATA.email, 'email')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono text-[#64748B]">Phone</div>
                <a
                  href={RESUME_DATA.phoneHref}
                  className="font-mono text-sm font-semibold text-[#0F172A] hover:text-[#B45309] tabular-nums block"
                >
                  {RESUME_DATA.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME_DATA.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy number</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono text-[#64748B]">LinkedIn</div>
                <a
                  href={RESUME_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F172A] hover:text-[#B45309]"
                >
                  <span>{RESUME_DATA.linkedinLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <div className="text-xs text-[#64748B]">{RESUME_DATA.location}</div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${RESUME_DATA.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-sm font-medium hover:bg-[#1E293B] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={RESUME_PDF_URL}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[#0F172A] text-sm font-medium hover:border-[#0F172A] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>

              <a
                href={RESUME_DATA.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#CBD5E1] text-[#0F172A] text-sm font-medium hover:border-[#0F172A] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {RESUME_DATA.phone}</span>
              </a>
            </div>
          </div>
        </section>

        <footer className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <span>
            {RESUME_DATA.name} · {RESUME_DATA.location}
          </span>
          <span>All portfolio content sourced directly from attached resume.</span>
        </footer>
      </main>
    </div>
  );
};
