import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";
import { useContent } from "../context/ContentContext";

function NumberedList({ items }) {
  return (
    <ol className="mt-5 space-y-4">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600">
            {index + 1}
          </span>
          <p className="text-sm leading-relaxed text-slate-600">{item}</p>
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  const { content } = useContent();
  const { profile, visi, misi, tujuan, pengurus } = content;

  return (
    <Section id="about" tone="mist">
      <SectionHeading
        eyebrow="Tentang Kami"
        title="Mengenal LKSA Al-Falah Gunem"
        description="Lembaga kesejahteraan sosial anak yang tumbuh dari kepedulian warga Muhammadiyah Gunem terhadap masa depan anak yatim, piatu, dan dhuafa."
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft lg:sticky lg:top-24">
            <img
              src={profile.image}
              alt={profile.alt}
              className="aspect-[2/1] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="border-t border-slate-100 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
                Berdiri sejak
              </p>
              <p className="mt-1 text-base font-semibold text-ink-800">
                21 Januari 2024 &middot; 9 Rajab 1445 H
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {profile.summary}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {profile.building}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {profile.purpose}
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-brand-200/70 bg-white p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Icon name="graduation" className="h-5 w-5" />
          </span>
          <h3 className="text-lg font-semibold text-ink-800">Visi</h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{visi}</p>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft sm:p-8">
          <h3 className="text-lg font-semibold text-ink-800">Misi</h3>
          <NumberedList items={misi} />
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft sm:p-8">
          <h3 className="text-lg font-semibold text-ink-800">Tujuan</h3>
          <NumberedList items={tujuan} />
        </div>
      </div>

      <div className="mt-16">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            Struktur
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink-800 sm:text-3xl">
            Pengurus LKSA Al-Falah
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pengurus.map((person, index) => (
            <Reveal key={person.id || person.name} delay={index * 60} className="h-full">
              <article className="flex h-full flex-col items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                <img
                  src={person.photo}
                  alt={`Foto ${person.name}`}
                  className="h-20 w-20 rounded-full bg-brand-50 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h4 className="text-sm font-semibold leading-snug text-ink-800">
                    {person.name}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">{person.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
