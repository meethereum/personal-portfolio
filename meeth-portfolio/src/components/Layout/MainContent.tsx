import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import { tracks } from '../../data';
import type { SectionId } from '../../types';
import { needleSkip } from '../../motion';

import { HomeView }         from '../Views/HomeView';
import { ExperienceView }   from '../Views/ExperienceView';
import { ProjectsView }     from '../Views/ProjectsView';
import { SkillsView }       from '../Views/SkillsView';
import { AchievementsView } from '../Views/AchievementsView';
import { OpenSourceView }   from '../Views/OpenSourceView';
import { PublicationsView } from '../Views/PublicationsView';
import { ContactView }      from '../Views/ContactView';
import { BlogsView }        from '../Views/BlogsView';

const VIEWS: Record<SectionId, React.ComponentType> = {
  intro:        HomeView,
  experience:   ExperienceView,
  projects:     ProjectsView,
  skills:       SkillsView,
  achievements: AchievementsView,
  opensource:   OpenSourceView,
  publications: PublicationsView,
  contact:      ContactView,
  blogs:        BlogsView,
};

export function MainContent() {
  const activeSection = useAppStore((s) => s.activeSection);
  const scrollRef     = useRef<HTMLDivElement>(null);

  // Scroll to top on section change
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [activeSection]);

  // Set per-section accent CSS variable
  useEffect(() => {
    const track = tracks.find((t) => t.id === activeSection);
    if (track) {
      document.documentElement.style.setProperty('--accent', track.accentColor);
      // dim variant
      document.documentElement.style.setProperty(
        '--accent-dim',
        track.accentColor + '44'
      );
    }
  }, [activeSection]);

  const View = VIEWS[activeSection];

  return (
    <main
      ref={scrollRef}
      className="flex-1 overflow-y-auto thin-scroll"
      style={{ background: 'var(--ink-2)' }}
      id="main-content"
      aria-label="Section content"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={needleSkip.enter}
          animate={needleSkip.animate}
          exit={needleSkip.exit}
        >
          <View />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
