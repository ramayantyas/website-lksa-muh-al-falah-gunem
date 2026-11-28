import Section from "./ui/Section";
import { useContent } from "../context/ContentContext";

export default function Capacity() {
  const { content } = useContent();
  const { stats } = content;

  return (
    <Section id="capacity" tone="dark" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-8 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl"
      />

      <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
            Anak Asuh
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Yang kami dampingi saat ini
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-brand-100 sm:text-base">
            Setiap anak mendapat pendampingan pendidikan, pembinaan karakter,
            serta dukungan kesejahteraan dan kesehatan selama berada di asuhan
            LKSA Muhammadiyah Al-Falah Gunem.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {stats.map((item) => (
            <div
              key={item.id || item.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="text-4xl font-semibold leading-none text-white sm:text-5xl">
                {item.value}
              </p>
              <p className="mt-3 text-sm text-brand-100">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
