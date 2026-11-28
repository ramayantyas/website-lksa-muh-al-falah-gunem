import { supabase, supabaseConfigured } from "./supabase";

function ensureClient() {
  if (!supabaseConfigured) throw new Error("Supabase belum dikonfigurasi. Isi .env.local dulu.");
  return supabase;
}

export async function getSession() {
  const sb = ensureClient();
  const { data, error } = await sb.auth.getSession();
  if (error) throw error;
  return data.session;
}

export async function signIn(email, password) {
  const sb = ensureClient();
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const sb = ensureClient();
  const { error } = await sb.auth.signOut();
  if (error) throw error;
}

export function onAuthChange(callback) {
  if (!supabaseConfigured) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
  return () => data.subscription.unsubscribe();
}

export async function fetchTable(table, orderBy = "sort_order") {
  const sb = ensureClient();
  let q = sb.from(table).select("*");
  if (orderBy) q = q.order(orderBy, { ascending: true });
  const { data, error } = await q;
  if (error) throw error;
  return data || [];
}

export async function fetchSettings() {
  const sb = ensureClient();
  const { data, error } = await sb.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveSettings(payload) {
  const sb = ensureClient();
  const { data, error } = await sb
    .from("site_settings")
    .upsert({ id: 1, ...payload })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function insertRow(table, payload) {
  const sb = ensureClient();
  const { data, error } = await sb.from(table).insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function updateRow(table, id, payload) {
  const sb = ensureClient();
  const { data, error } = await sb.from(table).update(payload).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteRow(table, id) {
  const sb = ensureClient();
  const { error } = await sb.from(table).delete().eq("id", id);
  if (error) throw error;
}

export async function uploadImage(file, folder) {
  const sb = ensureClient();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = `${folder}/${name}`;
  const { error } = await sb.storage.from("content-images").upload(path, file, { upsert: false });
  if (error) throw error;
  const { data } = sb.storage.from("content-images").getPublicUrl(path);
  return data.publicUrl;
}
