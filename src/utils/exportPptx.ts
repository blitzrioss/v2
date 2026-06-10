import PptxGenJS from "pptxgenjs";
import {
  agendaItems,
  aksiologiPoints,
  deckSubtitle,
  deckTitle,
  epistemologiKeywords,
  epistemologiPoints,
  integrationSteps,
  keyTakeaways,
  ontologiPoints,
  pptxFileName,
  slides,
  sourceUrl,
} from "../presentationData";

const COLORS = {
  background: "07161B",
  panel: "102229",
  panelAlt: "0A181E",
  line: "22413B",
  text: "F8FAFC",
  muted: "C6D8D0",
  dim: "7F978D",
  cyan: "2DD4BF",
  violet: "FBBF24",
  amber: "FBBF24",
  emerald: "34D399",
};

function addSlideFrame(slide: PptxGenJS.Slide, accentHex: string, kicker: string, pageNumber: number) {
  slide.background = { color: COLORS.background };

  slide.addShape("rect", {
    x: 0,
    y: 0,
    w: 13.333,
    h: 7.5,
    line: { color: COLORS.background, transparency: 100 },
    fill: { color: COLORS.background },
  });

  slide.addShape("rect", {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.12,
    line: { color: accentHex, transparency: 100 },
    fill: { color: accentHex },
  });

  slide.addShape("ellipse", {
    x: 10.4,
    y: -0.8,
    w: 3.4,
    h: 3.4,
    line: { color: COLORS.background, transparency: 100 },
    fill: { color: accentHex, transparency: 82 },
  });

  slide.addShape("ellipse", {
    x: -0.85,
    y: 5.9,
    w: 2.7,
    h: 2.7,
    line: { color: COLORS.background, transparency: 100 },
    fill: { color: accentHex, transparency: 90 },
  });

  slide.addText(kicker.toUpperCase(), {
    x: 0.72,
    y: 0.34,
    w: 2.2,
    h: 0.26,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 9,
    color: accentHex,
    bold: true,
  });

  slide.addShape("rect", {
    x: 0.72,
    y: 6.92,
    w: 11.86,
    h: 0.01,
    line: { color: COLORS.line, transparency: 30 },
    fill: { color: COLORS.line, transparency: 30 },
  });

  slide.addText(deckTitle, {
    x: 0.72,
    y: 7.0,
    w: 4.6,
    h: 0.2,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 8,
    color: COLORS.dim,
  });

  slide.addText(`${String(pageNumber).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`, {
    x: 11.25,
    y: 6.96,
    w: 1.3,
    h: 0.24,
    margin: 0,
    align: "right",
    fontFace: "Aptos",
    fontSize: 8,
    color: COLORS.dim,
    bold: true,
  });
}

function addTitleBlock(
  slide: PptxGenJS.Slide,
  title: string,
  subtitle: string,
  accentHex: string,
  options?: { x?: number; y?: number; w?: number }
) {
  const x = options?.x ?? 0.72;
  const y = options?.y ?? 0.95;
  const w = options?.w ?? 6.3;

  slide.addText(title, {
    x,
    y,
    w,
    h: 0.8,
    margin: 0,
    fontFace: "Aptos Display",
    fontSize: 26,
    color: COLORS.text,
    bold: true,
    fit: "shrink",
  });

  slide.addText(subtitle, {
    x,
    y: y + 0.78,
    w,
    h: 0.56,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 12,
    color: accentHex,
    bold: true,
  });
}

function addCard(
  slide: PptxGenJS.Slide,
  config: {
    x: number;
    y: number;
    w: number;
    h: number;
    title: string;
    body: string;
    accentHex: string;
    bodySize?: number;
  }
) {
  slide.addShape("roundRect", {
    x: config.x,
    y: config.y,
    w: config.w,
    h: config.h,
    rectRadius: 0.12,
    line: { color: COLORS.line, transparency: 10, pt: 1 },
    fill: { color: COLORS.panel },
  });

  slide.addShape("rect", {
    x: config.x,
    y: config.y,
    w: 0.1,
    h: config.h,
    line: { color: config.accentHex, transparency: 100 },
    fill: { color: config.accentHex },
  });

  slide.addText(config.title, {
    x: config.x + 0.26,
    y: config.y + 0.18,
    w: config.w - 0.4,
    h: 0.34,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 13,
    color: COLORS.text,
    bold: true,
    fit: "shrink",
  });

  slide.addText(config.body, {
    x: config.x + 0.26,
    y: config.y + 0.56,
    w: config.w - 0.42,
    h: config.h - 0.72,
    margin: 0,
    fontFace: "Aptos",
    fontSize: config.bodySize ?? 11,
    color: COLORS.muted,
    valign: "middle",
    breakLine: false,
    fit: "shrink",
  });
}

