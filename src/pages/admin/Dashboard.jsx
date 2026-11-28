import { useState } from "react";
import { signOut } from "../../lib/adminApi";
import { useContent } from "../../context/ContentContext";
import { Btn } from "./AdminUI";
import SettingsEditor from "./editors/SettingsEditor";
import ListEditor from "./editors/ListEditor";
import PengurusEditor from "./editors/PengurusEditor";
import DokumentasiEditor from "./editors/DokumentasiEditor";
import TestimonialsEditor from "./editors/TestimonialsEditor";
import ContactEditor from "./editors/ContactEditor";

const sections = [
  { id: "settings", label: "Pengaturan Umum" },
  { id: "misi", label: "Misi" },
  { id: "tujuan", label: "Tujuan" },
  { id: "stats", label: "Statistik" },
  { id: "highlights", label: "Highlight" },
  { id: "programs", label: "Program" },
  { id: "pengurus", label: "Pengurus" },
  { id: "dokumentasi", label: "Dokumentasi" },
  { id: "testimonials", label: "Pendapat" },
  { id: "schedule", label: "Jadwal" },
  { id: "contact", label: "Kontak" },
];

export default function Dashboard({ session }) {
  const [active, setActive] = useState("settings");
  const { refresh } = useContent();

  const renderEditor = () => {
    switch (active) {
      case "settings":
        return <SettingsEditor onSaved={refresh} />;
      case "misi":
        return <ListEditor table="misi_items" title="Misi" fields={[{ key: "content", label: "Isi misi", type: "textarea" }]} onSaved={refresh} />;
      case "tujuan":
        return <ListEditor table="tujuan_items" title="Tujuan" fields={[{ key: "content", label: "Isi tujuan", type: "textarea" }]} onSaved={refresh} />;
      case "stats":
        return <ListEditor table="stats" title="Statistik Anak Asuh" fields={[{ key: "value", label: "Angka" }, { key: "label", label: "Label" }]} onSaved={refresh} />;
      case "highlights":
        return <ListEditor table="highlights" title="Highlight Layanan" fields={[{ key: "icon", label: "Icon", hint: "book/users/shield/heart/wallet/sparkles/activity/stethoscope" }, { key: "title", label: "Judul" }, { key: "body", label: "Deskripsi", type: "textarea" }]} onSaved={refresh} />;
      case "programs":
        return <ListEditor table="programs" title="Program" fields={[{ key: "icon", label: "Icon", hint: "book/wallet/sparkles/activity/stethoscope/heart" }, { key: "title", label: "Judul" }, { key: "body", label: "Deskripsi", type: "textarea" }]} onSaved={refresh} />;
      case "pengurus":
        return <PengurusEditor onSaved={refresh} />;
      case "dokumentasi":
        return <DokumentasiEditor onSaved={refresh} />;
      case "testimonials":
        return <TestimonialsEditor onSaved={refresh} />;
      case "schedule":
        return <ListEditor table="schedule" title="Jadwal Buka" fields={[{ key: "day", label: "Hari" }, { key: "hours", label: "Jam" }, { key: "is_open", label: "Buka?", type: "checkbox" }]} onSaved={refresh} />;
      case "contact":
        return <ContactEditor onSaved={refresh} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-mist">
      <header className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Admin LKSA</p>
            <h1 className="text-lg font-semibold text-ink-800">Kelola Konten Website</h1>
            <p className="text-xs text-slate-500">{session.user.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noreferrer" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-slate-50">
              Lihat Web
            </a>
            <Btn variant="outline" onClick={() => signOut()}>Keluar</Btn>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[240px_1fr]">
        <aside className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-soft">
          <nav className="flex flex-col gap-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                  active === s.id ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </aside>

        <main>{renderEditor()}</main>
      </div>
    </div>
  );
}
