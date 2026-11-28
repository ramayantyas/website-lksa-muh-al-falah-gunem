import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";
import { useContent } from "../context/ContentContext";

export default function Program() {
  const { content } = useContent();
  const { programs } = content;

  return (
    <Section id="program" tone="white">
      <SectionHeading
        eyebrow="Program"
        title="Kegiatan yang sudah direalisasikan"
        description="Rangkaian program yang berjalan untuk menopang kebutuhan pendidikan, spiritual, kesehatan, dan kebersamaan anak asuh."
      />

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((item, index) => (
          <Reveal key={item.id || item.title} delay={index * 70} className="h-full">
            <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift sm:p-7">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold tracking-[0.14em] text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-5 text-base font-semibold leading-snug text-ink-800">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </article>
          </Reveal>
        ))}

        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-brand-50 p-6 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
              Dukung Program
            </p>
            <h3 className="mt-3 text-base font-semibold leading-snug text-ink-800">
              Ingin ikut serta dalam salah satu program?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Hubungi pengurus untuk informasi donasi, kerja sama, atau
              pendampingan anak asuh.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
          >
            Hubungi pengurus
            <Icon name="arrowRight" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </Section>
  );
}
