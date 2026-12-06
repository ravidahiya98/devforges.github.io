import { createContext, useContext } from 'react';
import type { SectionId } from './scrollMode';

interface StageApi {
  active: SectionId;
  scrollToSection: (id: SectionId) => void;
}

export const StageContext = createContext<StageApi>({
  active: 'hero',
  scrollToSection: () => {},
});

export const useStage = () => useContext(StageContext);
