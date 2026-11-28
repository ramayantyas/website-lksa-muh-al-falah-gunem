import { supabase, supabaseConfigured } from "./supabase";
import * as defaults from "../data/site";

function byOrder(a, b) {
  return (a.sort_order ?? 0) - (b.sort_order ?? 0);
}

function activeRows(rows) {
  return (rows || []).filter((r) => r.is_active !== false).sort(byOrder);
}

function mapMisi(rows) {
  const items = activeRows(rows);
  return items.length ? items.map((r) => r.content) : defaults.misi;
}

function mapTujuan(rows) {
  const items = activeRows(rows);
  return items.length ? items.map((r) => r.content) : defaults.tujuan;
}

function mapStats(rows) {
  const items = activeRows(rows);
  return items.length
    ? items.map((r) => ({ id: r.id, value: r.value, label: r.label }))
    : defaults.stats;
}

function mapHighlights(rows) {
  const items = activeRows(rows);
  return items.length
    ? items.map((r) => ({ id: r.id, icon: r.icon, title: r.title, body: r.body }))
    : defaults.highlights;
}

function mapPrograms(rows) {
  const items = activeRows(rows);
  return items.length
    ? items.map((r) => ({ id: r.id, icon: r.icon, title: r.title, body: r.body }))
    : defaults.programs;
}

function mapPengurus(rows) {
  const items = activeRows(rows);
  return items.length
    ? items.map((r) => ({
        id: r.id,
        name: r.name,
        role: r.role,
        photo: r.photo_url || defaults.pengurusPhotoFallback,
      }))
    : defaults.pengurus;
}

function mapDokumentasi(rows) {
  const items = activeRows(rows);
  return items.length
    ? items.map((r) => ({
        id: r.id,
        title: r.title,
        date: r.date_text,
        place: r.place,
        body: r.body,
        image: r.image_url || defaults.dokumentasiImageFallback,
        alt: r.image_alt || r.title,
      }))
    : defaults.documentation;
}

function mapTestimonials(rows) {
  const items = activeRows(rows);
  return items.length
    ? items.map((r) => ({ id: r.id, name: r.name, role: r.role, quote: r.quote }))
    : defaults.testimonials;
}

function mapSchedule(rows) {
  const items = activeRows(rows);
  return items.length
    ? items.map((r) => ({
        id: r.id,
        day: r.day,
        hours: r.hours,
        open: !!r.is_open,
      }))
    : defaults.schedule;
}

function mapSettings(row) {
  const s = row || {};
  return {
    siteName: s.site_name || defaults.siteName,
    hero: {
      eyebrow: s.hero_eyebrow || defaults.hero.eyebrow,
      title: s.hero_title || defaults.hero.title,
      highlight: s.hero_highlight || defaults.hero.highlight,
      titleSuffix: s.hero_title_suffix || defaults.hero.titleSuffix,
      description: s.hero_description || defaults.hero.description,
      location: s.hero_location || defaults.hero.location,
      since: s.hero_since || defaults.hero.since,
      image: s.hero_image_url || defaults.hero.image,
      imageAlt: defaults.hero.imageAlt,
    },
    profile: {
      image: s.about_image_url || defaults.profile.image,
      alt: s.about_image_alt || defaults.profile.alt,
      summary: s.about_summary || defaults.profile.summary,
      building: s.about_building || defaults.profile.building,
      purpose: s.about_purpose || defaults.profile.purpose,
    },
    visi: s.visi || defaults.visi,
    footerDescription: s.footer_description || defaults.footerDescription,
    contact: {
      address: {
        label: s.address_label || defaults.contact.address.label,
        value: s.address_value || defaults.contact.address.value,
        href: s.address_href || defaults.contact.address.href,
      },
      phone: {
        label: s.phone_label || defaults.contact.phone.label,
        value: s.phone_value || defaults.contact.phone.value,
        href: s.phone_href || defaults.contact.phone.href,
      },
      email: {
        label: s.email_label || defaults.contact.email.label,
        value: s.email_value || defaults.contact.email.value,
        href: s.email_href || defaults.contact.email.href,
      },
      mapsEmbed: s.maps_embed || defaults.contact.mapsEmbed,
    },
  };
}

export async function fetchPublicContent() {
  if (!supabaseConfigured) {
    return defaults.getDefaultContent();
  }

  const tables = [
    "site_settings",
    "misi_items",
    "tujuan_items",
    "stats",
    "highlights",
    "programs",
    "pengurus",
    "dokumentasi",
    "testimonials",
    "schedule",
  ];

  const results = await Promise.all(
    tables.map((table) => supabase.from(table).select("*"))
  );

  const hasError = results.some((r) => r.error);
  if (hasError) {
    return defaults.getDefaultContent();
  }

  const [
    settingsRes,
    misiRes,
    tujuanRes,
    statsRes,
    highlightsRes,
    programsRes,
    pengurusRes,
    dokumentasiRes,
    testimonialsRes,
    scheduleRes,
  ] = results;

  const settings = mapSettings((settingsRes.data || [])[0]);

  return {
    siteName: settings.siteName,
    hero: settings.hero,
    profile: settings.profile,
    visi: settings.visi,
    footerDescription: settings.footerDescription,
    contact: settings.contact,
    misi: mapMisi(misiRes.data),
    tujuan: mapTujuan(tujuanRes.data),
    stats: mapStats(statsRes.data),
    highlights: mapHighlights(highlightsRes.data),
    programs: mapPrograms(programsRes.data),
    pengurus: mapPengurus(pengurusRes.data),
    documentation: mapDokumentasi(dokumentasiRes.data),
    testimonials: mapTestimonials(testimonialsRes.data),
    schedule: mapSchedule(scheduleRes.data),
  };
}

export async function uploadContentImage(file, folder = "uploads") {
  if (!supabaseConfigured) throw new Error("Supabase belum dikonfigurasi");
  const ext = file.name.split(".").pop() || "jpg";
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = `${folder}/${safeName}`;
  const { error } = await supabase.storage
    .from("content-images")
    .upload(path, file, { upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("content-images").getPublicUrl(path);
  return data.publicUrl;
}
