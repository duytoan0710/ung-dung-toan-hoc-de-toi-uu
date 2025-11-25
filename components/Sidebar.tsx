
import React from 'react';
import type { SidebarItemType } from '../types';

interface SidebarProps {
  items: SidebarItemType[];
  activeSection: string;
  onSectionClick: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ items, activeSection, onSectionClick }) => {
  return (
    <aside className="hidden lg:block fixed top-16 left-0 h-full w-64 xl:w-72 bg-white border-r border-gray-200 p-6">
      <h2 className="text-sm font-bold text-gray-500 tracking-wider uppercase mb-4">
        Nội dung chuyên đề
      </h2>
      <nav>
        <ul>
          {items.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionClick(item.id)}
                  className={`w-full flex items-center space-x-3 text-left px-4 py-2.5 my-1 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-gray-400'}>
                    {React.cloneElement(item.icon, { className: 'w-5 h-5' })}
                  </span>
                  <span className="font-medium text-sm">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
