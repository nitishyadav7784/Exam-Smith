import React, { useState } from 'react';
import { GenerationConfig, Difficulty, QuestionType, Language } from '../types';

interface InputFormProps {
  onGenerate: (config: GenerationConfig) => void;
  isGenerating: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onGenerate, isGenerating }) => {
  const [subject, setSubject] = useState('Science');
  const [topic, setTopic] = useState('Photosynthesis');
  const [grade, setGrade] = useState('8');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Medium);
  const [questionCount, setQuestionCount] = useState(10);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);
  const [language, setLanguage] = useState<Language>(Language.English);
  
  // Default all checked
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([
    QuestionType.MCQ,
    QuestionType.ShortAnswer,
    QuestionType.TrueFalse
  ]);

  const handleTypeToggle = (type: QuestionType) => {
    setSelectedTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      subject,
      topic,
      grade,
      difficulty,
      questionCount,
      selectedTypes,
      includeAnswerKey,
      language
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit sticky top-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
        Configuration
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Subject & Topic */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="e.g. Physics"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              placeholder="e.g. Newton's Laws"
              required
            />
          </div>
        </div>

        {/* Grade, Difficulty & Language */}
        <div className="grid grid-cols-1 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {Object.values(Language).map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Grade Level</label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {[...Array(12)].map((_, i) => (
                <option key={i + 1} value={String(i + 1)}>Grade {i + 1}</option>
              ))}
              <option value="College">College</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {Object.values(Difficulty).map((diff) => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Question Count */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Questions: <span className="font-bold text-indigo-600">{questionCount}</span>
            </label>
            <input
              type="range"
              min="5"
              max="100"
              step="1"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>5</span>
              <span>50</span>
              <span>100</span>
            </div>
        </div>

        {/* Question Types */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Include Question Types</label>
          <div className="space-y-2">
            {Object.values(QuestionType).map((type) => (
              <label key={type} className="flex items-center space-x-3 p-2 rounded hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-200 transition">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => handleTypeToggle(type)}
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-sm text-gray-700">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Options */}
         <div className="flex items-center space-x-3 py-2">
             <input
              id="answerKey"
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
             />
             <label htmlFor="answerKey" className="text-sm text-gray-700 cursor-pointer select-none">
                Include Teacher's Answer Key
             </label>
         </div>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isGenerating || selectedTypes.length === 0}
          className={`w-full py-3 px-4 rounded-lg text-white font-medium shadow-md transition-all transform hover:-translate-y-0.5
            ${isGenerating || selectedTypes.length === 0
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
            }`}
        >
          {isGenerating ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </div>
          ) : (
            'Generate Question Paper'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;