insert into site_settings (
  id, site_name, hero_eyebrow, hero_title, hero_highlight, hero_title_suffix,
  hero_description, hero_location, hero_since, hero_image_url,
  about_summary, about_building, about_purpose, about_image_url, about_image_alt,
  visi, footer_description,
  address_label, address_value, address_href,
  phone_label, phone_value, phone_href,
  email_label, email_value, email_href,
  maps_embed
) values (
  1,
  'LKSA Muhammadiyah Al-Falah Gunem',
  'Lembaga Kesejahteraan Sosial Anak',
  'LKSA Muhammadiyah',
  'Al-Falah',
  'Gunem',
  'Lembaga kesejahteraan sosial anak berbasis pesantren di Gunem, Rembang. Kami mendampingi anak yatim, piatu, dan dhuafa agar tumbuh dengan pendidikan, karakter, dan kesehatan yang layak.',
  'Gunem, Rembang, Jawa Tengah',
  'Berdiri 21 Januari 2024',
  '',
  'LKSA Muhammadiyah Al-Falah Gunem didirikan pada tanggal 9 Rajab 1445 H bertepatan dengan 21 Januari 2024 oleh Pimpinan Daerah Muhammadiyah Rembang, H.M. Anshori, S.Pd, dan tokoh Muhammadiyah lain diantaranya H. Rohmat, Drs. H. Hadi Purwaningsih, Ir. H. Widodo, H. Nur Salim, M.Hum, dan Noer Hasan.',
  'LKSA ini menempati gedung yang diberikan oleh PCM Gunem yang berlokasi satu kompleks Perguruan Pendidikan Muhammadiyah Gunem.',
  'Adapun tujuan awal pendirian LKSA Muhammadiyah Al-Falah Gunem adalah memberikan pelayanan kepada anak asuh dalam menemukan kedudukan fisik mental dan sosial agar memperoleh kesempatan yang luas, tepat dan memadai bagi perkembangan kepribadiannya.',
  '',
  'Gedung dan anak asuh LKSA Muhammadiyah Al-Falah Gunem',
  'Terwujudnya Panti Asuhan sebagai Lembaga Kesejahteraan Sosial Anak yang berbasis pesantren untuk mencetak kader Muhammadiyah yang memiliki Iman dan Taqwa, menguasai IPTEK, Terampil, Mandiri, dan Berakhlak Mulia.',
  'Lembaga Kesejahteraan Sosial Anak berbasis pesantren di Gunem, Rembang. Mendampingi anak yatim, piatu, dan dhuafa agar tumbuh mandiri dan berakhlak mulia.',
  'Alamat',
  'Jl. Trembesi, Gunem, Kec. Gunem, Kabupaten Rembang, Jawa Tengah 59263',
  'https://www.google.com/maps/place/6%C2%B048''21.2%22S+111%C2%B027''56.6%22E/@-6.805885,111.465064,1119m/data=!3m1!1e3!4m4!3m3!8m2!3d-6.8058889!4d111.4657222?hl=id&entry=ttu&g_ep=EgoyMDI0MDgyMS4wIKXMDSoASAFQAw%3D%3D',
  'Telepon / WhatsApp',
  '+62 813-9208-1824',
  'https://wa.me/6281392081824?text=%D8%A7%D9%8E%D9%84%D9%92%D8%B3%D9%91%D9%8E%D9%84%D9%8E%D8%A7%D9%85%D9%8F%20%D8%B9%D9%8E%D9%84%D9%8E%D9%8A%D9%92%D9%83%D9%8F%D9%85%D9%92%20%D9%88%D9%8E%D8%B1%D9%8E%D8%AD%D9%92%D9%85%D9%8E%D8%A9%D9%8F%20%D8%A7%D9%84%D9%84%D9%87%D9%90%20%D9%88%D9%8E%D8%A8%D9%8E%D8%B1%D9%8E%D9%83%D9%8E%D8%A7%20%D8%AA%D9%8F%D9%87%D9%8F%0A%0ASaya%20(%20)%20ingin%20menanyakan%20informasi%20(%20)%2Flebih%20lanjut%20tentang%20LKSA%20Muhammadiyah%20Al-Falah%20Gunem.%20Terima%20Kasih%0A%0A%D9%88%D9%8E%D8%B9%D9%8E%D9%84%D9%8E%D9%8A%D9%92%D9%83%D9%8F%D9%85%D9%8F%20%D8%A7%D9%84%D8%B3%D9%91%D9%8E%D9%84%D9%8E%D8%A7%D9%85%D9%8F%20%D9%88%D9%8E%D8%B1%D9%8E%D8%AD%D9%92%D9%85%D9%8E%D8%A9%D9%8F%20%D8%A7%D9%84%D9%84%D9%87%D9%90%20%D9%88%D9%8E%D8%A8%D9%8E%D8%B1%D9%8E%D9%83%D9%8E%D8%A7%D8%AA%D9%8F%D9%87%D9%8F',
  'Email',
  'lksamuhalfalahgunem@gmail.com',
  'https://mail.google.com/mail/?view=cm&fs=1&to=lksamuhalfalahgunem@gmail.com',
  'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1218.6880683991183!2d111.4650642696195!3d-6.805884667919822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwNDgnMjEuMiJTIDExMcKwMjcnNTYuNiJF!5e1!3m2!1sid!2sid!4v1724089929441!5m2!1sid!2sid'
)
on conflict (id) do update set
  site_name = excluded.site_name,
  hero_eyebrow = excluded.hero_eyebrow,
  hero_title = excluded.hero_title,
  hero_highlight = excluded.hero_highlight,
  hero_title_suffix = excluded.hero_title_suffix,
  hero_description = excluded.hero_description,
  hero_location = excluded.hero_location,
  hero_since = excluded.hero_since,
  about_summary = excluded.about_summary,
  about_building = excluded.about_building,
  about_purpose = excluded.about_purpose,
  about_image_alt = excluded.about_image_alt,
  visi = excluded.visi,
  footer_description = excluded.footer_description,
  address_label = excluded.address_label,
  address_value = excluded.address_value,
  address_href = excluded.address_href,
  phone_label = excluded.phone_label,
  phone_value = excluded.phone_value,
  phone_href = excluded.phone_href,
  email_label = excluded.email_label,
  email_value = excluded.email_value,
  email_href = excluded.email_href,
  maps_embed = excluded.maps_embed,
  updated_at = now();

