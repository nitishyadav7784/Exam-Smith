import React, { useState } from 'react';
import InputForm from './components/InputForm';
import PaperPreview from './components/PaperPreview';
import { generateExamPaper } from './services/geminiService';
import { GenerationConfig, QuestionPaper } from './types';

const App: React.FC = () => {
  const [paper, setPaper] = useState<QuestionPaper | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (config: GenerationConfig) => {
    setIsGenerating(true);
    setError(null);
    try {
      const generatedPaper = await generateExamPaper(config);
      setPaper(generatedPaper);
    } catch (err) {
      setError("Failed to generate the paper. Please check your API key and try again. " + (err instanceof Error ? err.message : ""));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold font-serif text-xl">E</div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Exam<span className="text-indigo-600">Smith</span></h1>
            </div>
            <a href="https://github.com/google-gemini" target="_blank" rel="noreferrer" className="text-sm text-gray-500 hover:text-indigo-600 transition">
                Powered by Gemini 2.5
            </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r shadow-sm flex justify-between items-center no-print">
            <div>
                <p className="font-bold">Error</p>
                <p className="text-sm">{error}</p>
            </div>
            <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700">
                <span className="text-2xl">&times;</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar: Configuration */}
          <div className="lg:col-span-4 xl:col-span-3 no-print">
            <InputForm onGenerate={handleGenerate} isGenerating={isGenerating} />
            
            <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm text-blue-800">
                <h4 className="font-bold mb-1 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Pro Tip
                </h4>
                <p>Use specific topics like "The French Revolution" instead of just "History" for better quality questions.</p>
            </div>
          </div>

          {/* Right Area: Paper Preview */}
          <div className="lg:col-span-8 xl:col-span-9">
            <PaperPreview paper={paper} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;