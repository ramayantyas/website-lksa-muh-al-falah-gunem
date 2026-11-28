import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";
import { useContent } from "../context/ContentContext";

export default function Documentation() {
  const { content } = useContent();
  const { documentation } = content;

  return (
    <Section id="documentation" tone="mist">
      <SectionHeading
        eyebrow="Dokumentasi"
        title="Catatan kegiatan LKSA Al-Falah"
        description="Rangkaian foto yang mendokumentasikan berbagai aktivitas dan program yang dilaksanakan di LKSA Muhammadiyah Al-Falah Gunem."
      />

      <div className="grid gap-5">
        {documentation.map((item) => (
          <article
            key={item.id || item.title}
            className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft lg:grid lg:grid-cols-2"
          >
            <img
              src={item.image}
              alt={item.alt || item.title}
              className="h-60 w-full object-cover sm:h-72 lg:h-full"
              loading="lazy"
              decoding="async"
            />

            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
                  <Icon name="calendar" className="h-3.5 w-3.5" />
                  {item.date}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  <Icon name="mapPin" className="h-3.5 w-3.5" />
                  {item.place}
                </span>
              </div>

              <h3 className="text-xl font-semibold leading-snug text-ink-800 sm:text-2xl">
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600">{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
