import React from 'react';
import { Loader } from './Loader';
import { DownloadIcon } from './IconComponents';

interface ImageViewerProps {
  originalImage: string | null;
  editedImage: string | null;
  isLoading: boolean;
}

interface ImagePanelProps {
    title: string; 
    imageUrl: string | null; 
    children?: React.ReactNode;
    onDownload?: () => void;
}

const ImagePanel: React.FC<ImagePanelProps> = ({ title, imageUrl, children, onDownload }) => (
    <div className="relative flex-1 flex flex-col bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
        <div className="absolute top-0 left-0 right-0 p-3 z-10 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
            <h3 className="px-3 py-1 text-xs font-semibold tracking-wide uppercase text-white bg-black/30 rounded-full backdrop-blur-sm">{title}</h3>
            {onDownload && (
                <button
                    onClick={onDownload}
                    className="p-2 text-slate-300 hover:text-white bg-black/30 hover:bg-black/50 rounded-full transition-colors backdrop-blur-sm"
                    aria-label="Download image"
                    title="Download image"
                >
                    <DownloadIcon className="h-5 w-5" />
                </button>
            )}
        </div>
        <div className="flex-grow p-4 flex items-center justify-center min-h-[200px] sm:min-h-[300px] lg:min-h-[400px]">
            {imageUrl ? (
                <img src={imageUrl} alt={title} className="max-w-full max-h-full object-contain rounded-md" />
            ) : (
                children
            )}
        </div>
    </div>
);


export const ImageViewer: React.FC<ImageViewerProps> = ({ originalImage, editedImage, isLoading }) => {
  const handleDownload = () => {
    if (!editedImage) return;

    const link = document.createElement('a');
    link.href = editedImage;
    
    const mimeType = editedImage.substring(editedImage.indexOf(':') + 1, editedImage.indexOf(';'));
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `edited-image-${Date.now()}.${extension}`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="flex flex-col sm:flex-row gap-6">
      <ImagePanel title="Original" imageUrl={originalImage}>
        <span className="text-slate-500">Upload an image to start</span>
      </ImagePanel>
      <ImagePanel 
        title="Edited" 
        imageUrl={isLoading ? null : editedImage}
        onDownload={!isLoading && editedImage ? handleDownload : undefined}
      >
        {isLoading && <Loader />}
        {!isLoading && !editedImage && (
          <span className="text-slate-500">Your edited image will appear here</span>
        )}
      </ImagePanel>
    </div>
  );
};
