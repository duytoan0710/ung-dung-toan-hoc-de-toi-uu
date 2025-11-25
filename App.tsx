
import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import DerivativeOptimizationContent from './components/DerivativeOptimizationContent';
import LinearProgrammingContent from './components/LinearProgrammingContent';
import RealWorldExamplesContent from './components/RealWorldExamplesContent';
import ChallengeContent from './components/ChallengeContent';
import SimulationContent from './components/SimulationContent';
import { SIDEBAR_ITEMS } from './constants';
import { CONTENT_DATA } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('section-1');

  const renderContent = () => {
    switch (activeSection) {
      case 'section-1':
        return <MainContent data={CONTENT_DATA} />;
      case 'section-2':
        return <DerivativeOptimizationContent />;
      case 'section-3':
        return <LinearProgrammingContent />;
      case 'section-4':
        return <RealWorldExamplesContent />;
      case 'section-6':
        return <ChallengeContent />;
      case 'section-7':
        return <SimulationContent />;
      // Add other sections here in the future
      default:
        return <MainContent data={CONTENT_DATA} />;
    }
  };


  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header />
      <div className="flex flex-1">
        <Sidebar 
          items={SIDEBAR_ITEMS} 
          activeSection={activeSection} 
          onSectionClick={setActiveSection} 
        />
        <main className="flex-1 lg:ml-64 xl:ml-72 p-6 md:p-8 lg:p-12 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;