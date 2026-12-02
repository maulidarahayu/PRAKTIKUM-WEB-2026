// Versi sederhana: tanpa import komponen eksternal.
const WA =
  "https://wa.me/6288991636162?text=Halo%20admin%20Maulida%20Refleksi,%20saya%20ingin%20bergabung%20menjadi%20terapis.";
const WA_TEXT = "0889-9163-6162";

const btn =
  "inline-flex h-11 items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors";
const btnGold = btn + " bg-rose-600 text-white hover:bg-rose-500";
const btnLine = btn + " border border-rose-500/60 text-white hover:bg-rose-950";
const card = "rounded-xl border border-rose-950 bg-neutral-950/80 p-5";

const services = [
  {
    title: "Massage Profesional",
    desc: "Pijat relaksasi tanpa layanan tambahan (No ++), oleh terapis bersertifikat.",
  },
  {
    title: "Bekam",
    desc: "Terapi bekam dengan alat yang higienis dan terapis terlatih.",
  },
  {
    title: "Home Service",
    desc: "Terapis datang ke tempat Anda di wilayah Garut, sesuai jadwal.",
  },
];

const requirements = [
  "Memiliki sertifikat pelatihan",
  "No ++ (massage profesional)",
  "Komisi owner 30%, terapis 70%",
  "Home service / freelance",
  "Berdomisili di wilayah Garut",
  "Pria dan wanita, maksimal usia 45 tahun",
  "Etika, skill, dan kebersihan alat serta diri baik",
];

const zones = [
  "Kepala & otak",
  "Mata & telinga",
  "Leher & tiroid",
  "Paru-paru & bronkus",
  "Lambung & duodenum",
  "Pankreas",
  "Ginjal",
  "Usus",
  "Jantung",
  "Limpa",
  "Reproduksi",
];

export default function HomePage() {
  const title = "font-[family-name:var(--font-display)]";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0d] text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-rose-600/25 blur-3xl animate-pulse" />

      <header className="relative z-10 border-b border-rose-950">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <span className={title + " text-lg font-semibold"}>
            Maulida <span className="text-pink-400">Refleksi</span>
          </span>
          <a href={WA} className={btnGold}>
            Daftar
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl space-y-24 px-6 py-20">
        <section className="max-w-2xl space-y-6">
          <p className="inline-block rounded-full border border-rose-500/30 bg-rose-950 px-3 py-1 text-xs text-pink-200">
            Massage dan Bekam, Garut
          </p>
          <h1
            className={
              title +
              " text-4xl font-semibold leading-tight md:text-6xl"
            }
          >
            Bergabunglah menjadi terapis profesional di Garut
          </h1>
          <p className="text-lg leading-relaxed text-pink-100/85">
            Maulida Refleksi membuka rekrutmen terapis pria dan wanita.
            Bekerja fleksibel lewat home service atau freelance, dengan bagi
            hasil 70% untuk terapis.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={WA} className={btnGold}>
              Daftar lewat WhatsApp
            </a>
            <a href="#syarat" className={btnLine}>
              Lihat syarat
            </a>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className={title + " text-3xl"}>Layanan kami</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className={card}>
                <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-pink-100/80">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className={title + " text-3xl"}>Area refleksi telapak kaki</h2>
          <p className="max-w-xl text-pink-100/80">
            Panduan teknik pijat tradisional untuk terapis, bukan pengganti
            diagnosis atau pengobatan medis.
          </p>
          <div className="flex flex-wrap gap-2">
            {zones.map((z) => (
              <span
                key={z}
                className="rounded-full border border-rose-500/60 px-3 py-1 text-sm"
              >
                {z}
              </span>
            ))}
          </div>
        </section>

        <section id="syarat" className="scroll-mt-20 space-y-6">
          <h2 className={title + " text-3xl"}>Syarat dan ketentuan terapis</h2>
          <ol className="grid gap-3 md:grid-cols-2">
            {requirements.map((r, i) => (
              <li key={r} className={card + " flex items-center gap-4"}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-500/10 text-sm text-pink-400">
                  {i + 1}
                </span>
                {r}
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-4 rounded-2xl border border-rose-500/30 bg-neutral-950/80 p-10 text-center">
          <h2 className={title + " text-3xl"}>Siap bergabung?</h2>
          <p className="text-pink-100/80">
            Hubungi admin Maulida Refleksi di WhatsApp {WA_TEXT}.
          </p>
          <a href={WA} className={btnGold}>
            Chat admin sekarang
          </a>
        </section>
      </main>

      <footer className="relative z-10 border-t border-rose-950 py-6 text-center text-xs text-pink-200/60">
        Maulida Refleksi - 2406005 - Siti Maulida Rahayu - Informatika A - Tugas Modul 9 Prak Pemrograman Web.
      </footer>
    </div>
  );
}
