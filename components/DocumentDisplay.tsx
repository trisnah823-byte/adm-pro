
import React, { useState, useRef } from 'react';
import { GeneratedOutput, DOC_KEYS } from '../types';
import { marked } from 'marked';

interface DocumentDisplayProps {
  data: GeneratedOutput;
}

const DocumentDisplay: React.FC<DocumentDisplayProps> = ({ data }) => {
  const [activeKey, setActiveKey] = useState<string>(DOC_KEYS[0]);
  const [copyStatus, setCopyStatus] = useState<string>('Salin ke Word');
  const paperRef = useRef<HTMLDivElement>(null);

  const renderContent = (content: string) => {
    const html = marked(content);
    return { __html: html };
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = async () => {
    if (!paperRef.current) return;

    try {
      // Get the HTML content
      const htmlContent = paperRef.current.innerHTML;
      
      // Create a blob with text/html type for better Word compatibility
      const blob = new Blob([`
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              table { border-collapse: collapse; width: 100%; }
              th, td { border: 1px solid black; padding: 8px; text-align: left; }
              th { background-color: #f2f2f2; }
              body { font-family: 'Times New Roman', serif; }
            </style>
          </head>
          <body>
            ${htmlContent}
          </body>
        </html>
      `], { type: 'text/html' });

      const data = [new ClipboardItem({ 'text/html': blob })];
      await navigator.clipboard.write(data);
      
      setCopyStatus('Berhasil Disalin!');
      setTimeout(() => setCopyStatus('Salin ke Word'), 2000);
    } catch (err) {
      console.error('Gagal menyalin:', err);
      // Fallback to simple text copy if ClipboardItem fails
      const text = paperRef.current.innerText;
      await navigator.clipboard.writeText(text);
      setCopyStatus('Teks Disalin (Tanpa Format)');
      setTimeout(() => setCopyStatus('Salin ke Word'), 2000);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto mt-8 px-4">
      {/* Sidebar Navigation */}
      <div className="lg:w-1/4 bg-white rounded-xl shadow-sm border border-gray-200 h-[calc(100vh-100px)] overflow-y-auto sticky top-4 no-print">
        <div className="p-4 border-b bg-gray-50">
          <h3 className="font-bold text-gray-700">Daftar Dokumen</h3>
        </div>
        <nav className="p-2 space-y-1">
          {DOC_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setActiveKey(key)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                activeKey === key
                  ? 'bg-blue-600 text-white font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {key}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 no-print">
          <h2 className="text-xl font-bold text-gray-800">Pratinjau: {activeKey}</h2>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleCopy}
              className="bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded-lg flex items-center space-x-2 transition-all shadow-sm font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              <span>{copyStatus}</span>
            </button>

            <button
              onClick={handlePrint}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all shadow-sm font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <span>Simpan PDF / Cetak</span>
            </button>
          </div>
        </div>

        {/* Paper Container */}
        <div className="bg-white p-12 shadow-2xl border min-h-[11in] rounded-sm prose prose-blue max-w-none">
          <div ref={paperRef}>
            <h1 className="text-center text-3xl font-serif font-bold uppercase mb-8 border-b-4 border-double pb-4">
              {data[activeKey]?.title || activeKey}
            </h1>
            <div 
              className="prose-table:w-full prose-table:border prose-td:border prose-th:border prose-td:p-2 prose-th:p-2 prose-th:bg-gray-50"
              dangerouslySetInnerHTML={renderContent(data[activeKey]?.content || 'Generating content...')} 
            />
          </div>
        </div>

        {/* Print only all content */}
        <div className="hidden print:block print-only">
          {DOC_KEYS.map((key) => (
            <div key={key} className="page-break p-12 bg-white">
              <h1 className="text-center text-3xl font-serif font-bold uppercase mb-8 border-b-4 border-double pb-4">
                {data[key]?.title || key}
              </h1>
              <div 
                className="prose-table:w-full prose-table:border prose-td:border prose-th:border prose-td:p-2 prose-th:p-2 prose-th:bg-gray-50"
                dangerouslySetInnerHTML={renderContent(data[key]?.content || '')} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DocumentDisplay;
