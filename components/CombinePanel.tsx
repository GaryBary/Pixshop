/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useCallback, useEffect } from 'react';
import { UploadIcon } from './icons';

interface CombinePanelProps {
  onCombine: (images: File[], prompt: string) => Promise<void>;
}

const CombinePanel: React.FC<CombinePanelProps> = ({ onCombine }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  useEffect(() => {
    const urls = files.map(file => URL.createObjectURL(file));
    setImagePreviews(urls);

    return () => {
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [files]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };
  
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
    if (e.dataTransfer.files) {
        setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
    }
  }, []);

  const handleCombine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || files.length < 2 || isLoading) return;
    setIsLoading(true);
    await onCombine(files, prompt);
    // Let parent component handle final loading state
    setIsLoading(false);
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  }

  return (
    <div className="w-full bg-gray-900/30 p-4 sm:p-8 rounded-b-lg animate-fade-in flex flex-col items-center gap-6 border border-t-0 border-gray-700">
      <h2 className="text-3xl font-bold text-gray-100">Combine Images with AI</h2>
      <p className="text-lg text-gray-400 max-w-2xl text-center">Upload two or more images, then describe how you want to merge them into something new.</p>
      
      <div 
        className={`w-full max-w-3xl p-4 transition-all duration-300 rounded-lg border-2 ${isDraggingOver ? 'bg-blue-500/10 border-dashed border-blue-400' : 'border-gray-700'}`}
        onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
        onDragLeave={() => setIsDraggingOver(false)}
        onDrop={handleDrop}
      >
        {files.length === 0 ? (
          <div className="flex flex-col items-center gap-4 text-center p-6">
            <label htmlFor="combine-upload" className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-blue-600 rounded-lg cursor-pointer group hover:bg-blue-500 transition-colors">
              <UploadIcon className="w-6 h-6 mr-3" />
              Select Images
            </label>
            <input id="combine-upload" type="file" className="hidden" accept="image/*" multiple onChange={handleFileChange} />
            <p className="text-sm text-gray-500">or drag and drop files here</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {imagePreviews.map((src, index) => (
                <div key={src} className="relative group aspect-square">
                    {/* FIX: The `onUnload` attribute is not valid for `<img>` elements and caused a type error. Replaced with a `useEffect` hook to correctly manage the lifecycle of object URLs, preventing memory leaks. */}
                    <img src={src} alt={`upload-${index}`} className="w-full h-full object-cover rounded-md" />
                    <button onClick={() => removeFile(index)} className="absolute top-0 right-0 m-1 bg-black/60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100">&times;</button>
                </div>
            ))}
            <label htmlFor="combine-upload-more" className="flex items-center justify-center w-full h-full bg-gray-800/50 border-2 border-dashed border-gray-600 rounded-md cursor-pointer hover:bg-gray-700/50 transition-colors aspect-square">
                <span className="text-3xl text-gray-500">+</span>
            </label>
            <input id="combine-upload-more" type="file" className="hidden" accept="image/*" multiple onChange={handleFileChange} />
          </div>
        )}
      </div>
      
      {files.length > 1 && (
        <form onSubmit={handleCombine} className="w-full max-w-3xl flex flex-col items-center gap-4 animate-fade-in mt-4">
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Combine the person from image 1 with the background from image 2'"
                className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg p-4 text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition h-24 resize-none"
                disabled={isLoading}
            />
            <button
            type="submit"
            className="w-full max-w-sm bg-gradient-to-br from-purple-600 to-indigo-500 text-white font-bold py-4 px-8 text-lg rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner disabled:from-purple-800 disabled:to-indigo-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
            disabled={isLoading || !prompt.trim() || files.length < 2}
            >
            {isLoading ? 'Combining...' : 'Combine Images'}
            </button>
        </form>
      )}

    </div>
  );
};

export default CombinePanel;