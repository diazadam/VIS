import React, { useState } from 'react';
import { EtsyProvider } from './contexts/EtsyProvider';
import Header from './components/Header';
import Tabs from './components/Tabs';
import { TABS } from './constants';
import { Tab } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(TABS[0]);

  const ActiveComponent = activeTab.component;

  return (
    <EtsyProvider>
      <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="mb-8">
              <Tabs tabs={TABS} activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>
            <ActiveComponent />
        </main>
        <footer className="text-center py-4 text-gray-500 text-sm">
            <p>Powered by Google Gemini API</p>
        </footer>
      </div>
    </EtsyProvider>
  );
}

export default App;
