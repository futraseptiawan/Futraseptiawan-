import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EditPlaceholdersDrawer } from './components/EditPlaceholdersDrawer';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PdfPortfolioModal } from './components/PdfPortfolioModal';
import { buildPdfPages } from './components/PdfPortfolioPages';
import { ProjectModal, type SessionVideoEntry } from './components/ProjectModal';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { ToolsAndProcessSection } from './components/ToolsAndProcessSection';
import { SELECTED_PROJECTS } from './data/portfolioData';
import type {
  AssetSlotKey,
  ContactInfo,
  PortfolioCustomization,
  ProjectCategoryId,
} from './types/portfolio';
import {
  createEmptyCustomization,
  getAdjacentProjectId,
  parseStoredCustomization,
  STORAGE_KEY,
} from './utils/portfolioLogic';

export default function App() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryId>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [pdfOpen, setPdfOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [customization, setCustomization] = useState<PortfolioCustomization>(
    () => {
      try {
        return parseStoredCustomization(
          window.localStorage.getItem(STORAGE_KEY)
        );
      } catch {
        return createEmptyCustomization();
      }
    }
  );
  const [sessionVideos, setSessionVideos] = useState<
    Partial<Record<AssetSlotKey, SessionVideoEntry>>
  >({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customization));
    } catch {
      // Ignore quota errors gracefully; session preview still works.
    }
  }, [customization]);

  const selectedProject = useMemo(
    () =>
      SELECTED_PROJECTS.find((project) => project.id === selectedProjectId) ??
      null,
    [selectedProjectId]
  );

  const printPages = useMemo(
    () =>
      buildPdfPages(
        customization.contact,
        customization.customAssets,
        customization.videoLinks,
        customization.projectLinks,
        customization.experienceDesigns
      ),
    [
      customization.contact,
      customization.customAssets,
      customization.videoLinks,
      customization.projectLinks,
      customization.experienceDesigns,
    ]
  );

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProjectId) return;
      const nextId = getAdjacentProjectId(
        SELECTED_PROJECTS,
        selectedProjectId,
        direction
      );
      if (nextId) {
        setSelectedProjectId(nextId);
      }
    },
    [selectedProjectId]
  );

  const handleChangeContact = useCallback(
    (field: keyof ContactInfo, value: string) => {
      setCustomization((prev) => ({
        ...prev,
        contact: {
          ...prev.contact,
          [field]: value,
        },
      }));
    },
    []
  );

  const handleReplaceAsset = useCallback(
    (slotKey: AssetSlotKey, dataUrl: string) => {
      setCustomization((prev) => ({
        ...prev,
        customAssets: {
          ...prev.customAssets,
          [slotKey]: dataUrl,
        },
      }));
    },
    []
  );

  const handleResetAsset = useCallback((slotKey: AssetSlotKey) => {
    setCustomization((prev) => {
      const nextAssets = { ...prev.customAssets };
      delete nextAssets[slotKey];
      return {
        ...prev,
        customAssets: nextAssets,
      };
    });
  }, []);

  const handleSaveVideoUrl = useCallback(
    (slotKey: AssetSlotKey, url: string) => {
      setCustomization((prev) => ({
        ...prev,
        videoLinks: {
          ...prev.videoLinks,
          [slotKey]: url,
        },
      }));
    },
    []
  );

  const handleClearVideoUrl = useCallback((slotKey: AssetSlotKey) => {
    setCustomization((prev) => {
      const nextLinks = { ...prev.videoLinks };
      delete nextLinks[slotKey];
      return {
        ...prev,
        videoLinks: nextLinks,
      };
    });
  }, []);

  const handleSaveProjectLink = useCallback(
    (slotKey: AssetSlotKey, url: string) => {
      setCustomization((prev) => ({
        ...prev,
        projectLinks: {
          ...prev.projectLinks,
          [slotKey]: url,
        },
      }));
    },
    []
  );

  const handleClearProjectLink = useCallback((slotKey: AssetSlotKey) => {
    setCustomization((prev) => {
      const nextLinks = { ...prev.projectLinks };
      delete nextLinks[slotKey];
      return {
        ...prev,
        projectLinks: nextLinks,
      };
    });
  }, []);

  const handleUpdateExperienceDesignImage = useCallback(
    (slotKey: string, dataUrl: string) => {
      setCustomization((prev) => ({
        ...prev,
        experienceDesigns: {
          ...prev.experienceDesigns,
          [slotKey]: {
            ...prev.experienceDesigns[slotKey],
            image: dataUrl,
          },
        },
      }));
    },
    []
  );

  const handleResetExperienceDesignImage = useCallback((slotKey: string) => {
    setCustomization((prev) => {
      const current = prev.experienceDesigns[slotKey];
      if (!current) return prev;
      const next = { ...prev.experienceDesigns };
      if (current.link) {
        next[slotKey] = { link: current.link };
      } else {
        delete next[slotKey];
      }
      return { ...prev, experienceDesigns: next };
    });
  }, []);

  const handleSaveExperienceDesignLink = useCallback(
    (slotKey: string, url: string) => {
      setCustomization((prev) => ({
        ...prev,
        experienceDesigns: {
          ...prev.experienceDesigns,
          [slotKey]: {
            ...prev.experienceDesigns[slotKey],
            link: url,
          },
        },
      }));
    },
    []
  );

  const handleClearExperienceDesignLink = useCallback((slotKey: string) => {
    setCustomization((prev) => {
      const current = prev.experienceDesigns[slotKey];
      if (!current) return prev;
      const next = { ...prev.experienceDesigns };
      if (current.image) {
        next[slotKey] = { image: current.image };
      } else {
        delete next[slotKey];
      }
      return { ...prev, experienceDesigns: next };
    });
  }, []);

  const handleUploadLocalVideo = useCallback(
    (slotKey: AssetSlotKey, file: File) => {
      const nextUrl = URL.createObjectURL(file);
      setSessionVideos((prev) => {
        const previous = prev[slotKey];
        if (previous) {
          URL.revokeObjectURL(previous.url);
        }
        return {
          ...prev,
          [slotKey]: { url: nextUrl, name: file.name },
        };
      });
    },
    []
  );

  const handleClearLocalVideo = useCallback((slotKey: AssetSlotKey) => {
    setSessionVideos((prev) => {
      const previous = prev[slotKey];
      if (previous) {
        URL.revokeObjectURL(previous.url);
      }
      const next = { ...prev };
      delete next[slotKey];
      return next;
    });
  }, []);

  const handleResetAll = useCallback(() => {
    setSessionVideos((prev) => {
      Object.values(prev).forEach((entry) => {
        if (entry) URL.revokeObjectURL(entry.url);
      });
      return {};
    });
    setCustomization(createEmptyCustomization());
  }, []);

  return (
    <>
      {/* Main Interactive Web Portfolio */}
      <div className="web-portfolio-shell min-h-screen bg-white text-[#111111]">
        <Header onOpenPdf={() => setPdfOpen(true)} />

        <main>
          <HeroSection
            customAssets={customization.customAssets}
            onOpenPdf={() => setPdfOpen(true)}
          />
          <AboutSection />
          <ExpertiseSection />
          <SelectedWorksSection
            projects={SELECTED_PROJECTS}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProject={setSelectedProjectId}
            customAssets={customization.customAssets}
            videoLinks={customization.videoLinks}
            projectLinks={customization.projectLinks}
          />
          <ExperienceSection
            experienceDesigns={customization.experienceDesigns}
            onUpdateDesignImage={handleUpdateExperienceDesignImage}
            onResetDesignImage={handleResetExperienceDesignImage}
            onSaveDesignLink={handleSaveExperienceDesignLink}
            onClearDesignLink={handleClearExperienceDesignLink}
          />
          <ToolsAndProcessSection />
        </main>

        <ContactSection
          contact={customization.contact}
          onOpenPdf={() => setPdfOpen(true)}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />
      </div>

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        totalProjects={SELECTED_PROJECTS.length}
        customAssets={customization.customAssets}
        videoLinks={customization.videoLinks}
        projectLinks={customization.projectLinks}
        sessionVideos={sessionVideos}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateProject}
        onReplaceAsset={handleReplaceAsset}
        onResetAsset={handleResetAsset}
        onSaveVideoUrl={handleSaveVideoUrl}
        onClearVideoUrl={handleClearVideoUrl}
        onSaveProjectLink={handleSaveProjectLink}
        onClearProjectLink={handleClearProjectLink}
        onUploadLocalVideo={handleUploadLocalVideo}
        onClearLocalVideo={handleClearLocalVideo}
      />

      {/* A4 Landscape PDF Portfolio Viewer */}
      <PdfPortfolioModal
        open={pdfOpen}
        contact={customization.contact}
        customAssets={customization.customAssets}
        videoLinks={customization.videoLinks}
        projectLinks={customization.projectLinks}
        experienceDesigns={customization.experienceDesigns}
        onClose={() => setPdfOpen(false)}
        onOpenCustomize={() => setCustomizeOpen(true)}
      />

      {/* Slide-over Placeholder Customization Drawer */}
      <EditPlaceholdersDrawer
        open={customizeOpen}
        contact={customization.contact}
        customAssets={customization.customAssets}
        onClose={() => setCustomizeOpen(false)}
        onChangeContact={handleChangeContact}
        onReplaceAsset={handleReplaceAsset}
        onResetAsset={handleResetAsset}
        onResetAll={handleResetAll}
      />

      {/* Dedicated A4 Landscape Print Deck (visible only in @media print / Save as PDF) */}
      <div className="print-deck-root" aria-hidden="true">
        {printPages.map((page) => (
          <div key={page.number}>{page.render()}</div>
        ))}
      </div>
    </>
  );
}
