import { useCallback, useEffect, useRef, useState } from 'react';
import { Accessible2DView } from './components/Accessible2DView';
import { BottomControlDock } from './components/BottomControlDock';
import { Header } from './components/Header';
import { Portfolio3DCanvas } from './components/Portfolio3DCanvas';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SpatialSectionsOverlay } from './components/SpatialSectionsOverlay';
import { ProjectItem, SECTIONS, SectionId } from './data/resumeData';

function getInitialViewMode(): '3d' | '2d' {
  if (typeof window === 'undefined') return '3d';
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return prefersReduced ? '2d' : '3d';
}

export default function App() {
  const [viewMode, setViewMode] = useState<'3d' | '2d'>(getInitialViewMode);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>('intro');
  const [inspectMode, setInspectMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const scrollProgressRef = useRef<number>(0);
  const sectionRefs = useRef<Record<SectionId, HTMLElement | null>>({
    intro: null,
    experience: null,
    projects: null,
    skills: null,
    contact: null,
  });

  // Sync body background color with current mode so overscroll never flashes
  useEffect(() => {
    document.body.style.backgroundColor = viewMode === '3d' ? '#0C0F14' : '#F8F9FB';
  }, [viewMode]);

  // Track scroll progress (0..1) and active section smoothly
  useEffect(() => {
    const updateScrollState = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = progress;

      // Determine active section closest to viewport vertical midpoint
      const viewportMid = window.innerHeight * 0.42;
      let closestId: SectionId = 'intro';
      let closestDist = Infinity;

      for (const sec of SECTIONS) {
        const el = sectionRefs.current[sec.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.35;
        const dist = Math.abs(center - viewportMid);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = sec.id;
        }
      }

      setActiveSection(closestId);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [viewMode]);

  const handleNavigate = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    const el = sectionRefs.current[sectionId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSwitchTo2D = useCallback(() => {
    setInspectMode(false);
    setViewMode('2d');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSwitchTo3D = useCallback(() => {
    if (!webglAvailable) return;
    setViewMode('3d');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [webglAvailable]);

  const handleWebGLUnavailable = useCallback(() => {
    setWebglAvailable(false);
    setViewMode('2d');
  }, []);

  return (
    <div className="min-h-screen relative">
      <Header
        mode={viewMode}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {viewMode === '3d' && webglAvailable ? (
        <>
          <Portfolio3DCanvas
            scrollProgressRef={scrollProgressRef}
            activeSection={activeSection}
            inspectMode={inspectMode}
            onSelectSection={handleNavigate}
            onWebGLUnavailable={handleWebGLUnavailable}
          />

          <SpatialSectionsOverlay
            inspectMode={inspectMode}
            onNavigate={handleNavigate}
            onOpenProject={setSelectedProject}
            onSwitchTo2D={handleSwitchTo2D}
            sectionRefs={sectionRefs}
          />

          {inspectMode && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-4 py-1.5 rounded-lg bg-[#121722] border border-white/15 text-xs text-[#CBD5E1] whitespace-nowrap">
              Drag horizontally to orbit · Click any 3D station to focus
            </div>
          )}

          <BottomControlDock
            activeSection={activeSection}
            inspectMode={inspectMode}
            onSelectSection={handleNavigate}
            onToggleInspectMode={() => setInspectMode((prev) => !prev)}
            onSwitchTo2D={handleSwitchTo2D}
          />
        </>
      ) : (
        <Accessible2DView
          webglAvailable={webglAvailable}
          onSwitchTo3D={handleSwitchTo3D}
          onOpenProject={setSelectedProject}
          sectionRefs={sectionRefs}
        />
      )}

      <ProjectDetailModal
        project={selectedProject}
        mode={viewMode}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
