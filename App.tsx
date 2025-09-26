import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUpload } from './components/ImageUpload';
import { EditControls } from './components/EditControls';
import { ImageViewer } from './components/ImageViewer';
import { PromptSuggestions } from './components/PromptSuggestions';
import { editImageWithNanoBanana, getPromptSuggestions } from './services/geminiService';
import { UploadedFile, EditHistoryItem } from './types';

const App: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [editHistory, setEditHistory] = useState<EditHistoryItem[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [promptSuggestions, setPromptSuggestions] = useState<string[]>([]);
  const [isSuggestionsLoading, setIsSuggestionsLoading] = useState<boolean>(false);

  const fetchSuggestions = useCallback(async (dataUrl: string, mimeType: string) => {
    setIsSuggestionsLoading(true);
    setPromptSuggestions([]);
    try {
      const base64Data = dataUrl.split(',')[1];
      if (base64Data) {
        const suggestions = await getPromptSuggestions(base64Data, mimeType);
        setPromptSuggestions(suggestions);
      }
    } catch (err) {
      console.error("Failed to fetch prompt suggestions:", err);
      // Silently fail, don't show an error to the user for suggestions
    } finally {
      setIsSuggestionsLoading(false);
    }
  }, []);

  const handleImageUpload = (file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        const newFile = {
          name: file.name,
          dataUrl: dataUrl,
          mimeType: file.type,
        };
        setUploadedFile(newFile);
        // Reset history and fetch new suggestions
        setEditHistory([{ image: dataUrl, prompt: 'Original' }]);
        setHistoryIndex(0);
        setPrompt('');
        setError(null);
        fetchSuggestions(dataUrl, file.type);
      };
      reader.onerror = () => {
        setError('Failed to read the file.');
      };
      reader.readAsDataURL(file);
    } else {
      setUploadedFile(null);
      setEditHistory([]);
      setHistoryIndex(-1);
      setPromptSuggestions([]);
    }
  };

  const handleGenerate = useCallback(async () => {
    const currentImage = historyIndex > -1 ? editHistory[historyIndex].image : uploadedFile?.dataUrl;
    if (!currentImage || !prompt) {
      setError('Please upload an image and enter a prompt.');
      return;
    }
    
    if(!uploadedFile) return;

    setIsLoading(true);
    setError(null);

    try {
      const base64Data = currentImage.split(',')[1];
      if (!base64Data) {
        throw new Error('Invalid image file format.');
      }

      const result = await editImageWithNanoBanana(
        base64Data,
        uploadedFile.mimeType,
        prompt
      );

      if (result) {
        const newEdit: EditHistoryItem = {
          image: `data:${uploadedFile.mimeType};base64,${result}`,
          prompt: prompt,
        };
        const newHistory = [...editHistory.slice(0, historyIndex + 1), newEdit];
        setEditHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
      } else {
        setError('The AI did not return an image. Please try a different prompt.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Generation failed: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedFile, prompt, editHistory, historyIndex]);

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setPrompt(editHistory[newIndex].prompt);
    }
  };

  const handleRedo = () => {
    if (historyIndex < editHistory.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setPrompt(editHistory[newIndex].prompt);
    }
  };
  
  const handleSelectSuggestion = (suggestion: string) => {
    setPrompt(suggestion);
  };

  const currentEditedImage = historyIndex > 0 ? editHistory[historyIndex].image : null;
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < editHistory.length - 1;

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <ImageUpload onImageUpload={handleImageUpload} uploadedFile={uploadedFile} />
            <EditControls
              prompt={prompt}
              setPrompt={setPrompt}
              onGenerate={handleGenerate}
              isDisabled={!uploadedFile || isLoading}
              isLoading={isLoading}
              onUndo={handleUndo}
              onRedo={handleRedo}
              canUndo={canUndo}
              canRedo={canRedo}
            />
            {uploadedFile && (
              <PromptSuggestions
                suggestions={promptSuggestions}
                isLoading={isSuggestionsLoading}
                onSelectSuggestion={handleSelectSuggestion}
              />
            )}
            {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-xl">
                    <h3 className="font-bold">Error</h3>
                    <p className="text-sm">{error}</p>
                </div>
            )}
          </div>
          <div className="lg:col-span-8 xl:col-span-9">
            <ImageViewer
              originalImage={uploadedFile?.dataUrl || null}
              editedImage={currentEditedImage}
              isLoading={isLoading}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