function addNumberBadge(slide: PptxGenJS.Slide, number: string, x: number, y: number, accentHex: string) {
  slide.addShape("ellipse", {
    x,
    y,
    w: 0.38,
    h: 0.38,
    line: { color: accentHex, transparency: 100 },
    fill: { color: accentHex },
  });

  slide.addText(number, {
    x,
    y: y + 0.03,
    w: 0.38,
    h: 0.18,
    margin: 0,
    align: "center",
    fontFace: "Aptos",
    fontSize: 10,
    color: COLORS.background,
    bold: true,
  });
}

function addCoverSlide(pptx: PptxGenJS) {
  const slide = pptx.addSlide();
  const accentHex = slides[0].accentHex;

  addSlideFrame(slide, accentHex, slides[0].kicker, 1);

  slide.addText("PPT VERSION · MODERN DECK", {
    x: 0.72,
    y: 0.92,
    w: 2.9,
    h: 0.28,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 9,
    color: accentHex,
    bold: true,
  });

  slide.addText(deckTitle.toUpperCase(), {
    x: 0.72,
    y: 1.3,
    w: 6.7,
    h: 1.25,
    margin: 0,
    fontFace: "Aptos Display",
    fontSize: 28,
    color: COLORS.text,
    bold: true,
    fit: "shrink",
    breakLine: false,
  });

  slide.addText(deckSubtitle, {
    x: 0.72,
    y: 2.45,
    w: 6.5,
    h: 0.7,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 16,
    color: COLORS.muted,
    fit: "shrink",
  });

  slide.addText(
    "Materi disusun dari metadata publik halaman sumber dan diubah menjadi deck siap unduh dalam format .pptx.",
    {
      x: 0.72,
      y: 3.22,
      w: 5.95,
      h: 0.8,
      margin: 0,
      fontFace: "Aptos",
      fontSize: 11,
      color: COLORS.dim,
      fit: "shrink",
    }
  );

  addCard(slide, {
    x: 8.18,
    y: 1.12,
    w: 4.08,
    h: 1.75,
    title: "Format",
    body: "Deck ini ditata dalam layout widescreen 16:9 agar nyaman untuk presentasi kelas, seminar, atau rapat.",
    accentHex,
  });

  addCard(slide, {
    x: 8.18,
    y: 3.08,
    w: 4.08,
    h: 1.75,
    title: "Sumber",
    body: "Konten dirangkai dari tema utama yang berhasil diekstrak: analisis risiko, tantangan digital, strategi mitigasi, dan implementasi tata kelola.",
    accentHex,
  });

  slide.addShape("roundRect", {
    x: 8.18,
    y: 5.08,
    w: 4.08,
    h: 0.92,
    rectRadius: 0.12,
    line: { color: COLORS.line, transparency: 10, pt: 1 },
    fill: { color: COLORS.panelAlt },
  });

  slide.addText("7 SLIDES", {
    x: 8.52,
    y: 5.34,
    w: 1.2,
    h: 0.2,
    margin: 0,
    fontSize: 18,
    color: COLORS.text,
    bold: true,
    align: "center",
  });

  slide.addText("Siap diunduh sebagai PowerPoint (.pptx)", {
    x: 9.9,
    y: 5.28,
    w: 2.0,
    h: 0.32,
    margin: 0,
    fontSize: 10,
    color: COLORS.muted,
  });
}

function addAgendaSlide(pptx: PptxGenJS) {
  const slide = pptx.addSlide();
  const accentHex = slides[1].accentHex;

  addSlideFrame(slide, accentHex, slides[1].kicker, 2);
  addTitleBlock(slide, slides[1].title, "Struktur pembahasan deck", accentHex);

  agendaItems.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 0.85 + col * 6.0;
    const y = 2.05 + row * 1.34;

    slide.addShape("roundRect", {
      x,
      y,
      w: 5.6,
      h: 1.04,
      rectRadius: 0.12,
      line: { color: COLORS.line, transparency: 12, pt: 1 },
      fill: { color: COLORS.panel },
    });

    addNumberBadge(slide, String(index + 1).padStart(2, "0"), x + 0.24, y + 0.24, accentHex);

    slide.addText(item, {
      x: x + 0.78,
      y: y + 0.22,
      w: 4.45,
      h: 0.45,
      margin: 0,
      fontFace: "Aptos",
      fontSize: 13,
      color: COLORS.text,
      bold: true,
      fit: "shrink",
    });
  });
}

