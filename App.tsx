import React, { useState } from 'react';
import { TABS } from './constants';
import { Tab } from './types';
import Header from './components/Header';
import Tabs from './components/Tabs';
import PhotoEnhancer from './components/PhotoEnhancer';
import MockupGenerator from './components/MockupGenerator';
import CompetitionAnalysis from './components/CompetitionAnalysis';
import AltTextGenerator from './components/AltTextGenerator';
import { EtsyProvider } from './contexts/EtsyProvider';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(TABS[0]);

  const renderContent = () => {
    switch (activeTab.id) {
      case 'enhancer':
        return <PhotoEnhancer />;
      case 'mockups':
        return <MockupGenerator />;
      case 'analysis':
        return <CompetitionAnalysis />;
      case 'alt-text':
        return <AltTextGenerator />;
      default:
        return <PhotoEnhancer />;
    }
  };

  return (
    <EtsyProvider>
      <div className="min-h-screen bg-gray-900 font-sans">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col items-center w-full">
            <Tabs tabs={TABS} activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="mt-8 w-full">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </EtsyProvider>
  );
};

export default App;