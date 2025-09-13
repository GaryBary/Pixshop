/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';

type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';

interface GeneratePanelProps {
  onGenerate: (prompt: string, aspect: AspectRatio) => Promise<void>;
}

const GeneratePanel: React.FC<GeneratePanelProps> = ({ onGenerate }) => {
  const [prompt, setPrompt] = useState('');
  const [aspect, setAspect] = useState<AspectRatio>('1:1');
  const [isLoading, setIsLoading] = useState(false);

  const aspects: { name: string, value: AspectRatio }[] = [
    { name: 'Square', value: '1:1' },
    { name: 'Landscape', value: '16:9' },
    { name: 'Portrait', value: '9:16' },
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    await onGenerate(prompt, aspect);
    // Let parent component handle final loading state
    setIsLoading(false);
  };

  return (
    <div className="w-full bg-gray-900/30 p-4 sm:p-8 rounded-b-lg animate-fade-in flex flex-col items-center gap-6 border border-t-0 border-gray-700">
      <h2 className="text-3xl font-bold text-gray-100">Create Anything You Can Imagine</h2>
      <p className="text-lg text-gray-400 max-w-2xl text-center">Describe the image you want to create. Be as specific or as creative as you like.</p>
      
      <form onSubmit={handleGenerate} className="w-full max-w-3xl flex flex-col items-center gap-4">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A cinematic shot of a raccoon astronaut floating in space, surrounded by swirling nebulae"
          className="w-full bg-gray-800 border border-gray-700 text-gray-200 rounded-lg p-4 text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition h-32 resize-none"
          disabled={isLoading}
        />
        
        <div className="flex items-center gap-3">
            <span className="text-md font-medium text-gray-400">Aspect Ratio:</span>
            {aspects.map(({ name, value }) => (
                <button
                    key={value}
                    type="button"
                    onClick={() => setAspect(value)}
                    disabled={isLoading}
                    className={`px-4 py-2 rounded-md text-base font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 ${
                    aspect === value
                        ? 'bg-gradient-to-br from-blue-600 to-blue-500 text-white shadow-md shadow-blue-500/20' 
                        : 'bg-white/10 hover:bg-white/20 text-gray-200'
                    }`}
                >
                    {name}
                </button>
            ))}
        </div>

        <button
          type="submit"
          className="mt-2 w-full max-w-sm bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold py-4 px-8 text-lg rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-cyan-500/20 hover:shadow-xl hover:shadow-cyan-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner disabled:from-blue-800 disabled:to-cyan-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
          disabled={isLoading || !prompt.trim()}
        >
          {isLoading ? 'Generating...' : 'Generate'}
        </button>
      </form>
    </div>
  );
};

export default GeneratePanel;
