
import React, { useState } from 'react';
import InputForm from './components/InputForm';
import DocumentDisplay from './components/DocumentDisplay';
import { generateTeachingAdmin } from './services/geminiService';
import { AdminInputs, GeneratedOutput } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<GeneratedOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (inputs: AdminInputs) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateTeachingAdmin(inputs);
      setOutput(result);
      // Scroll to result
      window.scrollTo({ top: 600, behavior: 'smooth' });
    } catch (err: any) {
      console.error(err);
      setError("Terjadi kesalahan saat membuat dokumen. Silakan coba lagi atau cek koneksi API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-12 mb-8 no-print">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">SMK Admin Pro</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto font-light">
            Generator Administrasi Pembelajaran Kurikulum Merdeka Terintegrasi. 
            Cepat, Akurat, dan Sesuai Standar Industri.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4">
        {!output && (
          <div className="no-print">
            <div className="text-center mb-8">
              <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
                Langkah 1: Isi Parameter
              </span>
            </div>
            <InputForm onSubmit={handleGenerate} isLoading={loading} />
          </div>
        )}

        {error && (
          <div className="max-w-4xl mx-auto mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg no-print">
            {error}
          </div>
        )}

        {output && (
          <div>
            <div className="flex justify-between items-center no-print px-4">
               <button 
                onClick={() => setOutput(null)}
                className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Ubah Input Data</span>
              </button>
              <div className="text-sm text-gray-500">
                Berhasil menyusun 25 dokumen administrasi.
              </div>
            </div>
            <DocumentDisplay data={output} />
          </div>
        )}
      </main>

      {/* Footer */}
      {!output && (
        <footer className="mt-20 py-8 border-t text-center text-gray-500 no-print">
          <p>&copy; 2024 SMK Admin Pro - Developed for Vocational Education Excellence</p>
        </footer>
      )}
    </div>
  );
};

export default App;
