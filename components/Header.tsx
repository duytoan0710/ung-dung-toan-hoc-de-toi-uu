
import React from 'react';

const RefreshCwIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 4L15 9M4 20l5-5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 15l6-6" />
    </svg>
);


const MonitorIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="18" height="12" rx="2" ry="2"></rect>
        <line x1="7" y1="19" x2="17" y2="19"></line>
        <line x1="12" y1="15" x2="12" y2="19"></line>
    </svg>
);


const MaximizeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10 w-full">
      <div className="mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="text-md text-gray-700">
          <span className="font-semibold">Chuyên đề 12.2:</span> Ứng dụng toán học để giải quyết một số bài toán tối ưu
        </h1>
        <div className="flex items-center space-x-4 text-gray-500">
          <button className="flex items-center space-x-2 hover:text-gray-800">
            <MonitorIcon className="w-5 h-5" />
            <span className="text-sm">Device</span>
          </button>
          <button className="hover:text-gray-800">
            <RefreshCwIcon className="w-5 h-5" />
          </button>
          <button className="hover:text-gray-800">
            <MaximizeIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
