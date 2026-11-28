import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Button from "./Button";
import Icon from "./ui/Icon";
import { useContent } from "../context/ContentContext";

export default function Contact() {
  const { content } = useContent();
  const { contact, schedule } = content;
  const items = [
    { icon: "mapPin", ...contact.address },
    { icon: "whatsapp", ...contact.phone },
    { icon: "mail", ...contact.email },
  ];

  return (
    <Section id="contact" tone="mist">
      <SectionHeading
        eyebrow="Kontak"
        title="Hubungi LKSA Al-Falah Gunem"
        description="Jika Anda memiliki pertanyaan, ingin memberikan donasi, atau membutuhkan informasi lebih lanjut tentang program-program kami, silakan hubungi kami melalui salah satu cara di bawah ini."
      />

      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-4 lg:col-span-5">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-sm font-medium leading-relaxed text-ink-800">
                  {item.value}
                </p>
              </div>
            </a>
          ))}

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
            <div className="flex items-center gap-2">
              <Icon name="clock" className="h-4 w-4 text-brand-500" />
              <h3 className="text-sm font-semibold text-ink-800">Jadwal Buka</h3>
            </div>

            <ul className="mt-4 divide-y divide-slate-100">
              {schedule.map((row) => (
                <li
                  key={row.id || row.day}
                  className="flex items-center justify-between gap-3 py-2 text-sm"
                >
                  <span className="text-slate-600">{row.day}</span>
                  <span
                    className={
                      row.open
                        ? "font-medium text-ink-800"
                        : "rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700"
                    }
                  >
                    {row.hours}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <Button
                href={contact.phone.href}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="w-full"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                Chat lewat WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white lg:col-span-7">
          <iframe
            title="Peta lokasi LKSA Muhammadiyah Al-Falah Gunem"
            src={contact.mapsEmbed}
            className="h-80 w-full border-0 sm:h-96 lg:h-full lg:min-h-[520px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Section>
  );
}
