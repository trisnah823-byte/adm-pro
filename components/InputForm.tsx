
import React, { useState } from 'react';
import { AdminInputs } from '../types';

interface InputFormProps {
  onSubmit: (inputs: AdminInputs) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [inputs, setInputs] = useState<AdminInputs>({
    namaSekolah: 'SMK Negeri 1 Jakarta',
    mataPelajaran: 'Pemasaran Digital',
    elemenMateri: 'Strategi Pemasaran Media Sosial',
    konsentrasiKeahlian: 'Bisnis Digital',
    kelasFase: 'XI / F',
    semester: 'Ganjil',
    tahunPelajaran: '2024/2025',
    alokasiWaktu: '18 JP',
    namaGuru: 'Ahmad Fauzi, S.Pd.',
    modelPembelajaran: 'Project Based Learning (PjBL)',
    konteksIndustri: 'Social Media Agency / Marketplace'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(inputs);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Parameter Administrasi</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Sekolah</label>
            <input type="text" name="namaSekolah" value={inputs.namaSekolah} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Mata Pelajaran</label>
            <input type="text" name="mataPelajaran" value={inputs.mataPelajaran} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Elemen / Lingkup Materi</label>
            <input type="text" name="elemenMateri" value={inputs.elemenMateri} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Konsentrasi Keahlian</label>
            <select name="konsentrasiKeahlian" value={inputs.konsentrasiKeahlian} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="Bisnis Digital">Bisnis Digital</option>
              <option value="Bisnis Ritel">Bisnis Ritel</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Model Pembelajaran</label>
            <input type="text" name="modelPembelajaran" value={inputs.modelPembelajaran} onChange={handleChange} placeholder="PjBL / PBL / Discovery" className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Kelas / Fase</label>
              <input type="text" name="kelasFase" value={inputs.kelasFase} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Semester</label>
              <input type="text" name="semester" value={inputs.semester} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Tahun Pelajaran</label>
              <input type="text" name="tahunPelajaran" value={inputs.tahunPelajaran} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Alokasi Waktu (JP)</label>
              <input type="text" name="alokasiWaktu" value={inputs.alokasiWaktu} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Guru</label>
            <input type="text" name="namaGuru" value={inputs.namaGuru} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Konteks Industri</label>
            <input type="text" name="konteksIndustri" value={inputs.konteksIndustri} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" required />
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="submit"
          disabled={isLoading}
          className={`px-8 py-3 rounded-full font-bold text-white transition-all transform hover:scale-105 ${
            isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center space-x-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Sedang Menyusun Dokumen...</span>
            </span>
          ) : 'Generate Administrasi Lengkap'}
        </button>
      </div>
    </form>
  );
};

export default InputForm;
