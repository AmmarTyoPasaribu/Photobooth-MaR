import { Brand } from "@/components/Brand";
import { CameraIcon, FrameIcon, ImageIcon, SparkleIcon } from "@/components/Icons";
import { Marquee } from "@/components/Marquee";
import { SampleStrip } from "@/components/SampleStrip";
import { StartForm } from "@/components/StartForm";

const FEATURES = [
  {
    icon: CameraIcon,
    title: "Hitung mundur serempak",
    body: "Jam tiap perangkat disamakan, jadi semua orang terpotret di detik yang sama walau beda kota.",
  },
  {
    icon: SparkleIcon,
    title: "22 efek wajah",
    body: "Telinga anjing, topi Santa, kacamata, songkok, mukena, sampai hijab warna-warni. Pilih sendiri-sendiri.",
  },
  {
    icon: ImageIcon,
    title: "16 latar & 13 filter",
    body: "Latar ruanganmu diganti pemandangan yang sama, dari pantai sampai masjid, dan menyambung antar foto.",
  },
  {
    icon: FrameIcon,
    title: "Stiker, teks & GIF",
    body: "Hias hasilnya dengan stiker dan tulisan, atau jadikan GIF boomerang yang siap dibagikan.",
  },
];

const STEPS = [
  { title: "Buat room", body: "Pilih jumlah orang dan siapa yang boleh mengatur, lalu buat room." },
  { title: "Kirim tautan", body: "Bagikan tautannya. Teman cukup membuka dan mengizinkan kamera." },
  { title: "Senyum!", body: "Hitung mundur jalan bersamaan. Strip foto langsung jadi di semua perangkat." },
];

export default function Home() {
  return (
    <>
      {/* tirai pembuka: terbelah sekali saat halaman dimuat */}
      <div className="curtain-panel curtain-left" aria-hidden="true" />
      <div className="curtain-panel curtain-right" aria-hidden="true" />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-4 pt-5 pb-10 sm:px-6 md:gap-28 md:pt-8 lg:px-10">
        <header className="animate-rise flex items-center justify-between" style={{ ["--i" as string]: 0 }}>
          <Brand className="text-2xl sm:text-[1.7rem]" />
          <a href="#cara-kerja" className="hidden text-sm font-semibold text-paper/70 transition-colors hover:text-flash sm:inline">
            Cara kerjanya
          </a>
        </header>

        <section className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div className="flex flex-col gap-7">
            <span
              className="animate-rise inline-flex w-fit items-center gap-2 rounded-full border border-flash/30 bg-flash/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#ffe2a0]"
              style={{ ["--i" as string]: 1 }}
            >
              <span className="pulse-dot h-2 w-2 rounded-full bg-live text-live" aria-hidden="true" />
              Photobooth online · 1–8 orang · tanpa akun
            </span>

            <h1
              className="animate-rise font-display text-[clamp(3.2rem,8.4vw,5.7rem)] font-black leading-[0.9] tracking-tight text-balance"
              style={{ ["--i" as string]: 2 }}
            >
              Satu strip foto, <span className="text-gold">beda kota.</span>
            </h1>

            <p className="animate-rise max-w-[46ch] text-lg leading-relaxed text-paper/80" style={{ ["--i" as string]: 3 }}>
              Masuk ke bilik foto bareng teman dari mana saja. Hitung mundurnya serempak, efeknya seru, dan strip fotonya
              langsung jadi di perangkat masing-masing.
            </p>

            <div className="panel animate-rise max-w-xl rounded-[28px] p-5 sm:p-7" style={{ ["--i" as string]: 4 }}>
              <StartForm />
            </div>

            <ul
              className="animate-rise flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/60"
              style={{ ["--i" as string]: 5 }}
              aria-label="Keunggulan"
            >
              {["Gratis", "Langsung antar browser", "Tidak ada yang disimpan di server"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-flash" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Mesin photobooth: papan lampu marquee, slot, dan strip yang tergantung */}
          <div className="animate-rise mx-auto w-[min(84vw,360px)] lg:mr-0" style={{ ["--i" as string]: 3 }} aria-hidden="true">
            <Marquee className="rounded-[26px] bg-[linear-gradient(180deg,#4a1027,#1f0811)] px-7 py-6 text-center shadow-[0_30px_70px_-30px_rgb(0_0_0/0.9),0_0_80px_-20px_rgb(255_198_69/0.35)]" radius={20}>
              <p className="font-display text-[3.4rem] leading-none font-black tracking-[0.14em] text-gold drop-shadow-[0_0_18px_rgb(255_198_69/0.5)] sm:text-6xl">
                FOTO
              </p>
              <p className="mt-1 text-[0.68rem] font-extrabold tracking-[0.42em] text-paper/70">BARENG · MaR</p>
            </Marquee>
            <div className="relative z-10 mx-auto -mt-px h-6 w-[82%] rounded-b-2xl bg-[linear-gradient(180deg,#14040a,#2a0a17)] shadow-[inset_0_6px_10px_rgb(0_0_0/0.8)]">
              <span className="absolute inset-x-6 top-2 h-1.5 rounded-full bg-black shadow-[0_1px_0_rgb(255_198_69/0.35)]" />
            </div>
            <div className="mx-auto -mt-3 w-[70%]">
              <SampleStrip />
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-8" aria-labelledby="fitur-title">
          <div className="reveal flex flex-col gap-3">
            <span className="text-xs font-extrabold tracking-[0.3em] text-flash">KENAPA SERU</span>
            <h2 id="fitur-title" className="max-w-[20ch] font-display text-4xl font-black leading-none sm:text-5xl">
              Semua yang bikin foto bareng terasa dekat
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="panel reveal group flex flex-col gap-3 rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(180deg,#ffd978,#f0a91f)] text-ink shadow-[0_10px_24px_-10px_rgb(255_170_40/0.8)] transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-extrabold">{title}</h3>
                <p className="text-sm leading-relaxed text-paper/70">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="cara-kerja" className="flex scroll-mt-8 flex-col gap-8" aria-labelledby="langkah-title">
          <div className="reveal flex flex-col gap-3">
            <span className="text-xs font-extrabold tracking-[0.3em] text-flash">CARA KERJANYA</span>
            <h2 id="langkah-title" className="font-display text-4xl font-black leading-none sm:text-5xl">
              Tiga langkah, satu jepretan
            </h2>
          </div>
          <ol className="relative grid gap-4 md:grid-cols-3">
            <span
              className="absolute top-9 right-[16%] left-[16%] hidden border-t-2 border-dashed border-flash/30 md:block"
              aria-hidden="true"
            />
            {STEPS.map((step, i) => (
              <li key={step.title} className="panel reveal relative flex flex-col gap-3 rounded-3xl p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-flash bg-curtain-deep font-display text-2xl font-black text-flash shadow-[0_0_24px_-4px_rgb(255_198_69/0.6)]">
                  {i + 1}
                </span>
                <h3 className="text-lg font-extrabold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-paper/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <footer className="flex flex-col items-center gap-2 border-t border-paper/10 pt-8 text-center text-sm text-paper/50">
          <Brand className="text-lg text-paper/80" />
          <p>Video dan foto dikirim langsung antar browser. Tidak ada yang disimpan di server.</p>
        </footer>
      </main>
    </>
  );
}
