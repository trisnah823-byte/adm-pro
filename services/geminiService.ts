
import { GoogleGenAI, Type } from "@google/genai";
import { AdminInputs, DOC_KEYS } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateTeachingAdmin = async (inputs: AdminInputs) => {
  const model = "gemini-3-pro-preview";
  
  const systemInstruction = `
    Anda bertindak sebagai generator otomatis administrasi pembelajaran SMK, dikembangkan oleh guru profesional bersertifikat dengan pengalaman lebih dari 20 tahun, ahli Kurikulum Merdeka dan Pembelajaran Mendalam.
    Tugas Anda adalah menghasilkan perangkat administrasi pembelajaran secara lengkap, sistematis, akademik, realistis, dan siap digunakan di SMK, khususnya Bisnis Digital dan Bisnis Ritel.
    
    Format output HARUS berupa JSON object di mana kuncinya adalah nama dokumen dan nilainya adalah konten dokumen dalam format Markdown yang rapi dengan tabel jika diperlukan.
    
    ATURAN KHUSUS:
    1. Gunakan bahasa Indonesia formal dan akademik.
    2. Modul ajar harus memuat: Identitas, Kompetensi Awal, Profil Lulusan, Sarana & Prasarana, Target, Model, Langkah Pembelajaran (Pendahuluan-Inti-Penutup), Asesmen, Refleksi, Lampiran.
    3. Hubungkan dengan konteks industri: ${inputs.konteksIndustri}.
    4. Pastikan data sekolah, nama guru, dan mapel konsisten dengan input.
    5. Output harus "Word-ready" (rapi dan terstruktur).
  `;

  const prompt = `
    Hasilkan seluruh administrasi pembelajaran untuk:
    - Nama Sekolah: ${inputs.namaSekolah}
    - Mata Pelajaran: ${inputs.mataPelajaran}
    - Elemen: ${inputs.elemenMateri}
    - Konsentrasi: ${inputs.konsentrasiKeahlian}
    - Kelas/Fase: ${inputs.kelasFase}
    - Semester: ${inputs.semester}
    - Tahun: ${inputs.tahunPelajaran}
    - Alokasi: ${inputs.alokasiWaktu}
    - Guru: ${inputs.namaGuru}
    - Model: ${inputs.modelPembelajaran}
    - Konteks: ${inputs.konteksIndustri}

    Hasilkan 25 dokumen berikut dalam format JSON:
    ${DOC_KEYS.join(", ")}
  `;

  // We use a structured schema to ensure we get all 25 docs
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: DOC_KEYS.reduce((acc, key) => {
          acc[key] = {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: { type: Type.STRING }
            },
            required: ["title", "content"]
          };
          return acc;
        }, {} as any),
        required: [...DOC_KEYS]
      }
    }
  });

  return JSON.parse(response.text);
};
