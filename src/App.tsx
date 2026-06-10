import { useEffect, useMemo, useState } from "react";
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
} from "./presentationData";
import { exportLeadershipDeck } from "./utils/exportPptx";

const illustration = "/images/risk-islamic-digital-education.svg";

function renderSlide(id: string) {
  switch (id) {
    case "cover":
      return (
        <div className="grid h-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-emerald-100">
              Islamic education · digital risk · pptx export
            </div>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
                {deckTitle.toUpperCase()}
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-emerald-50/90 xl:text-2xl xl:leading-10">
                {deckSubtitle}
              </p>
              <p className="max-w-3xl text-sm leading-7 text-slate-300 xl:text-base">
                Visual deck ini memakai nuansa hijau-teal, emas, dan ilustrasi keamanan digital untuk
                menggambarkan tata kelola risiko, perlindungan data, dan transformasi lembaga
                pendidikan Islam di tengah era disrupsi teknologi.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Risiko strategis", "Arah kebijakan dan keberlanjutan lembaga"],
                ["Risiko digital", "Data, platform, privasi, dan keamanan"],
                ["Risiko reputasi", "Kepercayaan publik dan kepatuhan"],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
                >
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300/80">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="illustration-aura relative flex h-full items-center justify-center">
            <div className="relative w-full max-w-[30rem] overflow-hidden rounded-[2.25rem] border border-emerald-200/10 bg-[#07141b]/75 p-4 shadow-2xl shadow-black/30 backdrop-blur-2xl">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-300 via-amber-300 to-cyan-300" />
              <div className="absolute inset-0 islamic-digital-pattern opacity-40" />
              <img
                src={illustration}
                alt="Ilustrasi manajemen risiko disrupsi digital dalam pendidikan Islam"
                className="relative z-10 w-full rounded-[1.7rem] border border-white/8 bg-[#061218]/60 object-cover"
              />
              <div className="relative z-10 mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ["Data", "Aman"],
                  ["SOP", "Aktif"],
                  ["Monitoring", "Berkala"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3 text-center"
                  >
                    <p className="text-[11px] uppercase tracking-[0.28em] text-slate-400">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "agenda":
      return (
        <div className="grid h-full gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-amber-200/80">
              Struktur pembahasan
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-white xl:text-5xl">
              Agenda Presentasi
            </h2>
            <p className="max-w-xl text-base leading-8 text-slate-300/80 xl:text-lg">
              Alur presentasi bergerak dari pemetaan risiko, ancaman digital, mitigasi, hingga langkah
              implementasi agar lembaga pendidikan Islam lebih tangguh menghadapi perubahan.
            </p>
            <div className="rounded-[1.8rem] border border-amber-200/10 bg-amber-300/[0.06] p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-100/70">Tema visual</p>
              <p className="mt-3 text-base leading-7 text-white">
                Warna hijau mewakili ketenangan dan identitas lembaga, emas memberi nuansa nilai dan
                amanah, sedangkan elemen teal-cyan menunjukkan teknologi serta sistem digital.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {agendaItems.map((item, index) => (
              <div
                key={item}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-300/15 text-sm font-semibold text-amber-50">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <p className="text-base font-medium leading-7 text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "ontologi":
      return (
        <div className="grid h-full gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-cyan-200/80">
              Pemetaan risiko dasar
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-white xl:text-5xl">
              Jenis risiko utama dalam pengelolaan lembaga
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300/80 xl:text-lg">
              Risiko pada lembaga pendidikan Islam dapat muncul dari pengambilan keputusan, aktivitas
              operasional, kepatuhan, reputasi, hingga kesiapan menghadapi perubahan ekosistem digital.
            </p>
            <div className="rounded-[1.8rem] border border-cyan-200/10 bg-cyan-300/[0.05] p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-100/75">Fokus pengamatan</p>
              <p className="mt-3 text-base leading-7 text-white">
                Identifikasi sumber ancaman adalah langkah awal sebelum menentukan prioritas mitigasi.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {ontologiPoints.map((point, index) => (
              <div
                key={point}
                className="rounded-[1.75rem] border border-cyan-300/12 bg-cyan-300/[0.05] p-5"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan-300/15 text-sm font-semibold text-cyan-50">
                    {index + 1}
                  </span>
                  <p className="text-base leading-8 text-slate-100/90">{point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "epistemologi":
      return (
        <div className="grid h-full gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl xl:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-orange-200/80">
              Ancaman era disrupsi digital
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white xl:text-5xl">
              Risiko pada era disrupsi digital
            </h2>
            <div className="mt-6 space-y-4">
              {epistemologiPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-2xl border border-orange-200/10 bg-orange-300/[0.05] p-4"
                >
                  <p className="text-base leading-8 text-slate-100/90">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative space-y-4 overflow-hidden rounded-[2rem] border border-white/10 bg-[#09161b]/70 p-6 backdrop-blur-xl">
            <div className="absolute right-[-8%] top-[-8%] h-40 w-40 rounded-full bg-orange-300/10 blur-3xl" />
            <div className="absolute left-[-10%] bottom-[-12%] h-44 w-44 rounded-full bg-emerald-300/10 blur-3xl" />
            <img
              src={illustration}
              alt=""
              className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-[88%] opacity-[0.11]"
            />
            <div className="relative z-10 rounded-[1.6rem] border border-orange-200/12 bg-orange-300/[0.05] p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-orange-100/75">Prioritas perhatian</p>
              <p className="mt-3 text-2xl font-semibold text-white">
                Data · Platform · Literasi · Adaptasi
              </p>
            </div>
            <div className="relative z-10 grid gap-4 sm:grid-cols-2">
              {epistemologiKeywords.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5"
                >
                  <p className="text-base font-medium text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "aksiologi":
      return (
        <div className="grid h-full gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-lime-200/85">
              Respons kelembagaan
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-white xl:text-5xl">
              Strategi mitigasi dan pengendalian
            </h2>
            <p className="max-w-xl text-base leading-8 text-slate-300/80 xl:text-lg">
              Risiko tidak cukup dikenali; ia harus dikendalikan melalui kebijakan, pelatihan,
              perlindungan data, dan tata kelola yang selaras dengan etika serta nilai Islam.
            </p>
            <div className="rounded-[1.8rem] border border-lime-200/10 bg-lime-300/[0.06] p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-lime-100/70">Prinsip utama</p>
              <p className="mt-3 text-base leading-7 text-white">
                Inovasi digital harus berjalan bersama keamanan, akuntabilitas, dan perlindungan warga
                belajar.
              </p>
            </div>
          </div>
          <div className="grid gap-4">
            {aksiologiPoints.map((point, index) => (
              <div
                key={point}
                className="rounded-[1.75rem] border border-lime-300/12 bg-lime-300/[0.05] p-5"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-lime-300/15 text-sm font-semibold text-lime-50">
                    {index + 1}
                  </span>
                  <p className="text-base leading-8 text-slate-100/90">{point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "integrasi":
      return (
        <div className="flex h-full flex-col justify-center">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-emerald-200/80">
              Dari analisis ke aksi
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white xl:text-5xl">
              Langkah implementasi manajemen risiko
            </h2>
          </div>
          <div className="grid gap-4 xl:grid-cols-4">
            {integrationSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-300 via-emerald-400 to-cyan-300" />
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-300/15 text-sm font-semibold text-emerald-50">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300/80">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "penutup":
      return (
        <div className="grid h-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-slate-200/75">
              Ringkasan akhir
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white xl:text-5xl">
              Kesimpulan presentasi
            </h2>
            <div className="mt-6 grid gap-4">
              {keyTakeaways.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="text-base leading-7 text-slate-100/90">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#09161b]/75 p-6 backdrop-blur-2xl">
            <div className="relative overflow-hidden rounded-[1.6rem] border border-emerald-200/10 bg-emerald-300/[0.04] p-5">
              <img
                src={illustration}
                alt=""
                className="pointer-events-none absolute bottom-[-10%] right-[-8%] w-[78%] opacity-[0.1]"
              />
              <div className="relative z-10">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Catatan</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Sumber deck</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300/80">
                  Materi ini disusun dari metadata publik yang berhasil diambil dari halaman sumber.
                  Karena isi slide lengkap tidak tampil langsung melalui fetch, file `.pptx` ini adalah
                  adaptasi presentasi berdasarkan tema utama yang terbaca.
                </p>
                <div className="mt-6 rounded-2xl border border-amber-200/10 bg-amber-300/[0.05] p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-amber-100/70">Link sumber</p>
                  <p className="mt-2 break-all text-sm font-medium text-amber-50">{sourceUrl}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState(
    `Klik Download .pptx untuk mengunduh file ${pptxFileName}`
  );

  const progress = useMemo(
    () => ((currentSlide + 1) / slides.length) * 100,
    [currentSlide]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        setCurrentSlide((value) => Math.min(value + 1, slides.length - 1));
      }

      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        setCurrentSlide((value) => Math.max(value - 1, 0));
      }

      if (event.key === "Home") {
        setCurrentSlide(0);
      }

      if (event.key === "End") {
        setCurrentSlide(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleDownloadPptx = async () => {
    setIsExporting(true);
    setDownloadMessage("Sedang membuat file .pptx...");

    try {
      await exportLeadershipDeck();
      setDownloadMessage(`Berhasil mengunduh ${pptxFileName}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Terjadi error saat membuat file .pptx.";
      setDownloadMessage(message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#061218] text-slate-100">
      <div className="presentation-mesh absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 islamic-digital-pattern opacity-45" />
      <div className="absolute left-[-8%] top-[4%] -z-10 h-72 w-72 rounded-full bg-emerald-400/14 blur-3xl" />
      <div className="absolute right-[-10%] top-[10%] -z-10 h-80 w-80 rounded-full bg-amber-300/12 blur-3xl" />
      <div className="absolute bottom-[-12%] left-[28%] -z-10 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
      <img
        src={illustration}
        alt=""
        className="pointer-events-none absolute right-[-6%] top-[6%] -z-10 hidden w-[42rem] opacity-[0.11] xl:block"
      />

      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <header className="mb-4 flex flex-col gap-4 rounded-[2rem] border border-emerald-200/10 bg-[#0a171d]/80 px-5 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-emerald-200/75">
              Islamic education risk deck
            </p>
            <h1 className="mt-2 text-xl font-semibold text-white sm:text-2xl">{deckTitle}</h1>
            <p className="mt-1 text-sm text-slate-300/75">{deckSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-xs font-medium text-slate-300">
              Gunakan ← → / PgUp PgDn
            </div>
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:border-emerald-200/20 hover:bg-white/10"
            >
              Buka sumber
            </a>
            <button
              type="button"
              onClick={handleDownloadPptx}
              disabled={isExporting}
              className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-5 py-2.5 text-sm font-semibold text-emerald-50 transition hover:bg-emerald-300/15 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isExporting ? "Membuat .pptx..." : "Download .pptx"}
            </button>
            <div className="rounded-full border border-amber-200/15 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-50">
              {String(currentSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </div>
          </div>
        </header>

        <section className="flex flex-1 flex-col gap-4 lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="order-2 rounded-[2rem] border border-emerald-200/10 bg-[#09161b]/80 p-3 backdrop-blur-xl lg:order-1">
            <div className="mb-3 px-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-400">
                Slide navigator
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {slides.map((slide, index) => {
                const active = index === currentSlide;

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    className={`w-full rounded-[1.4rem] border p-3 text-left transition ${
                      active
                        ? "border-emerald-300/30 bg-emerald-300/10 shadow-lg shadow-emerald-950/20"
                        : "border-white/8 bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className={`mb-3 h-1.5 w-16 rounded-full bg-gradient-to-r ${slide.accentClass}`} />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">
                      {slide.kicker}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-6 text-white">{slide.title}</p>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="order-1 flex min-h-0 flex-col lg:order-2">
            <div className="ppt-stage relative aspect-[16/9] overflow-hidden rounded-[2.25rem] border border-emerald-200/10 bg-[#081419]/78 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl">
              <div
                className="absolute inset-0 flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slides.map((slide) => (
                  <article key={slide.id} className="relative h-full w-full shrink-0 overflow-hidden p-6 sm:p-8 xl:p-12">
                    <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${slide.accentClass}`} />
                    <div className="absolute inset-0 islamic-digital-pattern opacity-25" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_22%)]" />
                    <img
                      src={illustration}
                      alt=""
                      className="pointer-events-none absolute bottom-[-8%] right-[-8%] hidden w-[48%] opacity-[0.08] lg:block"
                    />
                    <div className="slide-noise absolute inset-0 opacity-30" />
                    <div className="relative z-10 h-full">{renderSlide(slide.id)}</div>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-4 rounded-[2rem] border border-emerald-200/10 bg-[#0a171d]/80 px-4 py-4 backdrop-blur-xl sm:px-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full max-w-xl">
                  <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-slate-400">
                    <span>Progress presentasi</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <div
                      className="progress-glow h-full rounded-full bg-gradient-to-r from-emerald-300 via-teal-300 to-amber-300 transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentSlide((value) => Math.max(value - 1, 0))}
                    className="rounded-full border border-white/10 bg-slate-950/55 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentSlide((value) => Math.min(value + 1, slides.length - 1))}
                    className="rounded-full border border-amber-200/20 bg-amber-300/10 px-5 py-2.5 text-sm font-semibold text-amber-50 transition hover:bg-amber-300/15"
                  >
                    Next →
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPptx}
                    disabled={isExporting}
                    className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-5 py-2.5 text-sm font-semibold text-emerald-50 transition hover:bg-emerald-300/15 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isExporting ? "Generating..." : "Unduh PowerPoint"}
                  </button>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-4 py-3 text-sm text-slate-300">
                <span className="font-semibold text-white">Status ekspor:</span> {downloadMessage}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
