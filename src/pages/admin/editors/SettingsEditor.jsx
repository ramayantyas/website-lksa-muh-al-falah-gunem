import { useEffect, useState } from "react";
import { fetchSettings, saveSettings, uploadImage } from "../../../lib/adminApi";
import { Alert, Btn, Card, Field, Input, Textarea } from "../AdminUI";

const defaults = {
  site_name: "", hero_eyebrow: "", hero_title: "", hero_highlight: "", hero_title_suffix: "",
  hero_description: "", hero_location: "", hero_since: "", hero_image_url: "",
  about_summary: "", about_building: "", about_purpose: "", about_image_url: "", about_image_alt: "",
  visi: "", footer_description: "",
};

export default function SettingsEditor({ onSaved }) {
  const [form, setForm] = useState(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchSettings();
        if (data) setForm({ ...defaults, ...data });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onImage = async (key, file) => {
    if (!file) return;
    setError("");
    try {
      const url = await uploadImage(file, "settings");
      set(key, url);
      setOk("Gambar berhasil diupload. Klik Simpan untuk menerapkan.");
    } catch (err) {
      setError(err.message);
    }
  };

  const doSave = async () => {
    setSaving(true); setError(""); setOk("");
    try {
      const payload = { ...form };
      delete payload.id; delete payload.created_at; delete payload.updated_at;
      await saveSettings(payload);
      setOk("Pengaturan berhasil disimpan.");
      onSaved?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false); setConfirm(false);
    }
  };

  if (loading) return <Card title="Pengaturan Umum"><p className="text-sm text-slate-500">Memuat...</p></Card>;

  return (
    <Card title="Pengaturan Umum" actions={<Btn onClick={() => setConfirm(true)}>Simpan</Btn>}>
      {error ? <div className="mb-4"><Alert>{error}</Alert></div> : null}
      {ok ? <div className="mb-4"><Alert type="success">{ok}</Alert></div> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nama Site"><Input value={form.site_name} onChange={(e) => set("site_name", e.target.value)} /></Field>
        <Field label="Eyebrow Hero"><Input value={form.hero_eyebrow} onChange={(e) => set("hero_eyebrow", e.target.value)} /></Field>
        <Field label="Judul Hero"><Input value={form.hero_title} onChange={(e) => set("hero_title", e.target.value)} /></Field>
        <Field label="Highlight Hero"><Input value={form.hero_highlight} onChange={(e) => set("hero_highlight", e.target.value)} /></Field>
        <Field label="Suffix Hero"><Input value={form.hero_title_suffix} onChange={(e) => set("hero_title_suffix", e.target.value)} /></Field>
        <Field label="Lokasi Hero"><Input value={form.hero_location} onChange={(e) => set("hero_location", e.target.value)} /></Field>
        <Field label="Teks Sejak"><Input value={form.hero_since} onChange={(e) => set("hero_since", e.target.value)} /></Field>
        <Field label="Foto Hero (URL)" hint="Upload gambar atau isi URL">
          <Input value={form.hero_image_url} onChange={(e) => set("hero_image_url", e.target.value)} />
          <input type="file" accept="image/*" className="mt-2 text-sm" onChange={(e) => onImage("hero_image_url", e.target.files?.[0])} />
        </Field>
      </div>

      <div className="mt-4 space-y-4">
        <Field label="Deskripsi Hero"><Textarea rows={3} value={form.hero_description} onChange={(e) => set("hero_description", e.target.value)} /></Field>
        <Field label="Ringkasan About"><Textarea rows={3} value={form.about_summary} onChange={(e) => set("about_summary", e.target.value)} /></Field>
        <Field label="Gedung About"><Textarea rows={2} value={form.about_building} onChange={(e) => set("about_building", e.target.value)} /></Field>
        <Field label="Tujuan Awal About"><Textarea rows={2} value={form.about_purpose} onChange={(e) => set("about_purpose", e.target.value)} /></Field>
        <Field label="Foto About (URL)">
          <Input value={form.about_image_url} onChange={(e) => set("about_image_url", e.target.value)} />
          <input type="file" accept="image/*" className="mt-2 text-sm" onChange={(e) => onImage("about_image_url", e.target.files?.[0])} />
        </Field>
        <Field label="Alt Foto About"><Input value={form.about_image_alt} onChange={(e) => set("about_image_alt", e.target.value)} /></Field>
        <Field label="Visi"><Textarea rows={3} value={form.visi} onChange={(e) => set("visi", e.target.value)} /></Field>
        <Field label="Deskripsi Footer"><Textarea rows={2} value={form.footer_description} onChange={(e) => set("footer_description", e.target.value)} /></Field>
      </div>

      {confirm ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-800/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lift">
            <h4 className="text-base font-semibold text-ink-800">Konfirmasi Simpan</h4>
            <p className="mt-2 text-sm text-slate-600">Simpan perubahan pengaturan umum?</p>
            <div className="mt-5 flex justify-end gap-2">
              <Btn variant="outline" onClick={() => setConfirm(false)}>Batal</Btn>
              <Btn disabled={saving} onClick={doSave}>{saving ? "Menyimpan..." : "Ya, simpan"}</Btn>
            </div>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
