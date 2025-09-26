import React, { useRef } from 'react';
import { UploadIcon, ArrowPathIcon } from './IconComponents';
import { UploadedFile } from '../types';

interface ImageUploadProps {
  onImageUpload: (file: File | null) => void;
  uploadedFile: UploadedFile | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload, uploadedFile }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    onImageUpload(file || null);
    // Reset the input value to allow re-uploading the same file
    if (event.target) {
        event.target.value = '';
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
      <h2 className="text-lg font-semibold text-slate-200 mb-4">
        {uploadedFile ? '1. Current Image' : '1. Upload Image'}
      </h2>
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
        id="image-upload-input"
      />
      {uploadedFile ? (
        <div className="relative group rounded-lg overflow-hidden cursor-pointer" onClick={handleClick}>
          <img src={uploadedFile.dataUrl} alt="Uploaded preview" className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowPathIcon className="w-8 h-8 text-white mb-2" />
            <span className="text-white font-semibold">Change Image</span>
          </div>
        </div>
      ) : (
        <label
          htmlFor="image-upload-input"
          className="cursor-pointer group flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-600 hover:border-indigo-500 rounded-lg transition-colors duration-300 bg-slate-900 hover:bg-slate-800"
        >
          <UploadIcon className="w-10 h-10 text-slate-500 group-hover:text-indigo-400 mb-3 transition-colors duration-300" />
          <span className="text-indigo-400 font-semibold">Choose a file</span>
          <span className="text-slate-400 text-sm">or drag and drop</span>
          <span className="mt-2 text-xs text-slate-500">PNG, JPG, WEBP</span>
        </label>
      )}
    </div>
  );
};
