
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
        Nano Banana Photo Editor
      </h1>
      <p className="mt-2 text-lg text-slate-400">
        Bring your creative visions to life with AI-powered image editing.
      </p>
    </header>
  );
};
