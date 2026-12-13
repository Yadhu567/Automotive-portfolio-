import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, FileText, Layers } from 'lucide-react';
import { SECTIONS, SectionId } from '../data/resumeData';

interface BottomControlDockProps {
  activeSection: SectionId;
  inspectMode: boolean;
  onSelectSection: (sectionId: SectionId) => void;
  onToggleInspectMode: () => void;
  onSwitchTo2D: () => void;
}

export const BottomControlDock: React.FC<BottomControlDockProps> = ({
  activeSection,
  inspectMode,
  onSelectSection,
  onToggleInspectMode,
  onSwitchTo2D,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key === 'h' || e.key === 'H') {
        setCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center w-[min(920px,94vw)] pointer-events-none"
      aria-label="3D scene controls"
    >
      {/* Collapse / Expand tab attached to top edge of dock */}
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#121722] border border-b-0 border-white/15 text-[11px] font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
        aria-expanded={!collapsed}
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Show Controls</span>
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hide Controls</span>
          </>
        )}
      </button>

      {/* Main unified horizontal dock (solid surface, zero backdrop-filter over WebGL) */}
      <div
        className={`pointer-events-auto w-full rounded-xl bg-[#121722] border border-white/15 shadow-2xl transition-all duration-200 overflow-hidden ${
          collapsed ? 'max-h-0 opacity-0 border-transparent pointer-events-none' : 'max-h-40 opacity-100'
        }`}
      >
        <div className="px-3 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
          {/* Station quick-jump tabs */}
          <div className="flex items-center gap-1 overflow-x-auto max-w-full">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] ${
                    isActive
                      ? 'bg-[#E59A38] text-[#0C0F14]'
                      : 'text-[#CBD5E1] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-75 mr-1 tabular-nums">
                    {sec.index}
                  </span>
                  <span>{sec.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Right actions: Inspect 3D & 2D Accessible View */}
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <button
              type="button"
              onClick={onToggleInspectMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38] ${
                inspectMode
                  ? 'bg-[#E59A38]/20 border-[#E59A38] text-[#FDE68A]'
                  : 'bg-[#192030] border-white/10 text-[#E2E8F0] hover:border-white/25 hover:text-white'
              }`}
            >
              {inspectMode ? (
                <>
                  <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Show Content</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Inspect 3D</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onSwitchTo2D}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 bg-[#192030] border border-white/10 text-[#E2E8F0] hover:border-[#E59A38]/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>2D Accessible View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
