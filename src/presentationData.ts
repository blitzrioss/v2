export type SlideMeta = {
  id: string;
  kicker: string;
  title: string;
  accentClass: string;
  accentHex: string;
};

export const deckTitle = "Analisis Manajemen Risiko";
export const deckSubtitle =
  "Dalam Pengelolaan Lembaga Pendidikan Islam pada Era Disrupsi Digital";
export const sourceUrl = "https://chat.z.ai/space/v1ewg4jsnj41-ppt";
export const pptxFileName = "Analisis-Manajemen-Risiko-Lembaga-Pendidikan-Islam.pptx";

export const slides: SlideMeta[] = [
  {
    id: "cover",
    kicker: "Slide 1",
    title: "Analisis Manajemen Risiko",
    accentClass: "from-emerald-300 via-teal-400 to-cyan-400",
    accentHex: "2DD4BF",
  },
  {
    id: "agenda",
    kicker: "Slide 2",
    title: "Agenda Presentasi",
    accentClass: "from-amber-200 via-yellow-300 to-emerald-300",
    accentHex: "FBBF24",
  },
  {
    id: "ontologi",
    kicker: "Slide 3",
    title: "Jenis Risiko Utama",
    accentClass: "from-cyan-300 via-teal-400 to-emerald-500",
    accentHex: "22D3EE",
  },
  {
    id: "epistemologi",
    kicker: "Slide 4",
    title: "Risiko pada Era Disrupsi Digital",
    accentClass: "from-orange-300 via-amber-400 to-rose-400",
    accentHex: "FB923C",
  },
  {
    id: "aksiologi",
    kicker: "Slide 5",
    title: "Strategi Mitigasi dan Pengendalian",
    accentClass: "from-lime-300 via-emerald-400 to-amber-300",
    accentHex: "4ADE80",
  },
  {
    id: "integrasi",
    kicker: "Slide 6",
    title: "Langkah Implementasi Manajemen Risiko",
    accentClass: "from-teal-300 via-emerald-400 to-cyan-400",
    accentHex: "34D399",
  },
  {
    id: "penutup",
    kicker: "Slide 7",
    title: "Kesimpulan dan Catatan Sumber",
    accentClass: "from-slate-100 via-emerald-100 to-amber-200",
    accentHex: "E5E7EB",
  },
];

export const agendaItems = [
  "Latar belakang manajemen risiko di lembaga pendidikan Islam",
  "Jenis risiko utama dalam pengelolaan lembaga",
  "Dampak disrupsi digital terhadap tata kelola pendidikan",
  "Pemetaan risiko prioritas pada era digital",
  "Strategi mitigasi dan pengendalian risiko",
  "Implementasi, evaluasi, dan kesimpulan",
];

export const ontologiPoints = [
  "Risiko strategis muncul ketika visi, kebijakan, dan arah pengembangan lembaga tidak adaptif terhadap perubahan zaman.",
  "Risiko operasional berkaitan dengan proses belajar, administrasi, SDM, keuangan, dan kualitas layanan pendidikan sehari-hari.",
  "Risiko reputasi dan kepatuhan dapat terjadi bila lembaga gagal menjaga kepercayaan publik, akuntabilitas, serta kesesuaian terhadap regulasi.",
];

export const epistemologiPoints = [
  "Digitalisasi mempercepat arus informasi, tetapi juga meningkatkan risiko keamanan data, penyalahgunaan teknologi, dan kebocoran privasi.",
  "Perubahan pola belajar memunculkan tantangan baru seperti kesenjangan literasi digital, kualitas konten, dan ketergantungan pada platform daring.",
  "Lembaga perlu membaca risiko berbasis data, evaluasi berkelanjutan, dan kemampuan adaptasi agar transformasi digital tidak menimbulkan krisis baru.",
];

export const epistemologiKeywords = [
  "Keamanan data",
  "Literasi digital",
  "Kualitas platform",
  "Adaptasi kebijakan",
];

export const aksiologiPoints = [
  "Menyusun kebijakan mitigasi yang jelas, mulai dari SOP penggunaan teknologi sampai mekanisme pengawasan dan tanggap insiden.",
  "Menguatkan kapasitas guru, tenaga kependidikan, dan pimpinan lembaga agar mampu mengelola perubahan digital secara bertanggung jawab.",
  "Menjaga keseimbangan antara inovasi, nilai-nilai Islam, etika, dan perlindungan terhadap peserta didik serta data lembaga.",
];

export const integrationSteps = [
  {
    title: "Identifikasi risiko",
    text: "Petakan risiko strategis, operasional, keuangan, SDM, teknologi, dan reputasi yang paling mungkin muncul di lembaga.",
  },
  {
    title: "Analisis prioritas",
    text: "Nilai tingkat kemungkinan dan dampak setiap risiko agar lembaga fokus pada area yang paling kritis terlebih dahulu.",
  },
  {
    title: "Mitigasi terukur",
    text: "Tetapkan kebijakan, pelatihan, kontrol sistem, dan prosedur respon untuk mengurangi peluang maupun dampak risiko.",
  },
  {
    title: "Monitoring berkelanjutan",
    text: "Lakukan evaluasi rutin, audit internal, dan perbaikan kebijakan agar manajemen risiko tetap relevan dengan perubahan digital.",
  },
];

export const keyTakeaways = [
  "Manajemen risiko penting untuk menjaga keberlanjutan lembaga pendidikan Islam di tengah perubahan digital yang cepat.",
  "Risiko tidak hanya bersifat teknis, tetapi juga strategis, operasional, reputasional, dan etis.",
  "Transformasi digital harus disertai tata kelola, literasi, dan pengendalian yang matang.",
  "Mitigasi yang efektif menuntut identifikasi, analisis, tindakan, dan evaluasi berkelanjutan.",
];
