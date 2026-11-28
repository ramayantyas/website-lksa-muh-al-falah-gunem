import { useEffect, useState } from "react";
import { fetchTable, insertRow, updateRow, deleteRow, uploadImage } from "../../../lib/adminApi";
import { Alert, Btn, Card, Field, Input, Textarea } from "../AdminUI";

const empty = { title: "", date_text: "", place: "", body: "", image_url: "", image_alt: "", sort_order: 0, is_active: true };

export default function DokumentasiEditor({ onSaved }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [confirm, setConfirm] = useState(null);

  const load = async () => {
    setLoading(true);
    try { setRows(await fetchTable("dokumentasi")); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const startEdit = (r) => { setEditing(r.id); setForm({ title: r.title, date_text: r.date_text, place: r.place, body: r.body, image_url: r.image_url || "", image_alt: r.image_alt || "", sort_order: r.sort_order ?? 0, is_active: r.is_active !== false }); setOk(""); setError(""); };
  const startAdd = () => { setEditing("new"); setForm({ ...empty, sort_order: rows.length + 1 }); setOk(""); setError(""); };
  const cancel = () => { setEditing(null); setForm(empty); };

  const onImage = async (file) => {
    if (!file) return;
    try {
      const url = await uploadImage(file, "dokumentasi");
      setForm((f) => ({ ...f, image_url: url }));
      setOk("Foto diupload. Klik Simpan untuk menerapkan.");
    } catch (err) { setError(err.message); }
  };

  const doSave = async () => {
    setSaving(true); setError(""); setOk("");
    try {
      const payload = { ...form, sort_order: Number(form.sort_order) || 0 };
      if (editing === "new") await insertRow("dokumentasi", payload);
      else await updateRow("dokumentasi", editing, payload);
      await load(); setEditing(null); setOk("Data berhasil disimpan."); onSaved?.();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); setConfirm(null); }
  };

  const doDelete = async (id) => {
    setSaving(true); setError("");
    try { await deleteRow("dokumentasi", id); await load(); setOk("Data berhasil dihapus."); onSaved?.(); }
    catch (err) { setError(err.message); }
    finally { setSaving(false); setConfirm(null); }
  };

  return (
    <Card title="Dokumentasi" actions={<Btn onClick={startAdd}>Tambah</Btn>}>
      {error ? <div className="mb-4"><Alert>{error}</Alert></div> : null}
      {ok ? <div className="mb-4"><Alert type="success">{ok}</Alert></div> : null}
      {loading ? <p className="text-sm text-slate-500">Memuat...</p> : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
              {r.image_url ? <img src={r.image_url} alt="" className="h-16 w-24 rounded-lg object-cover bg-slate-100" /> : <div className="h-16 w-24 rounded-lg bg-slate-100" />}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink-800">{r.title}</p>
                <p className="text-xs text-slate-500">{r.date_text} • {r.place}</p>
              </div>
              <div className="flex gap-2">
                <Btn variant="outline" onClick={() => startEdit(r)}>Edit</Btn>
                <Btn variant="danger" onClick={() => setConfirm({ type: "delete", id: r.id })}>Hapus</Btn>
              </div>
            </div>
          ))}
          {!rows.length ? <p className="text-sm text-slate-500">Belum ada data.</p> : null}
        </div>
      )}

      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-800/40 px-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-lift">
            <h3 className="text-lg font-semibold text-ink-800">{editing === "new" ? "Tambah" : "Edit"} Dokumentasi</h3>
            <div className="mt-5 space-y-4">
              <Field label="Judul"><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Tanggal (teks)"><Input value={form.date_text} onChange={(e) => setForm({ ...form, date_text: e.target.value })} placeholder="Ahad, 14/07/2024" /></Field>
                <Field label="Tempat"><Input value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} /></Field>
              </div>
              <Field label="Deskripsi"><Textarea rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} /></Field>
              <Field label="Foto (URL)">
                <Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
                <input type="file" accept="image/*" className="mt-2 text-sm" onChange={(e) => onImage(e.target.files?.[0])} />
                {form.image_url ? <img src={form.image_url} alt="Preview" className="mt-2 h-40 w-full max-w-sm rounded-xl object-cover" /> : null}
              </Field>
              <Field label="Alt Foto"><Input value={form.image_alt} onChange={(e) => setForm({ ...form, image_alt: e.target.value })} /></Field>
              <Field label="Urutan"><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} /></Field>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Aktif</label>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Btn variant="outline" onClick={cancel}>Batal</Btn>
              <Btn onClick={() => setConfirm({ type: "save" })}>Simpan</Btn>
            </div>
          </div>
        </div>
      ) : null}

      {confirm ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-800/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lift">
            <h4 className="text-base font-semibold text-ink-800">Konfirmasi</h4>
            <p className="mt-2 text-sm text-slate-600">{confirm.type === "delete" ? "Yakin hapus dokumentasi ini?" : "Simpan perubahan dokumentasi?"}</p>
            <div className="mt-5 flex justify-end gap-2">
              <Btn variant="outline" onClick={() => setConfirm(null)}>Batal</Btn>
              <Btn variant={confirm.type === "delete" ? "danger" : "primary"} disabled={saving} onClick={() => confirm.type === "delete" ? doDelete(confirm.id) : doSave()}>{saving ? "Proses..." : "Ya, lanjut"}</Btn>
            </div>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
