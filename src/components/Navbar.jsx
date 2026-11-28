import { useEffect, useState } from "react";
import mark from "../assets/img/lksa-logo.png";
import Button from "./Button";
import Icon from "./ui/Icon";
import useActiveSection from "../hooks/useActiveSection";
import { nav, navIds } from "../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(navIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-slate-200/70 bg-white/90 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="LKSA Muhammadiyah Al-Falah Gunem, kembali ke beranda"
        >
          <img src={mark} alt="" className="h-9 w-9" />
          <span className="hidden text-sm font-semibold leading-tight text-ink-800 sm:block">
            LKSA <span className="text-brand-600">Al-Falah</span> Gunem
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-50 text-brand-600"
                    : "text-slate-600 hover:text-ink-800"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Button href="#contact" size="sm">
            Hubungi Kami
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu navigasi"
          aria-expanded={open}
          aria-controls="menu-mobile"
          className="shrink-0 rounded-full p-2 text-ink-800 transition hover:bg-brand-50 lg:hidden"
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </div>

      {open ? (
        <div id="menu-mobile" className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu navigasi"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-ink-800/40 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col bg-white p-5 shadow-lift">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src={mark} alt="" className="h-9 w-9" />
                <span className="text-sm font-semibold leading-tight text-ink-800">
                  LKSA <span className="text-brand-600">Al-Falah</span> Gunem
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu navigasi"
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1" aria-label="Navigasi seluler">
              {nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? "bg-brand-50 text-brand-600"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-auto pt-6">
              <Button
                href="#contact"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Hubungi Kami
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
