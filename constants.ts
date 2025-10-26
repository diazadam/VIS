// Fix: Created constants for application tabs.
import { Tab } from './types';
import PhotoEnhancer from './components/PhotoEnhancer';
import MockupGenerator from './components/MockupGenerator';
import CompetitionAnalysis from './components/CompetitionAnalysis';
import AltTextGenerator from './components/AltTextGenerator';
import VideoMockupGenerator from './components/VideoMockupGenerator';

export const TABS: Tab[] = [
  { id: 'photo-enhancer', name: 'Photo Enhancer', component: PhotoEnhancer },
  { id: 'mockup-generator', name: 'Mockup Generator', component: MockupGenerator },
  { id: 'video-mockup', name: 'Video Mockups', component: VideoMockupGenerator },
  { id: 'competition-analysis', name: 'Competition Analysis', component: CompetitionAnalysis },
  { id: 'alt-text', name: 'Alt Text Generator', component: AltTextGenerator },
];
