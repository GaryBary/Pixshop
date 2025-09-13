/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { UploadIcon, MagicWandIcon, LayersIcon } from './icons';
import GeneratePanel from './GeneratePanel';
import CombinePanel from './CombinePanel';

interface StartScreenProps {
  onFileSelect: (files: FileList | null) => void;
  onGenerate: (prompt: string, aspect: '1:1' | '16:9' | '9:16' | '4:3' | '3:4') => Promise<void>;
  onCombine: (images: File[], prompt: string) => Promise<void>;
}

type Mode = 'edit' | 'generate' | 'combine';

const EditPanel: React.FC<{ onFileSelect: (files: FileList | null) => void; }> = ({ onFileSelect }) => {
    const [isDraggingOver, setIsDraggingOver] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onFileSelect(e.target.files);
    };

    return (
        <div 
            className="w-full bg-gray-900/30 p-8 rounded-b-lg animate-fade-in flex flex-col items-center gap-6 border border-t-0 border-gray-700"
            onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
            onDragLeave={() => setIsDraggingOver(false)}
            onDrop={(e) => {
                e.preventDefault();
                setIsDraggingOver(false);
                onFileSelect(e.dataTransfer.files);
            }}
        >
            <div className={`w-full max-w-2xl text-center p-8 transition-all duration-300 rounded-2xl border-2 ${isDraggingOver ? 'bg-blue-500/10 border-dashed border-blue-400' : 'border-transparent'}`}>
                <h2 className="text-3xl font-bold text-gray-100">Start by Editing a Photo</h2>
                <p className="mt-2 text-lg text-gray-400">Upload an image to retouch, crop, or apply filters and adjustments.</p>
                <div className="mt-8 flex flex-col items-center gap-4">
                    <label htmlFor="image-upload-start" className="relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-blue-600 rounded-full cursor-pointer group hover:bg-blue-500 transition-colors">
                        <UploadIcon className="w-6 h-6 mr-3 transition-transform duration-500 ease-in-out group-hover:rotate-[360deg] group-hover:scale-110" />
                        Upload an Image
                    </label>
                    <input id="image-upload-start" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                    <p className="text-sm text-gray-500">or drag and drop a file</p>
                </div>
            </div>
        </div>
    );
};

const StartScreen: React.FC<StartScreenProps> = ({ onFileSelect, onGenerate, onCombine }) => {
  const [mode, setMode] = useState<Mode>('generate');

  const modes = [
      { id: 'generate', name: 'Generate Image', icon: MagicWandIcon },
      { id: 'edit', name: 'Edit Photo', icon: UploadIcon },
      { id: 'combine', name: 'Combine Images', icon: LayersIcon },
  ] as const;

  const renderPanel = () => {
    switch (mode) {
        case 'generate':
            return <GeneratePanel onGenerate={onGenerate} />;
        case 'combine':
            return <CombinePanel onCombine={onCombine} />;
        case 'edit':
        default:
            return <EditPanel onFileSelect={onFileSelect} />;
    }
  }

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-6 animate-fade-in">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-100 sm:text-6xl md:text-7xl">
          AI-Powered Photo Creation, <span className="text-blue-400">Simplified</span>.
        </h1>
        <p className="max-w-3xl text-lg text-gray-400 md:text-xl text-center">
          Generate images from scratch, combine photos into new creations, or retouch your pictures with simple text prompts.
        </p>

        <div className="mt-6 w-full max-w-3xl">
            <div className="bg-gray-800/80 border border-gray-700/80 rounded-t-lg p-2 flex items-center justify-center gap-2 backdrop-blur-sm">
                {modes.map(m => (
                    <button
                        key={m.id}
                        onClick={() => setMode(m.id)}
                        className={`w-full flex items-center justify-center gap-2 capitalize font-semibold py-3 px-5 rounded-md transition-all duration-200 text-base ${
                            mode === m.id
                            ? 'bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/40' 
                            : 'text-gray-300 hover:text-white hover:bg-white/10'
                        }`}
                    >
                        <m.icon className="w-5 h-5" />
                        {m.name}
                    </button>
                ))}
            </div>
            {renderPanel()}
        </div>
    </div>
  );
};

export default StartScreen;
