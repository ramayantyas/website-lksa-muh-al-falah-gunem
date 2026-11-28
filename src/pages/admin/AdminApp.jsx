import { useEffect, useState } from "react";
import { supabaseConfigured } from "../../lib/supabase";
import { getSession, onAuthChange } from "../../lib/adminApi";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function AdminApp() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!supabaseConfigured) {
      setChecking(false);
      return;
    }

    getSession()
      .then((s) => setSession(s))
      .catch(() => setSession(null))
      .finally(() => setChecking(false));

    const unsub = onAuthChange((s) => setSession(s));
    return unsub;
  }, []);

  if (!supabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist px-4">
        <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
          <h1 className="text-xl font-semibold text-ink-800">Supabase belum dikonfigurasi</h1>
          <p className="mt-3 text-sm text-slate-600">
            Buat file <code className="rounded bg-slate-100 px-1">.env.local</code> dari
            <code className="rounded bg-slate-100 px-1"> .env.example</code>, isi
            <code className="rounded bg-slate-100 px-1"> VITE_SUPABASE_URL</code> dan
            <code className="rounded bg-slate-100 px-1"> VITE_SUPABASE_ANON_KEY</code>, lalu restart dev server.
          </p>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mist text-sm text-slate-500">
        Memeriksa sesi...
      </div>
    );
  }

  if (!session) return <Login />;
  return <Dashboard session={session} />;
}
