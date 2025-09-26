import React, { useState } from 'react';
import { MagicWandIcon, LandscapeIcon, BackspaceIcon, SparklesIcon, SunIcon, AdjustmentsHorizontalIcon, CameraIcon, UndoIcon, RedoIcon } from './IconComponents';

interface EditControlsProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isDisabled: boolean;
  isLoading: boolean;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const EditControls: React.FC<EditControlsProps> = ({
  prompt,
  setPrompt,
  onGenerate,
  isDisabled,
  isLoading,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}) => {
  const [showBgHelper, setShowBgHelper] = useState(false);
  const [bgPrompt, setBgPrompt] = useState('');
  const [showEffectHelper, setShowEffectHelper] = useState(false);
  const [effectPrompt, setEffectPrompt] = useState('');

  const handleApplyBgPrompt = () => {
    if (!bgPrompt.trim()) return;
    const fullPrompt = `Add ${bgPrompt} in the background, making sure it complements the main subject.`;
    setPrompt(fullPrompt);
    setBgPrompt('');
    setShowBgHelper(false);
  };

  const handleApplyEffectPrompt = () => {
    if (!effectPrompt.trim()) return;
    const fullPrompt = `Apply a ${effectPrompt} effect to the image.`;
    setPrompt(fullPrompt);
    setEffectPrompt('');
    setShowEffectHelper(false);
  };

  const handleRemoveBg = () => {
    setPrompt("Remove the background and make it transparent.");
  };

  const handleEnhance = () => {
    setPrompt("Enhance the overall quality of the image, sharpening details and improving contrast.");
  };

  const handleLighting = () => {
    setPrompt("Adjust the lighting to be more dramatic, with a stronger key light and softer fill light, enhancing the mood of the image.");
  };

  const handleColorCorrect = () => {
    setPrompt("Apply color correction to balance the tones and make the colors more vibrant.");
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-200">2. Describe Your Edit</h2>
        <div className="flex items-center space-x-2">
          <button 
            onClick={onUndo} 
            disabled={!canUndo || isLoading}
            className="p-2 rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
            aria-label="Undo"
            title="Undo"
          >
            <UndoIcon className="h-5 w-5" />
          </button>
          <button 
            onClick={onRedo} 
            disabled={!canRedo || isLoading}
            className="p-2 rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
            aria-label="Redo"
            title="Redo"
          >
            <RedoIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium text-slate-400 mb-2">Quick Edits</h3>
        <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleEnhance}
              disabled={isDisabled}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              title="Enhance image quality"
            >
              <SparklesIcon className="h-4 w-4" />
              Enhance
            </button>
             <button
              onClick={handleLighting}
              disabled={isDisabled}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              title="Adjust lighting"
            >
              <SunIcon className="h-4 w-4" />
              Lighting
            </button>
            <button
              onClick={handleColorCorrect}
              disabled={isDisabled}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              title="Apply color correction"
            >
              <AdjustmentsHorizontalIcon className="h-4 w-4" />
              Color
            </button>
            <button
              onClick={() => setShowEffectHelper(!showEffectHelper)}
              disabled={isDisabled}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              title="Apply an effect"
              aria-expanded={showEffectHelper}
            >
              <CameraIcon className="h-4 w-4" />
              Effect
            </button>
            <button
              onClick={handleRemoveBg}
              disabled={isDisabled}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              title="Remove background"
            >
              <BackspaceIcon className="h-4 w-4" />
              Remove BG
            </button>
            <button
              onClick={() => setShowBgHelper(!showBgHelper)}
              disabled={isDisabled}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              title="Change background helper"
              aria-expanded={showBgHelper}
            >
              <LandscapeIcon className="h-4 w-4" />
              Background
            </button>
        </div>
      </div>

      {showEffectHelper && (
        <div className="p-4 bg-slate-900 rounded-lg border border-slate-600 space-y-3">
          <label htmlFor="effect-prompt-input" className="block text-sm font-medium text-slate-400">
            Describe the effect:
          </label>
          <div className="flex gap-2">
            <input
              id="effect-prompt-input"
              type="text"
              value={effectPrompt}
              onChange={(e) => setEffectPrompt(e.target.value)}
              placeholder="e.g., cinematic, vintage, dreamy"
              className="flex-grow p-2 bg-slate-800 border border-slate-500 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition text-slate-300 placeholder-slate-500 text-sm"
              disabled={isDisabled}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyEffectPrompt()}
            />
            <button
              onClick={handleApplyEffectPrompt}
              disabled={isDisabled || !effectPrompt.trim()}
              className="px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      )}

      {showBgHelper && (
        <div className="p-4 bg-slate-900 rounded-lg border border-slate-600 space-y-3">
          <label htmlFor="bg-prompt-input" className="block text-sm font-medium text-slate-400">
            Describe the new background:
          </label>
          <div className="flex gap-2">
            <input
              id="bg-prompt-input"
              type="text"
              value={bgPrompt}
              onChange={(e) => setBgPrompt(e.target.value)}
              placeholder="e.g., a bustling Tokyo street"
              className="flex-grow p-2 bg-slate-800 border border-slate-500 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition text-slate-300 placeholder-slate-500 text-sm"
              disabled={isDisabled}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyBgPrompt()}
            />
            <button
              onClick={handleApplyBgPrompt}
              disabled={isDisabled || !bgPrompt.trim()}
              className="px-4 py-2 text-sm font-medium rounded-md bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      )}

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Or write a custom prompt... e.g., 'add a pirate hat on the cat'"
        className="w-full h-32 p-3 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition text-slate-300 placeholder-slate-500"
        disabled={isDisabled}
      />
      <button
        onClick={onGenerate}
        disabled={isDisabled || !prompt.trim()}
        className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors duration-300"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <MagicWandIcon className="-ml-1 mr-2 h-5 w-5" />
            Generate
          </>
        )}
      </button>
    </div>
  );
};