function addPointSlide(
  pptx: PptxGenJS,
  config: {
    slideIndex: number;
    eyebrow: string;
    title: string;
    subtitle: string;
    points: string[];
    accentHex: string;
  }
) {
  const slide = pptx.addSlide();

  addSlideFrame(slide, config.accentHex, slides[config.slideIndex].kicker, config.slideIndex + 1);
  addTitleBlock(slide, config.title, config.eyebrow, config.accentHex);

  slide.addText(config.subtitle, {
    x: 0.72,
    y: 1.98,
    w: 5.9,
    h: 0.62,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 12,
    color: COLORS.muted,
    fit: "shrink",
  });

  config.points.forEach((point, index) => {
    addCard(slide, {
      x: 6.95,
      y: 1.18 + index * 1.66,
      w: 5.55,
      h: 1.34,
      title: `Poin ${index + 1}`,
      body: point,
      accentHex: config.accentHex,
      bodySize: 10.5,
    });
  });
}

function addEpistemologiSlide(pptx: PptxGenJS) {
  const slide = pptx.addSlide();
  const accentHex = slides[3].accentHex;

  addSlideFrame(slide, accentHex, slides[3].kicker, 4);
  addTitleBlock(slide, slides[3].title, "Bagaimana pemimpin mengetahui dan memutuskan?", accentHex);

  slide.addShape("roundRect", {
    x: 0.72,
    y: 1.85,
    w: 6.15,
    h: 3.55,
    rectRadius: 0.12,
    line: { color: COLORS.line, transparency: 12, pt: 1 },
    fill: { color: COLORS.panel },
  });

  slide.addText(
    "Disrupsi digital menuntut lembaga membaca risiko secara cepat, akurat, dan berbasis evaluasi berkelanjutan.",
    {
      x: 1.02,
      y: 2.12,
      w: 5.55,
      h: 0.48,
      margin: 0,
      fontFace: "Aptos",
      fontSize: 12,
      color: COLORS.text,
      bold: true,
      fit: "shrink",
    }
  );

  epistemologiPoints.forEach((point, index) => {
    addNumberBadge(slide, String(index + 1), 1.0, 2.7 + index * 0.78, accentHex);
    slide.addText(point, {
      x: 1.52,
      y: 2.66 + index * 0.78,
      w: 4.82,
      h: 0.46,
      margin: 0,
      fontFace: "Aptos",
      fontSize: 10.5,
      color: COLORS.muted,
      fit: "shrink",
    });
  });

  slide.addShape("roundRect", {
    x: 7.2,
    y: 1.85,
    w: 5.18,
    h: 1.25,
    rectRadius: 0.12,
    line: { color: COLORS.line, transparency: 12, pt: 1 },
    fill: { color: COLORS.panelAlt },
  });

  slide.addText("Data · Refleksi · Dialog · Evaluasi", {
    x: 7.55,
    y: 2.24,
    w: 4.45,
    h: 0.28,
    margin: 0,
    fontSize: 15,
    color: COLORS.text,
    bold: true,
    align: "center",
    fit: "shrink",
  });

  epistemologiKeywords.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    addCard(slide, {
      x: 7.2 + col * 2.67,
      y: 3.45 + row * 1.25,
      w: 2.48,
      h: 1.0,
      title: item,
      body: "", 
      accentHex,
      bodySize: 9,
    });
  });
}

function addAksiologiSlide(pptx: PptxGenJS) {
  addPointSlide(pptx, {
    slideIndex: 4,
    eyebrow: "Bagaimana lembaga merespons risiko secara tepat?",
    title: slides[4].title,
    subtitle:
      "Mitigasi risiko menuntut kebijakan, penguatan SDM, pengendalian teknologi, dan penjagaan nilai lembaga secara seimbang.",
    points: aksiologiPoints,
    accentHex: slides[4].accentHex,
  });
}

function addOntologiSlide(pptx: PptxGenJS) {
  addPointSlide(pptx, {
    slideIndex: 2,
    eyebrow: "Apa saja risiko yang dihadapi lembaga?",
    title: slides[2].title,
    subtitle:
      "Analisis risiko dimulai dengan mengenali sumber ancaman strategis, operasional, reputasional, dan kepatuhan dalam pengelolaan lembaga.",
    points: ontologiPoints,
    accentHex: slides[2].accentHex,
  });
}

