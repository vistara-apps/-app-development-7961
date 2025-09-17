import React from 'react';
import { Smartphone, ArrowLeft } from 'lucide-react';

const AppShell = ({ children, showBack, onBack, title }) => {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-surface shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              {showBack && (
                <button 
                  onClick={onBack}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-muted" />
                </button>
              )}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-text">Fixr</span>
              </div>
            </div>
            {title && (
              <h1 className="text-lg font-semibold text-text">{title}</h1>
            )}
          </div>
        </div>
      </header>
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AppShell;