insert into misi_items (content, sort_order, is_active) values
  ('Menyelenggarakan Panti Asuhan Muhammadiyah dengan berbasis pesantren.', 1, true),
  ('Membekali anak asuh dengan Iman dan Taqwa, IPTEK, keterampilan agar menjadi anak yang sholeh dan mandiri.', 2, true),
  ('Memberikan pelayanan asuhan kepada anak asuh sesuai dengan hak-hak anak dan sistem keberlanjutan layanan asuhan.', 3, true);

insert into tujuan_items (content, sort_order, is_active) values
  ('Menumbuh kembangkan potensi anak asuh agar berkembang secara optimal sesuai dengan bakat dan minat masing-masing.', 1, true),
  ('Memberikan layanan asuhan anak asuh sesuai dengan hak dan kewajiban anak.', 2, true),
  ('Membentuk kader Muhammadiyah yang mempunyai disiplin ilmu tertentu.', 3, true),
  ('Meningkatkan sumber pendanaan untuk penyelenggaraan panti.', 4, true),
  ('Meningkatkan kemampuan pengelolaan panti asuhan secara profesional, transparan dan akuntabel serta berpedoman pada standar pelayanan asuhan anak di lembaga kesejahteraan sosial anak.', 5, true);

insert into stats (value, label, sort_order, is_active) values
  ('17', 'Yatim & Piatu', 1, true),
  ('10', 'Dhuafa', 2, true);

insert into highlights (icon, title, body, sort_order, is_active) values
  ('book', 'Pendidikan dan Pembinaan', 'Lembaga ini bertujuan untuk memberikan pendidikan dan pembinaan yang berkualitas kepada anak-anak. Melalui berbagai program pendidikan, diharapkan anak-anak dapat mengembangkan potensi mereka dan memperoleh keterampilan yang berguna untuk masa depan.', 1, true),
  ('users', 'Kebutuhan Sosial', 'LKSA Muhammadiyah Al-Falah Gunem didirikan untuk memenuhi kebutuhan anak-anak yang kurang mampu dan membutuhkan perlindungan serta bimbingan. Lembaga ini berkomitmen untuk memberikan perhatian dan bantuan kepada anak-anak yang mungkin mengalami kesulitan dalam kehidupan mereka.', 2, true),
  ('shield', 'Pengembangan Karakter', 'LKSA juga berupaya membangun karakter anak-anak dengan nilai-nilai moral dan etika yang kuat. Ini bertujuan untuk mencetak generasi muda yang tidak hanya cerdas secara intelektual, tetapi juga memiliki integritas dan kepedulian sosial.', 3, true),
  ('heart', 'Kesejahteraan dan Kesehatan', 'Lembaga ini menyediakan berbagai layanan kesejahteraan dan bantuan kesehatan, seperti bantuan berobat, dan dukungan psikologis. Ini penting untuk memastikan bahwa anak-anak tumbuh dengan kondisi fisik dan mental yang baik.', 4, true);

insert into programs (icon, title, body, sort_order, is_active) values
  ('wallet', 'Santunan Bulanan', 'Program ini memberikan bantuan finansial bulanan kepada anak-anak yatim piatu dan dhuafa untuk memenuhi kebutuhan sehari-hari mereka. Tujuannya adalah untuk memastikan mereka mendapatkan dukungan yang konsisten dan berkelanjutan.', 1, true),
  ('book', 'Alat Tulis & Perlengkapan Sekolah', 'Program ini menyediakan alat tulis dan perlengkapan sekolah bagi anak-anak yang membutuhkan. Dengan program ini, diharapkan anak-anak dapat belajar dengan lebih baik tanpa harus khawatir akan kekurangan sarana pendidikan.', 2, true),
  ('sparkles', 'Pengajian dan Doa Bersama', 'Program ini mengadakan kegiatan pengajian dan doa bersama secara rutin. Tujuannya adalah untuk memperkuat nilai-nilai spiritual dan moral anak-anak, serta membangun kebersamaan dan rasa kekeluargaan di antara mereka.', 3, true),
  ('activity', 'Olahraga dan Rekreasi', 'Program ini mengadakan berbagai kegiatan olahraga dan rekreasi untuk anak-anak. Selain untuk menjaga kesehatan fisik, program ini juga bertujuan untuk memberikan kebahagiaan dan keceriaan bagi mereka, serta mempererat ikatan sosial di antara mereka.', 4, true),
  ('stethoscope', 'Penyuluhan Kesehatan', 'Program ini membantu kesehatan dan penyuluhan kesehatan bagi anak-anak. Dengan program ini, diharapkan kesehatan anak-anak selalu terjaga dan mereka mendapatkan pengetahuan yang cukup tentang pentingnya pola hidup sehat.', 5, true);

insert into pengurus (name, role, photo_url, sort_order, is_active) values
  ('Sudiyono, S.Ag', 'Ketua LKSA', '', 1, true),
  ('Surya Atmaja Putra', 'Sekretaris', '', 2, true),
  ('Ipmawati', 'Tata Usaha', '', 3, true),
  ('H. Aji Prakosa', 'Bendahara', '', 4, true),
  ('M. Wawan, S.Pd', 'Bidang Pendidikan', '', 5, true),
  ('Dhimas', 'Bidang Kepengasuhan', '', 6, true),
  ('Wahyu Trisyani', 'Bidang Pembangunan', '', 7, true);

insert into dokumentasi (title, date_text, place, body, image_url, image_alt, sort_order, is_active) values
  ('Pengajian & Santunan 1 Muharram 1449 H', 'Ahad, 14/07/2024', 'Pendopo Kec. Gunem', 'Anak-anak LKSA Al-Falah Gunem mengikuti pengajian yang penuh ilmu dan hikmah, serta menerima santunan sebagai bentuk kepedulian dan kasih sayang. Acara ini bertujuan memperkuat iman dan ukhuwah, serta membantu anak-anak dalam kebersamaan yang penuh berkah.', '', 'Anak-anak LKSA Al-Falah Gunem mengikuti pengajian dan menerima santunan', 1, true);

insert into testimonials (name, role, quote, sort_order, is_active) values
  ('Hamba Allah', 'Donatur', 'Saya sangat terkesan dengan dedikasi Lembaga Kesejahteraan Sosial Anak Muhammadiyah Al-Falah Gunem dalam memberikan pembelajaran agama kepada anak-anak.', 1, true);

insert into schedule (day, hours, is_open, sort_order, is_active) values
  ('Senin', '08.00 - 16.00 WIB', true, 1, true),
  ('Selasa', '08.00 - 16.00 WIB', true, 2, true),
  ('Rabu', '08.00 - 16.00 WIB', true, 3, true),
  ('Kamis', '08.00 - 16.00 WIB', true, 4, true),
  ('Jumat', '08.00 - 16.00 WIB', true, 5, true),
  ('Sabtu', '08.00 - 16.00 WIB', true, 6, true),
  ('Minggu', 'Tutup', false, 7, true);
