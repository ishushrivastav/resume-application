import React, { useState, useRef } from 'react';
import { INITIAL_RESUME_STATE, ResumeData, TemplateType } from './types';
import ResumeEditor from './components/ResumeEditor';
import { ResumePreview } from './components/ResumePreview';
import { FileText, Download, Layout, Wand2, Import, Loader2, Printer, FileType } from 'lucide-react';
import { parseResumeText } from './services/geminiService';
import { generateResumeDocx } from './services/docxService';
import saveAs from 'file-saver';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_STATE);
  const [activeTemplate, setActiveTemplate] = useState<TemplateType>('modern');
  const [importText, setImportText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [isGeneratingDoc, setIsGeneratingDoc] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  
  const contentRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    const element = contentRef.current;
    if (!element) return;
    
    setIsGeneratingPdf(true);

    // Strictly sanitize filename to prevent OS warnings
    const cleanName = resumeData.fullName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const filename = `${cleanName}_resume.pdf`;

    const opt = {
      margin: 0,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // @ts-ignore
      if (window.html2pdf) {
        // Generate as Blob instead of direct save to avoid "harmful file" warnings
        // @ts-ignore
        const blob = await window.html2pdf().set(opt).from(element).output('blob');
        saveAs(blob, filename);
      } else {
        // Fallback
        alert("PDF generator not loaded. Please refresh the page.");
      }
    } catch (err) {
      console.error("PDF generation failed", err);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleExportDocx = async () => {
    setIsGeneratingDoc(true);
    try {
      const blob = await generateResumeDocx(resumeData);
      saveAs(blob, `${resumeData.fullName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_resume.docx`);
    } catch (error) {
      console.error("Error generating DOCX:", error);
      alert("Failed to generate DOCX file.");
    } finally {
      setIsGeneratingDoc(false);
    }
  };

  const handleImport = async () => {
    if (!importText.trim()) return;
    setIsParsing(true);
    try {
      const parsedData = await parseResumeText(importText);
      setResumeData(prev => ({
        ...prev,
        ...parsedData,
        experience: parsedData.experience || [],
        education: parsedData.education || [],
        skills: parsedData.skills || []
      } as ResumeData));
      setShowImportModal(false);
      setImportText('');
    } catch (error) {
      alert('Failed to parse resume content. Please try again.');
    } finally {
      setIsParsing(false);
    }
  };

  const templates: { id: TemplateType; label: string }[] = [
    { id: 'classic', label: 'Classic' },
    { id: 'modern', label: 'Modern' },
    { id: 'minimalist', label: 'Minimal' },
    { id: 'professional', label: 'Professional' },
    { id: 'creative', label: 'Creative' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-100 overflow-hidden font-sans text-gray-900 print:h-auto print:overflow-visible">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 flex-shrink-0 z-10 print:hidden">
        <div className="flex items-center gap-2 text-blue-600">
          <FileText size={24} />
          <span className="font-bold text-lg tracking-tight text-gray-900 hidden sm:inline">ProResume<span className="text-blue-600">AI</span></span>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowImportModal(true)}
            className="hidden lg:flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Import size={18} />
            Import Text
          </button>

          <div className="h-6 w-px bg-gray-300 mx-1 hidden lg:block"></div>

          <div className="flex bg-gray-100 rounded-lg p-1 overflow-x-auto max-w-[200px] sm:max-w-none">
             {templates.map(t => (
               <button 
                key={t.id}
                onClick={() => setActiveTemplate(t.id)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all whitespace-nowrap ${activeTemplate === t.id ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 {t.label}
               </button>
             ))}
          </div>

          <div className="flex gap-2 ml-2">
            <button 
              onClick={handleExportDocx}
              disabled={isGeneratingDoc}
              className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 shadow-sm transition-colors disabled:opacity-50"
              title="Export as Microsoft Word"
            >
              {isGeneratingDoc ? <Loader2 className="animate-spin" size={18} /> : <FileType size={18} />}
              <span className="hidden sm:inline">DOCX</span>
            </button>
            <button 
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Download PDF"
            >
              {isGeneratingPdf ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
              <span className="hidden sm:inline">PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden print:block print:h-auto print:overflow-visible">
        {/* Editor Panel (Left) */}
        <div className="w-full md:w-[450px] lg:w-[500px] bg-white flex-shrink-0 shadow-xl z-10 flex flex-col h-full overflow-hidden border-r border-gray-200 transition-all print:hidden">
          <ResumeEditor data={resumeData} onChange={setResumeData} />
        </div>

        {/* Preview Panel (Right) */}
        <div className="flex-1 bg-gray-100 overflow-auto p-8 flex justify-center items-start print:p-0 print:m-0 print:bg-white print:overflow-visible print:block">
          {/* A4 Scale Wrapper */}
          <div className="origin-top transition-transform duration-200 scale-[0.5] sm:scale-[0.6] md:scale-[0.7] lg:scale-[0.85] xl:scale-100 print:transform-none print:w-full">
            {/* Content Container (Target for PDF Generation) */}
            <div 
              ref={contentRef} 
              className="bg-white shadow-2xl w-[210mm] min-h-[297mm] print:shadow-none"
              style={{ marginBottom: '50px' }}
            >
               <ResumePreview data={resumeData} template={activeTemplate} />
            </div>
          </div>
        </div>
      </main>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm print:hidden">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Wand2 className="text-blue-600" size={20} />
                Import from Existing Resume
              </h3>
              <button onClick={() => setShowImportModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 flex-1 overflow-auto">
              <p className="text-sm text-gray-600 mb-4">
                Paste the full text content of your resume below. Our AI will analyze and extract your details into the professional format.
              </p>
              <textarea
                className="w-full h-64 p-4 border rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none text-sm font-mono"
                placeholder="Paste resume text here..."
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
              ></textarea>
            </div>
            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button 
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg text-sm font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleImport}
                disabled={isParsing || !importText.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isParsing ? <Loader2 className="animate-spin" size={16} /> : <Wand2 size={16} />}
                {isParsing ? 'Analyzing...' : 'Auto-Fill Resume'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;