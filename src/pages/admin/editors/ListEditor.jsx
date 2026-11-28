import { useEffect, useState } from "react";
import { fetchTable, insertRow, updateRow, deleteRow } from "../../../lib/adminApi";
import { Alert, Btn, Card, Field, Input, Textarea } from "../AdminUI";

function emptyForm(fields) {
  const obj = { is_active: true, sort_order: 0 };
  fields.forEach((f) => {
    obj[f.key] = f.type === "checkbox" ? true : "";
  });
  return obj;
}

export default function ListEditor({ table, title, fields, onSaved }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm(fields));
  const [confirm, setConfirm] = useState(null);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchTable(table);
      setRows(data);
    } catch (err) {
      setError(err.message || "Gagal memuat data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [table]);

  const startAdd = () => {
    setEditing("new");
    setForm({ ...emptyForm(fields), sort_order: rows.length + 1 });
    setOk("");
    setError("");
  };

  const startEdit = (row) => {
    setEditing(row.id);
    const f = { is_active: row.is_active !== false, sort_order: row.sort_order ?? 0 };
    fields.forEach((field) => {
      f[field.key] = row[field.key] ?? (field.type === "checkbox" ? false : "");
    });
    setForm(f);
    setOk("");
    setError("");
  };

  const cancel = () => {
    setEditing(null);
    setForm(emptyForm(fields));
  };

  const doSave = async () => {
    setSaving(true);
    setError("");
    setOk("");
    try {
      const payload = { ...form, sort_order: Number(form.sort_order) || 0 };
      if (editing === "new") {
        await insertRow(table, payload);
      } else {
        await updateRow(table, editing, payload);
      }
      await load();
      setEditing(null);
      setOk("Data berhasil disimpan.");
      onSaved?.();
    } catch (err) {
      setError(err.message || "Gagal menyimpan.");
    } finally {
      setSaving(false);
      setConfirm(null);
    }
  };

  const doDelete = async (id) => {
    setSaving(true);
    setError("");
    try {
      await deleteRow(table, id);
      await load();
      setOk("Data berhasil dihapus.");
      onSaved?.();
    } catch (err) {
      setError(err.message || "Gagal menghapus.");
    } finally {
      setSaving(false);
      setConfirm(null);
    }
  };

  return (
    <Card
      title={title}
      actions={<Btn onClick={startAdd}>Tambah</Btn>}
    >
      {error ? <div className="mb-4"><Alert>{error}</Alert></div> : null}
      {ok ? <div className="mb-4"><Alert type="success">{ok}</Alert></div> : null}

      {loading ? (
        <p className="text-sm text-slate-500">Memuat...</p>
      ) : (
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink-800">
                    {fields[0] ? String(row[fields[0].key] ?? "") : row.id}
                  </p>
                  {fields[1] ? (
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                      {String(row[fields[1].key] ?? "")}
                    </p>
                  ) : null}
                  <p className="mt-1 text-xs text-slate-400">Urutan: {row.sort_order} {row.is_active === false ? "• Nonaktif" : ""}</p>
                </div>
                <div className="flex gap-2">
                  <Btn variant="outline" onClick={() => startEdit(row)}>Edit</Btn>
                  <Btn variant="danger" onClick={() => setConfirm({ type: "delete", id: row.id })}>Hapus</Btn>
                </div>
              </div>
            </div>
          ))}
          {!rows.length ? <p className="text-sm text-slate-500">Belum ada data.</p> : null}
        </div>
      )}

      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-800/40 px-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-lift">
            <h3 className="text-lg font-semibold text-ink-800">{editing === "new" ? "Tambah" : "Edit"} {title}</h3>
            <div className="mt-5 space-y-4">
              {fields.map((field) => (
                <Field key={field.key} label={field.label} hint={field.hint}>
                  {field.type === "textarea" ? (
                    <Textarea rows={4} value={form[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} />
                  ) : field.type === "checkbox" ? (
                    <input type="checkbox" checked={!!form[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.checked })} className="h-4 w-4" />
                  ) : (
                    <Input value={form[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} />
                  )}
                </Field>
              ))}
              <Field label="Urutan">
                <Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
              </Field>
              <Field label="Aktif">
                <input type="checkbox" checked={!!form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="h-4 w-4" />
              </Field>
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
            <p className="mt-2 text-sm text-slate-600">
              {confirm.type === "delete" ? "Yakin hapus data ini?" : "Simpan perubahan ini?"}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Btn variant="outline" onClick={() => setConfirm(null)}>Batal</Btn>
              <Btn variant={confirm.type === "delete" ? "danger" : "primary"} disabled={saving} onClick={() => (confirm.type === "delete" ? doDelete(confirm.id) : doSave())}>
                {saving ? "Proses..." : "Ya, lanjut"}
              </Btn>
            </div>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
