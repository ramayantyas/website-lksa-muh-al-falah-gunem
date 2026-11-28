import heroImage from "../assets/img/g-1.jpg";
import Button from "./Button";
import Icon from "./ui/Icon";
import Reveal from "./ui/Reveal";
import { highlights } from "../data/site";

export default function Home() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_-10%,#eff8fd_0%,rgba(255,255,255,0)_70%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-600">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Lembaga Kesejahteraan Sosial Anak
            </p>

            <h1 className="mt-5 text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-ink-800 sm:text-4xl lg:text-5xl">
              LKSA Muhammadiyah{" "}
              <span className="whitespace-nowrap text-brand-500">Al-Falah</span>{" "}
              Gunem
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Lembaga kesejahteraan sosial anak berbasis pesantren di Gunem,
              Rembang. Kami mendampingi anak yatim, piatu, dan dhuafa agar
              tumbuh dengan pendidikan, karakter, dan kesehatan yang layak.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#contact">
                Hubungi Kami
                <Icon name="arrowRight" className="h-4 w-4" />
              </Button>
              <Button href="#program" variant="outline">
                Lihat Program
              </Button>
            </div>

            <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <Icon name="mapPin" className="h-4 w-4 text-brand-500" />
              Gunem, Rembang, Jawa Tengah
              <span aria-hidden="true" className="text-slate-300">
                &middot;
              </span>
              Berdiri 21 Januari 2024
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-4xl border border-slate-200/70 shadow-lift">
              <img
                src={heroImage}
                alt="Ustadz menyampaikan tausiyah di hadapan anak asuh LKSA Muhammadiyah Al-Falah Gunem"
                className="h-64 w-full object-cover object-center sm:h-80 lg:h-[26rem]"
                loading="eager"
                decoding="async"
              />
            </div>

            <div className="absolute -bottom-6 left-5 rounded-2xl border border-slate-200/70 bg-white px-5 py-3 shadow-soft">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-600">
                Sejak
              </p>
              <p className="text-xl font-semibold leading-tight text-ink-800">2024</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 pb-16 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="h-full">
              <article className="group flex h-full flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h2 className="text-base font-semibold leading-snug text-ink-800">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
