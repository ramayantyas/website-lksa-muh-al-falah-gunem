import mark from "../assets/img/lksa-logo.png";
import rays from "../assets/img/rays-logo.png";
import Icon from "./ui/Icon";
import { nav, contact } from "../data/site";

export default function Copyrigth() {
  return (
    <footer className="bg-ink-800 text-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="inline-flex rounded-xl bg-white p-1.5">
                <img src={mark} alt="" className="h-8 w-8" />
              </span>
              <span className="text-sm font-semibold leading-tight text-white">
                LKSA <span className="text-brand-300">Al-Falah</span> Gunem
              </span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-brand-100">
              Lembaga Kesejahteraan Sosial Anak berbasis pesantren di Gunem,
              Rembang. Mendampingi anak yatim, piatu, dan dhuafa agar tumbuh
              mandiri dan berakhlak mulia.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
              Navigasi
            </h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-brand-100 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
              Kontak
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-brand-100">
              <li className="flex gap-2.5">
                <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span className="leading-relaxed">{contact.address.value}</span>
              </li>
              <li>
                <a
                  href={contact.phone.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 transition hover:text-white"
                >
                  <Icon name="whatsapp" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                  {contact.phone.value}
                </a>
              </li>
              <li>
                <a
                  href={contact.email.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 break-words transition hover:text-white"
                >
                  <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                  {contact.email.value}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-xs text-brand-100 sm:text-left">
            &copy; {new Date().getFullYear()} LKSA Muhammadiyah Al-Falah Gunem. All
            rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-brand-100">Designed by</span>
            <span className="inline-flex rounded-md bg-white p-1">
              <img src={rays} alt="Rays" className="h-5 w-auto" loading="lazy" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