function addIntegrasiSlide(pptx: PptxGenJS) {
  const slide = pptx.addSlide();
  const accentHex = slides[5].accentHex;

  addSlideFrame(slide, accentHex, slides[5].kicker, 6);
  addTitleBlock(slide, slides[5].title, "Dari konsep ke implementasi organisasi", accentHex, {
    w: 7.3,
  });

  integrationSteps.forEach((step, index) => {
    const x = 0.8 + index * 3.15;

    slide.addShape("roundRect", {
      x,
      y: 2.08,
      w: 2.78,
      h: 3.02,
      rectRadius: 0.12,
      line: { color: COLORS.line, transparency: 12, pt: 1 },
      fill: { color: COLORS.panel },
    });

    addNumberBadge(slide, String(index + 1), x + 0.28, 2.33, accentHex);

    slide.addText(step.title, {
      x: x + 0.26,
      y: 2.82,
      w: 2.22,
      h: 0.52,
      margin: 0,
      fontFace: "Aptos",
      fontSize: 13,
      color: COLORS.text,
      bold: true,
      fit: "shrink",
    });

    slide.addText(step.text, {
      x: x + 0.26,
      y: 3.48,
      w: 2.25,
      h: 1.15,
      margin: 0,
      fontFace: "Aptos",
      fontSize: 9.8,
      color: COLORS.muted,
      fit: "shrink",
    });
  });
}

function addPenutupSlide(pptx: PptxGenJS) {
  const slide = pptx.addSlide();
  const accentHex = slides[6].accentHex;

  addSlideFrame(slide, accentHex, slides[6].kicker, 7);
  addTitleBlock(slide, slides[6].title, "Ringkasan akhir dan sumber deck", accentHex);

  slide.addText("Kesimpulan inti", {
    x: 0.82,
    y: 1.96,
    w: 2.2,
    h: 0.28,
    margin: 0,
    fontSize: 12,
    color: accentHex,
    bold: true,
  });

  keyTakeaways.forEach((item, index) => {
    addCard(slide, {
      x: 0.82,
      y: 2.35 + index * 0.93,
      w: 6.0,
      h: 0.76,
      title: `Takeaway ${index + 1}`,
      body: item,
      accentHex,
      bodySize: 10,
    });
  });

  slide.addShape("roundRect", {
    x: 7.25,
    y: 2.05,
    w: 5.12,
    h: 3.0,
    rectRadius: 0.12,
    line: { color: COLORS.line, transparency: 12, pt: 1 },
    fill: { color: COLORS.panelAlt },
  });

  slide.addText("Catatan sumber", {
    x: 7.6,
    y: 2.36,
    w: 2.6,
    h: 0.26,
    margin: 0,
    fontSize: 12,
    color: accentHex,
    bold: true,
  });

  slide.addText(
    "Isi deck ini disusun dari metadata publik yang berhasil diambil dari halaman sumber. Karena isi slide lengkap tidak tampil langsung pada fetch, file .pptx ini adalah adaptasi presentasi dari tema utama yang terbaca.",
    {
      x: 7.6,
      y: 2.72,
      w: 4.4,
      h: 1.2,
      margin: 0,
      fontSize: 10.3,
      color: COLORS.muted,
      fit: "shrink",
    }
  );

  slide.addShape("roundRect", {
    x: 7.6,
    y: 4.12,
    w: 4.4,
    h: 0.72,
    rectRadius: 0.08,
    line: { color: accentHex, transparency: 48, pt: 1 },
    fill: { color: COLORS.background },
  });

  slide.addText(sourceUrl, {
    x: 7.82,
    y: 4.34,
    w: 3.95,
    h: 0.2,
    margin: 0,
    fontSize: 8.5,
    color: COLORS.text,
    fit: "shrink",
  });
}

export async function exportLeadershipDeck() {
  const pptx = new PptxGenJS();

  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "OpenAI";
  pptx.company = "Arena";
  pptx.subject = deckSubtitle;
  pptx.title = deckTitle;
  pptx.theme = {
    headFontFace: "Aptos Display",
    bodyFontFace: "Aptos",
  };

  addCoverSlide(pptx);
  addAgendaSlide(pptx);
  addOntologiSlide(pptx);
  addEpistemologiSlide(pptx);
  addAksiologiSlide(pptx);
  addIntegrasiSlide(pptx);
  addPenutupSlide(pptx);

  await pptx.writeFile({
    fileName: pptxFileName,
    compression: true,
  });
}
