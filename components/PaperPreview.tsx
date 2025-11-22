import React from 'react';
import { QuestionPaper, Question } from '../types';

interface PaperPreviewProps {
  paper: QuestionPaper | null;
}

// Helper component for editable text areas
const EditableText = ({ 
  text, 
  className = "", 
  as: Tag = 'span' 
}: { 
  text: string | number, 
  className?: string, 
  as?: any 
}) => {
  return (
    <Tag 
      contentEditable 
      suppressContentEditableWarning 
      className={`outline-none focus:bg-yellow-50 focus:ring-1 focus:ring-yellow-300 hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded px-0.5 transition-all cursor-text empty:min-w-[20px] empty:inline-block ${className}`}
    >
      {text}
    </Tag>
  );
};

const PaperPreview: React.FC<PaperPreviewProps> = ({ paper }) => {
  const handleExport = () => {
    if (!paper) return;
    
    const paperContent = document.getElementById('paper-content');
    if (!paperContent) return;

    // Basic styles for the exported Word document
    const styles = `
      <style>
        body { font-family: 'Times New Roman', serif; padding: 20px; }
        h1 { text-align: center; font-size: 24px; text-transform: uppercase; }
        .header-info { display: flex; justify-content: space-between; margin-bottom: 20px; border-bottom: 1px solid #000; padding-bottom: 10px; font-weight: bold; }
        .section-title { font-weight: bold; font-size: 18px; margin-top: 20px; background-color: #f0f0f0; padding: 5px; }
        .question { margin-bottom: 15px; page-break-inside: avoid; }
        .options { margin-left: 20px; }
      </style>
    `;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${paper.title}</title>
        ${styles}
      </head>
      <body>
        ${paperContent.innerHTML}
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${paper.subject}_Exam_Paper.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!paper) {
    return (
      <div className="h-full min-h-[600px] flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
        <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        <p className="text-lg font-medium">Your generated paper will appear here</p>
        <p className="text-sm mt-2">Fill out the form and click Generate</p>
      </div>
    );
  }

  const renderQuestion = (q: Question, index: number) => {
    return (
      <div key={q.id} className="mb-6 break-inside-avoid question">
        <div className="flex items-start gap-2">
          <span className="font-bold min-w-[24px] text-gray-800">{index + 1}.</span>
          <div className="flex-1">
            <div className="flex justify-between items-start">
                <div className="flex-1 mr-4">
                    <EditableText as="p" text={q.text} className="text-gray-900 leading-relaxed" />
                </div>
                <span className="text-sm font-medium text-gray-500 whitespace-nowrap flex items-center">
                    [<EditableText text={q.marks} /> marks]
                </span>
            </div>
            
            {/* MC Options */}
            {q.options && q.options.length > 0 && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 ml-2 options">
                {q.options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-4 h-4 border border-gray-400 rounded-full flex-shrink-0"></div>
                    <EditableText text={opt} className="text-gray-800 text-sm" />
                  </div>
                ))}
              </div>
            )}

            {/* Space for answers based on type */}
            {!q.options && (
                <div className="mt-4 border-b border-gray-300 border-dashed w-full h-6 opacity-50"></div>
            )}
            {!q.options && q.marks > 2 && (
                <>
                 <div className="mt-4 border-b border-gray-300 border-dashed w-full h-6 opacity-50"></div>
                 <div className="mt-4 border-b border-gray-300 border-dashed w-full h-6 opacity-50"></div>
                </>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    // Fixed Print Clipping: Changed overflow-hidden to overflow-visible, removed rounding/shadow on print
    <div className="bg-white shadow-lg rounded-xl overflow-visible print:shadow-none print:rounded-none print:w-full">
        {/* Controls Toolbar */}
      <div className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center no-print rounded-t-xl">
        <div className="flex items-center gap-4">
            <span className="text-sm font-medium opacity-90">Preview Mode</span>
            <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 border border-gray-600 hidden sm:inline-block">
                Click text to edit
            </span>
        </div>
        <div className="flex items-center gap-3">
            <button 
                onClick={handleExport}
                className="flex items-center gap-2 bg-gray-700 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-600 transition border border-gray-600"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                Export Word
            </button>
            <button 
                onClick={() => window.print()}
                className="flex items-center gap-2 bg-white text-gray-900 px-4 py-1.5 rounded-md text-sm font-bold hover:bg-gray-100 transition"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                Print
            </button>
        </div>
      </div>

      {/* Actual Paper Content - ID added for Export */}
      <div id="paper-content" className="p-8 sm:p-12 paper-container font-serif max-w-[21cm] mx-auto bg-white min-h-[29.7cm] relative">
        
        {/* Paper Header */}
        <div className="border-b-2 border-gray-900 pb-6 mb-8 text-center">
            <EditableText as="h1" text={paper.title} className="text-3xl font-bold text-gray-900 uppercase tracking-wide mb-2 block text-center" />
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-gray-700 font-medium mt-4 header-info">
                <span>Subject: <EditableText text={paper.subject} /></span>
                <span>Grade: <EditableText text={paper.grade} /></span>
            </div>
            <div className="flex justify-between mt-6 text-sm font-bold text-gray-900 border-t border-gray-300 pt-4 header-info">
                <span>Time: <EditableText text={paper.timeAllowedMinutes} /> Mins</span>
                <span>Total Marks: <EditableText text={paper.totalMarks} /></span>
            </div>
        </div>

        {/* General Instructions */}
        {paper.instructions && paper.instructions.length > 0 && (
            <div className="mb-8 bg-gray-50 p-4 rounded-lg border border-gray-200 print:border-none print:p-0 print:bg-transparent">
                <h3 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wider">Instructions:</h3>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                    {paper.instructions.map((inst, i) => (
                        <li key={i}>
                            <EditableText text={inst} />
                        </li>
                    ))}
                </ul>
            </div>
        )}

        {/* Sections */}
        <div className="space-y-8">
            {paper.sections.map((section, sIdx) => (
                <div key={sIdx} className="break-inside-avoid">
                    <div className="bg-gray-100 py-2 px-4 mb-6 rounded print:bg-transparent print:border-b print:border-gray-400 print:rounded-none print:px-0 section-title">
                        <EditableText as="h2" text={section.title} className="font-bold text-lg text-gray-900 block" />
                        {section.instructions && (
                            <EditableText as="p" text={section.instructions} className="text-sm text-gray-600 italic mt-1 block" />
                        )}
                    </div>
                    
                    <div className="space-y-4">
                        {section.questions.map((q, qIdx) => renderQuestion(q, qIdx))}
                    </div>
                </div>
            ))}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-xs text-gray-400 print:block hidden">
             Generated by ExamSmith • End of Paper
        </div>

        {/* Answer Key Page (Print Only / Optional) */}
        <div className="mt-12 pt-8 border-t-2 border-gray-900 print:break-before-page hidden print:block">
            <h2 className="text-2xl font-bold mb-6 text-center uppercase">Teacher's Answer Key</h2>
            <div className="grid grid-cols-1 gap-4">
                 {paper.sections.flatMap(s => s.questions).map((q, i) => (
                     <div key={q.id} className="flex gap-4 border-b border-gray-100 pb-2">
                         <span className="font-bold w-8">{i + 1}.</span>
                         <div className="flex-1">
                             <span className="font-medium text-gray-900"><EditableText text={q.answerKey || "No answer provided"} /></span>
                             <p className="text-xs text-gray-500 truncate max-w-md">{q.text.substring(0, 60)}...</p>
                         </div>
                         <span className="text-sm font-mono text-gray-600">(<EditableText text={q.marks} />m)</span>
                     </div>
                 ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default PaperPreview;