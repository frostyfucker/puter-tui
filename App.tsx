import React from 'react';
import Terminal from './components/Terminal';

const App: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen font-mono p-4 sm:p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-6xl h-[calc(100vh-2rem)] sm:h-[calc(100vh-4rem)] flex flex-col border border-purple-500/30 rounded-xl shadow-[0_0_25px_rgba(168,85,247,0.3)]">
        <header className="w-full flex items-center justify-between bg-gray-900 p-2 rounded-t-xl">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <div className="w-3 h-3 rounded-full bg-purple-500/50"></div>
          </div>
          <h1 className="text-gray-400 text-sm">Puter TUI :: CyberCore v2.1</h1>
          <div className="w-16"></div> {/* Spacer */}
        </header>
        <main className="w-full flex-1 bg-black/80 backdrop-blur-sm rounded-b-xl overflow-hidden">
          <Terminal />
        </main>
      </div>
    </div>
  );
};

export default App;