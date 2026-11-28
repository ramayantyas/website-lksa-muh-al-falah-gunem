import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";
import { useContent } from "../context/ContentContext";

export default function Comment() {
  const { content } = useContent();
  const { testimonials } = content;

  return (
    <Section id="comment" tone="white">
      <SectionHeading
        eyebrow="Pendapat"
        title="Kata para donatur"
        description="Kami sangat menghargai dukungan para donatur dalam mendukung LKSA Al-Falah Gunem. Berikut beberapa pendapat dari mereka yang telah memberikan kontribusi yang berarti."
      />

      <div className="mx-auto grid max-w-3xl gap-5">
        {testimonials.map((item) => (
          <figure
            key={item.id || item.name}
            className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-mist p-7 sm:p-10"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 right-6 select-none text-[7rem] font-bold leading-none text-brand-100"
            >
              &rdquo;
            </span>

            <Icon name="quote" className="h-7 w-7 text-brand-500" />

            <blockquote className="relative mt-4 text-base leading-relaxed text-ink-800 sm:text-lg">
              &ldquo;{item.quote}&rdquo;
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-sm font-semibold text-white">
                {item.name.charAt(0)}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink-800">{item.name}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
