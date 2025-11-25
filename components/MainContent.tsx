import React from 'react';
import type { ContentDataType } from '../types';

interface MainContentProps {
  data: ContentDataType;
}

const MainContent: React.FC<MainContentProps> = ({ data }) => {
  const { mainTitle, highlightedTitle, introSection, timelineTitle, items } = data;

  const handleScrollToContent = () => {
    const element = document.getElementById('timeline-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* --- INTRO HEADER --- */}
      <div className="text-center mb-12">
        <h1 
          className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight opacity-0 animate-fade-in" 
          style={{ animationDelay: '100ms' }}
        >
          {mainTitle}
        </h1>
        <h2 
          className="text-4xl md:text-5xl font-extrabold text-blue-600 leading-tight mt-2 opacity-0 animate-fade-in"
          style={{ animationDelay: '250ms' }}
        >
          {highlightedTitle}
        </h2>
      </div>

      {/* --- NEW INTRO SECTION --- */}
      <div 
        className="bg-white p-8 rounded-2xl shadow-sm mb-16 border border-gray-100 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '400ms' }}
      >
        <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
          {introSection.opening.map((paragraph, index) => (
            <p key={`opening-${index}`} className="text-justify">{paragraph}</p>
          ))}
          {introSection.bridge.map((paragraph, index) => (
            <p key={`bridge-${index}`} className="mt-4 text-justify">{paragraph}</p>
          ))}
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mt-10 mb-6">
            {introSection.learnTitle}
        </h3>

        <div className="grid md:grid-cols-3 gap-6 text-center">
            {introSection.learnItems.map((item, index) => (
                <div 
                  key={`learn-${index}`} 
                  className="bg-gray-50 p-6 rounded-xl border border-gray-200 transform hover:-translate-y-1 transition-transform duration-300 opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${600 + index * 150}ms` }}
                >
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                        {item.icon}
                    </div>
                    <h4 className="font-bold text-gray-800 text-lg mb-2">{item.text}</h4>
                    <p className="text-gray-600 text-sm">{item.detail}</p>
                </div>
            ))}
        </div>

        <div 
          className="text-center mt-12 opacity-0 animate-fade-in" 
          style={{ animationDelay: '1100ms' }}
        >
            <p className="text-lg text-gray-800 font-medium mb-6">{introSection.callToAction}</p>
            <button 
              onClick={handleScrollToContent}
              className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 hover:ring-4 hover:ring-blue-300/50"
            >
              Bắt đầu Khám Phá
            </button>
        </div>
      </div>


      {/* --- TIMELINE SECTION --- */}
      <div id="timeline-section" className="mt-12">
        <h3 className="text-3xl font-bold text-gray-900 mb-10">
          {timelineTitle}
        </h3>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 h-full border-l-2 border-gray-200"></div>

          {items.map((item, index) => (
            <div key={item.id} className="relative flex items-start mb-12">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center z-10 shadow-lg">
                {item.icon}
              </div>
              <div className="ml-8">
                <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                <p className="text-sm font-mono text-gray-500 mt-1">{item.description}</p>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainContent;