import lksaProfile from "../assets/img/lksa-profile.jpg";
import heroImage from "../assets/img/g-1.jpg";
import g1 from "../assets/img/g-1.jpg";
import ustad from "../assets/img/muslim.png";
import ustadzah from "../assets/img/muslimah.png";

export const siteName = "LKSA Muhammadiyah Al-Falah Gunem";

export const nav = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Tentang" },
  { id: "program", label: "Program" },
  { id: "documentation", label: "Dokumentasi" },
  { id: "comment", label: "Pendapat" },
  { id: "contact", label: "Kontak" },
];

export const navIds = nav.map((item) => item.id);

export const hero = {
  eyebrow: "Lembaga Kesejahteraan Sosial Anak",
  title: "LKSA Muhammadiyah",
  highlight: "Al-Falah",
  titleSuffix: "Gunem",
  description:
    "Lembaga kesejahteraan sosial anak berbasis pesantren di Gunem, Rembang. Kami mendampingi anak yatim, piatu, dan dhuafa agar tumbuh dengan pendidikan, karakter, dan kesehatan yang layak.",
  location: "Gunem, Rembang, Jawa Tengah",
  since: "Berdiri 21 Januari 2024",
  image: heroImage,
  imageAlt: "Ustadz menyampaikan tausiyah di hadapan anak asuh LKSA Muhammadiyah Al-Falah Gunem",
};

export const profile = {
  image: lksaProfile,
  alt: "Gedung dan anak asuh LKSA Muhammadiyah Al-Falah Gunem",
  summary:
    "LKSA Muhammadiyah Al-Falah Gunem didirikan pada tanggal 9 Rajab 1445 H bertepatan dengan 21 Januari 2024 oleh Pimpinan Daerah Muhammadiyah Rembang, H.M. Anshori, S.Pd, dan tokoh Muhammadiyah lain diantaranya H. Rohmat, Drs. H. Hadi Purwaningsih, Ir. H. Widodo, H. Nur Salim, M.Hum, dan Noer Hasan.",
  building:
    "LKSA ini menempati gedung yang diberikan oleh PCM Gunem yang berlokasi satu kompleks Perguruan Pendidikan Muhammadiyah Gunem.",
  purpose:
    "Adapun tujuan awal pendirian LKSA Muhammadiyah Al-Falah Gunem adalah memberikan pelayanan kepada anak asuh dalam menemukan kedudukan fisik mental dan sosial agar memperoleh kesempatan yang luas, tepat dan memadai bagi perkembangan kepribadiannya.",
};

export const visi =
  "Terwujudnya Panti Asuhan sebagai Lembaga Kesejahteraan Sosial Anak yang berbasis pesantren untuk mencetak kader Muhammadiyah yang memiliki Iman dan Taqwa, menguasai IPTEK, Terampil, Mandiri, dan Berakhlak Mulia.";

export const misi = [
  "Menyelenggarakan Panti Asuhan Muhammadiyah dengan berbasis pesantren.",
  "Membekali anak asuh dengan Iman dan Taqwa, IPTEK, keterampilan agar menjadi anak yang sholeh dan mandiri.",
  "Memberikan pelayanan asuhan kepada anak asuh sesuai dengan hak-hak anak dan sistem keberlanjutan layanan asuhan.",
];

export const tujuan = [
  "Menumbuh kembangkan potensi anak asuh agar berkembang secara optimal sesuai dengan bakat dan minat masing-masing.",
  "Memberikan layanan asuhan anak asuh sesuai dengan hak dan kewajiban anak.",
  "Membentuk kader Muhammadiyah yang mempunyai disiplin ilmu tertentu.",
  "Meningkatkan sumber pendanaan untuk penyelenggaraan panti.",
  "Meningkatkan kemampuan pengelolaan panti asuhan secara profesional, transparan dan akuntabel serta berpedoman pada standar pelayanan asuhan anak di lembaga kesejahteraan sosial anak.",
];

export const pengurusPhotoFallback = ustad;

export const pengurus = [
  { name: "Sudiyono, S.Ag", role: "Ketua LKSA", photo: ustad },
  { name: "Surya Atmaja Putra", role: "Sekretaris", photo: ustad },
  { name: "Ipmawati", role: "Tata Usaha", photo: ustadzah },
  { name: "H. Aji Prakosa", role: "Bendahara", photo: ustad },
  { name: "M. Wawan, S.Pd", role: "Bidang Pendidikan", photo: ustad },
  { name: "Dhimas", role: "Bidang Kepengasuhan", photo: ustad },
  { name: "Wahyu Trisyani", role: "Bidang Pembangunan", photo: ustad },
];

export const stats = [
  { value: "17", label: "Yatim & Piatu" },
  { value: "10", label: "Dhuafa" },
];

export const highlights = [
  {
    icon: "book",
    title: "Pendidikan dan Pembinaan",
    body: "Lembaga ini bertujuan untuk memberikan pendidikan dan pembinaan yang berkualitas kepada anak-anak. Melalui berbagai program pendidikan, diharapkan anak-anak dapat mengembangkan potensi mereka dan memperoleh keterampilan yang berguna untuk masa depan.",
  },
  {
    icon: "users",
    title: "Kebutuhan Sosial",
    body: "LKSA Muhammadiyah Al-Falah Gunem didirikan untuk memenuhi kebutuhan anak-anak yang kurang mampu dan membutuhkan perlindungan serta bimbingan. Lembaga ini berkomitmen untuk memberikan perhatian dan bantuan kepada anak-anak yang mungkin mengalami kesulitan dalam kehidupan mereka.",
  },
  {
    icon: "shield",
    title: "Pengembangan Karakter",
    body: "LKSA juga berupaya membangun karakter anak-anak dengan nilai-nilai moral dan etika yang kuat. Ini bertujuan untuk mencetak generasi muda yang tidak hanya cerdas secara intelektual, tetapi juga memiliki integritas dan kepedulian sosial.",
  },
  {
    icon: "heart",
    title: "Kesejahteraan dan Kesehatan",
    body: "Lembaga ini menyediakan berbagai layanan kesejahteraan dan bantuan kesehatan, seperti bantuan berobat, dan dukungan psikologis. Ini penting untuk memastikan bahwa anak-anak tumbuh dengan kondisi fisik dan mental yang baik.",
  },
];

export const programs = [
  {
    icon: "wallet",
    title: "Santunan Bulanan",
    body: "Program ini memberikan bantuan finansial bulanan kepada anak-anak yatim piatu dan dhuafa untuk memenuhi kebutuhan sehari-hari mereka. Tujuannya adalah untuk memastikan mereka mendapatkan dukungan yang konsisten dan berkelanjutan.",
  },
  {
    icon: "book",
    title: "Alat Tulis & Perlengkapan Sekolah",
    body: "Program ini menyediakan alat tulis dan perlengkapan sekolah bagi anak-anak yang membutuhkan. Dengan program ini, diharapkan anak-anak dapat belajar dengan lebih baik tanpa harus khawatir akan kekurangan sarana pendidikan.",
  },
  {
    icon: "sparkles",
    title: "Pengajian dan Doa Bersama",
    body: "Program ini mengadakan kegiatan pengajian dan doa bersama secara rutin. Tujuannya adalah untuk memperkuat nilai-nilai spiritual dan moral anak-anak, serta membangun kebersamaan dan rasa kekeluargaan di antara mereka.",
  },
  {
    icon: "activity",
    title: "Olahraga dan Rekreasi",
    body: "Program ini mengadakan berbagai kegiatan olahraga dan rekreasi untuk anak-anak. Selain untuk menjaga kesehatan fisik, program ini juga bertujuan untuk memberikan kebahagiaan dan keceriaan bagi mereka, serta mempererat ikatan sosial di antara mereka.",
  },
  {
    icon: "stethoscope",
    title: "Penyuluhan Kesehatan",
    body: "Program ini membantu kesehatan dan penyuluhan kesehatan bagi anak-anak. Dengan program ini, diharapkan kesehatan anak-anak selalu terjaga dan mereka mendapatkan pengetahuan yang cukup tentang pentingnya pola hidup sehat.",
  },
];

export const dokumentasiImageFallback = g1;

export const documentation = [
  {
    image: g1,
    alt: "Anak-anak LKSA Al-Falah Gunem mengikuti pengajian dan menerima santunan",
    title: "Pengajian & Santunan 1 Muharram 1449 H",
    date: "Ahad, 14/07/2024",
    place: "Pendopo Kec. Gunem",
    body: "Anak-anak LKSA Al-Falah Gunem mengikuti pengajian yang penuh ilmu dan hikmah, serta menerima santunan sebagai bentuk kepedulian dan kasih sayang. Acara ini bertujuan memperkuat iman dan ukhuwah, serta membantu anak-anak dalam kebersamaan yang penuh berkah.",
  },
];

export const testimonials = [
  {
    quote:
      "Saya sangat terkesan dengan dedikasi Lembaga Kesejahteraan Sosial Anak Muhammadiyah Al-Falah Gunem dalam memberikan pembelajaran agama kepada anak-anak.",
    name: "Hamba Allah",
    role: "Donatur",
  },
];

export const contact = {
  address: {
    label: "Alamat",
    value: "Jl. Trembesi, Gunem, Kec. Gunem, Kabupaten Rembang, Jawa Tengah 59263",
    href: "https://www.google.com/maps/place/6%C2%B048'21.2%22S+111%C2%B027'56.6%22E/@-6.805885,111.465064,1119m/data=!3m1!1e3!4m4!3m3!8m2!3d-6.8058889!4d111.4657222?hl=id&entry=ttu&g_ep=EgoyMDI0MDgyMS4wIKXMDSoASAFQAw%3D%3D",
  },
  phone: {
    label: "Telepon / WhatsApp",
    value: "+62 813-9208-1824",
    href: "https://wa.me/6281392081824?text=%D8%A7%D9%8E%D9%84%D9%92%D8%B3%D9%91%D9%8E%D9%84%D9%8E%D8%A7%D9%85%D9%8F%20%D8%B9%D9%8E%D9%84%D9%8E%D9%8A%D9%92%D9%83%D9%8F%D9%85%D9%92%20%D9%88%D9%8E%D8%B1%D9%8E%D8%AD%D9%92%D9%85%D9%8E%D8%A9%D9%8F%20%D8%A7%D9%84%D9%84%D9%87%D9%90%20%D9%88%D9%8E%D8%A8%D9%8E%D8%B1%D9%8E%D9%83%D9%8E%D8%A7%20%D8%AA%D9%8F%D9%87%D9%8F%0A%0ASaya%20(%20)%20ingin%20menanyakan%20informasi%20(%20)%2Flebih%20lanjut%20tentang%20LKSA%20Muhammadiyah%20Al-Falah%20Gunem.%20Terima%20Kasih%0A%0A%D9%88%D9%8E%D8%B9%D9%8E%D9%84%D9%8E%D9%8A%D9%92%D9%83%D9%8F%D9%85%D9%8F%20%D8%A7%D9%84%D8%B3%D9%91%D9%8E%D9%84%D9%8E%D8%A7%D9%85%D9%8F%20%D9%88%D9%8E%D8%B1%D9%8E%D8%AD%D9%92%D9%85%D9%8E%D8%A9%D9%8F%20%D8%A7%D9%84%D9%84%D9%87%D9%90%20%D9%88%D9%8E%D8%A8%D9%8E%D8%B1%D9%8E%D9%83%D9%8E%D8%A7%D8%AA%D9%8F%D9%87%D9%8F",
  },
  email: {
    label: "Email",
    value: "lksamuhalfalahgunem@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=lksamuhalfalahgunem@gmail.com",
  },
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1218.6880683991183!2d111.4650642696195!3d-6.805884667919822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwNDgnMjEuMiJTIDExMcKwMjcnNTYuNiJF!5e1!3m2!1sid!2sid!4v1724089929441!5m2!1sid!2sid",
};

export const schedule = [
  { day: "Senin", hours: "08.00 - 16.00 WIB", open: true },
  { day: "Selasa", hours: "08.00 - 16.00 WIB", open: true },
  { day: "Rabu", hours: "08.00 - 16.00 WIB", open: true },
  { day: "Kamis", hours: "08.00 - 16.00 WIB", open: true },
  { day: "Jumat", hours: "08.00 - 16.00 WIB", open: true },
  { day: "Sabtu", hours: "08.00 - 16.00 WIB", open: true },
  { day: "Minggu", hours: "Tutup", open: false },
];

export const footerDescription =
  "Lembaga Kesejahteraan Sosial Anak berbasis pesantren di Gunem, Rembang. Mendampingi anak yatim, piatu, dan dhuafa agar tumbuh mandiri dan berakhlak mulia.";

export function getDefaultContent() {
  return {
    siteName,
    hero,
    profile,
    visi,
    misi,
    tujuan,
    stats,
    highlights,
    programs,
    pengurus,
    documentation,
    testimonials,
    contact,
    schedule,
    footerDescription,
  };
}
