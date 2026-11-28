import ListEditor from "./ListEditor";

export default function TestimonialsEditor({ onSaved }) {
  return (
    <ListEditor
      table="testimonials"
      title="Pendapat Donatur"
      fields={[
        { key: "name", label: "Nama" },
        { key: "role", label: "Peran / Keterangan" },
        { key: "quote", label: "Isi pendapat", type: "textarea" },
      ]}
      onSaved={onSaved}
    />
  );
}
