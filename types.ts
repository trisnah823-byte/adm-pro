
export interface AdminInputs {
  namaSekolah: string;
  mataPelajaran: string;
  elemenMateri: string;
  konsentrasiKeahlian: 'Bisnis Digital' | 'Bisnis Ritel';
  kelasFase: string;
  semester: string;
  tahunPelajaran: string;
  alokasiWaktu: string;
  namaGuru: string;
  modelPembelajaran: string;
  konteksIndustri: string;
}

export interface GeneratedDoc {
  title: string;
  content: string; // Markdown formatted or HTML
}

export type GeneratedOutput = Record<string, GeneratedDoc>;

export const DOC_KEYS = [
  "Cover Administrasi",
  "Kata Pengantar",
  "Daftar Isi",
  "Analisis Kalender Pendidikan",
  "Program Tahunan (PROTA)",
  "Program Semester (PROSEM)",
  "Capaian Pembelajaran (CP)",
  "Tujuan Pembelajaran (TP)",
  "Alur Tujuan Pembelajaran (ATP)",
  "KKTP",
  "Modul Ajar Lengkap",
  "RPP / Modul Ajar Harian",
  "Bahan Ajar",
  "Media Pembelajaran Digital",
  "LKPD Berbasis Masalah/Proyek",
  "Instrumen Asesmen",
  "Kisi-Kisi Soal",
  "Soal & Kunci Jawaban",
  "Rubrik Penilaian",
  "Program Remedial & Pengayaan",
  "Refleksi Guru & Peserta Didik",
  "Jurnal Mengajar",
  "Administrasi Nilai",
  "Daftar Hadir",
  "Arsip & Lampiran"
] as const;
