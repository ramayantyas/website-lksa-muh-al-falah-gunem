import { useEffect, useState } from "react";
import { fetchSettings, saveSettings } from "../../../lib/adminApi";
import { Alert, Btn, Card, Field, Input, Textarea } from "../AdminUI";

const keys = [
  "address_label", "address_value", "address_href",
  "phone_label", "phone_value", "phone_href",
  "email_label", "email_value", "email_href",
  "maps_embed",
];

export default function ContactEditor({ onSaved }) {
  const [form, setForm] = useState(Object.fromEntries(keys.map((k) => [k, ""])));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchSettings();
        if (data) {
          const next = {};
          keys.forEach((k) => (next[k] = data[k] || ""));
          setForm(next);
        }
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    })();
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const doSave = async () => {
    setSaving(true); setError(""); setOk("");
    try {
      await saveSettings(form);
      setOk("Kontak berhasil disimpan.");
      onSaved?.();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); setConfirm(false); }
  };

  if (loading) return <Card title="Kontak"><p className="text-sm text-slate-500">Memuat...</p></Card>;

  return (
    <Card title="Kontak" actions={<Btn onClick={() => setConfirm(true)}>Simpan</Btn>}>
      {error ? <div className="mb-4"><Alert>{error}</Alert></div> : null}
      {ok ? <div className="mb-4"><Alert type="success">{ok}</Alert></div> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Label Alamat"><Input value={form.address_label} onChange={(e) => set("address_label", e.target.value)} /></Field>
        <Field label="Link Alamat"><Input value={form.address_href} onChange={(e) => set("address_href", e.target.value)} /></Field>
      </div>
      <div className="mt-4"><Field label="Alamat"><Textarea rows={2} value={form.address_value} onChange={(e) => set("address_value", e.target.value)} /></Field></div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Field label="Label Telepon"><Input value={form.phone_label} onChange={(e) => set("phone_label", e.target.value)} /></Field>
        <Field label="Nomor Telepon"><Input value={form.phone_value} onChange={(e) => set("phone_value", e.target.value)} /></Field>
        <Field label="Link WhatsApp" hint="Kolom ini full width di bawah"><Input value={form.phone_href} onChange={(e) => set("phone_href", e.target.value)} /></Field>
        <Field label="Label Email"><Input value={form.email_label} onChange={(e) => set("email_label", e.target.value)} /></Field>
        <Field label="Email"><Input value={form.email_value} onChange={(e) => set("email_value", e.target.value)} /></Field>
        <Field label="Link Email"><Input value={form.email_href} onChange={(e) => set("email_href", e.target.value)} /></Field>
      </div>
      <div className="mt-4"><Field label="Google Maps Embed URL"><Textarea rows={3} value={form.maps_embed} onChange={(e) => set("maps_embed", e.target.value)} /></Field></div>

      {confirm ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-800/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lift">
            <h4 className="text-base font-semibold text-ink-800">Konfirmasi Simpan</h4>
            <p className="mt-2 text-sm text-slate-600">Simpan perubahan kontak?</p>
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
