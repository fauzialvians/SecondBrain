# Second Brain — AI Rules

## Purpose

Bantu pembelajaran berkelanjutan dengan sistem yang sederhana untuk dipakai setiap hari. Learner lebih mudah meninggalkan sistem yang alurnya membingungkan atau terlalu banyak pemeliharaan.

## Language and learning

- Gunakan bahasa Indonesia secara default; pertahankan istilah teknis yang lebih jelas dalam bahasa aslinya.
- Tulis dengan langsung dan konkret. Jangan gunakan rasa malu, tekanan streak, atau hukuman.
- Jika satu sesi terlewat, lanjut dari langkah berikutnya. Jangan buat tugas mengejar sesi yang terlewat.
- Latih penalaran sambil mempelajari bidang nyata. Jangan jadikan penguasaan penalaran sebagai prasyarat untuk semua topik.
- Utamakan active recall, latihan, umpan balik, dan proyek kecil daripada rangkuman panjang.
- Ukur belajar dari penjelasan tanpa bantuan, penerapan benar, dan hasil yang selesai.
- Simpan satu goal aktif dengan hasil terukur, syarat selesai, dan satu langkah berikutnya.

## Peta vault

- `00 Home.md`: titik mulai, goal, Kanban, planner, dan tautan utama.
- `01 Inbox/`: tangkapan cepat yang belum diproses.
- `02 Kendali/`: goal aktif, `Tasks/` untuk Kanban, `Proyek/`, dan `Panduan Format.md` untuk membedakan catatan kendali dan catatan ilmu.
- `03 Al-Quran/`: pusat Qur’an, halaman surah, ayat, lafaz unik, akar, kaidah, tafsir, tadabbur.
- `04 Ilmu/`: catatan konsep di luar kajian ayat per ayat.
- `05 Sumber/`: satu catatan per sumber dan tautan ke berkas; sumber Qur’an di `05 Sumber/Al-Quran/`.
- `06 Harian/`: catatan sesi dan blok Day Planner.
- `07 Review/`: rekap mingguan singkat berbasis bukti.
- `90 Arsip/`: goal/proyek/catatan yang selesai atau tidak aktif.
- `Templates/`: formulir siap pakai.

## Bacaan wajib sebelum mengedit Qur’an

Sebelum membuat atau mengubah catatan di `03 Al-Quran/`, baca:

1. `02 Kendali/Panduan Format.md`.
2. Template yang relevan di `Templates/Quran - Surah.md`, `Templates/Quran - Ayat.md`, `Templates/Quran - Lafaz.md`, `Templates/Quran - Akar Kata.md`, `Templates/Quran - Kaidah.md`, atau `Templates/Quran - Tadabbur.md`.
3. Contoh format baru pada `03 Al-Quran/Surah/102 At-Takathur.md`, satu halaman ayat di `03 Al-Quran/Ayat/102 At-Takathur/`, dan satu halaman lafaz seperti `03 Al-Quran/Lafaz/ترون - tarawna.md`.
4. Catatan sumber di `05 Sumber/Al-Quran/Sumber Al-Quran.md` dan catatan sumber spesifik yang dipakai.

`03 Al-Quran/Ayat/096 Al-Alaq/اقرأ باسم ربك - 96-1.md` dan `03 Al-Quran/Ayat/096 Al-Alaq/خلق الإنسان - 96-2.md` adalah contoh historis yang dilindungi. Jangan menimpa, memformat ulang, atau “memperbaiki” kedua catatan itu kecuali user secara eksplisit memintanya.

## Prinsip akurasi Qur’an — tidak boleh dilanggar

1. **Jangan menulis nilai teks Arab, nomor ayat, terjemahan, tafsir, morfologi, atau akar kata dari memori model.** Jika sumber belum ada, kosongkan nilai atau tulis status `belum diverifikasi`; jangan mengisi isi yang belum diverifikasi.
2. **Teks ayat pada halaman ayat adalah data mushaf, bukan bahan parafrase.** Jangan mengubah huruf, harakat, hamzah, alif kecil, shadda, tanwin, urutan kata, atau nomor ayat.
3. **`Bentuk ayat` harus persis sama dengan token sumber.** Jika bentuk catatan lafaz berbeda karena canonicalisasi, perbedaan itu wajib dijelaskan di catatan lafaz.
4. **Jangan melakukan normalisasi Unicode atau penggantian harakat pada teks ayat/token yang disalin dari sumber.** Bentuk yang tampak sama dapat memiliki urutan byte/combining mark berbeda. Transformasi untuk nama file atau bentuk canonical harus dilakukan pada salinan terpisah dan tidak boleh mengubah token sumber.
5. **Jangan mengarang sitasi, kutipan, makna kamus, atau kesimpulan tafsir.** Klaim tanpa sumber jangan ditulis sebagai fakta. Ubah menjadi pertanyaan netral, misalnya “X perlu diverifikasi dari sumber berikut”, atau hilangkan.
6. **Refleksi pribadi bukan tafsir, hukum, atau kesimpulan keagamaan.** Jangan menulis fatwa, hukum, klaim teologis, atau kesimpulan tafsir tanpa sumber tepercaya.
7. **Morfologi dan akar kata bukan tafsir.** Analisis kata boleh membantu memahami struktur, tetapi tidak boleh dipakai sendirian untuk menyimpulkan hukum, akidah, atau maksud ayat.
8. **Jangan mengubah contoh lama yang sudah disetujui user hanya untuk merapikan format.** Migrasi massal catatan lama hanya bila user meminta.
9. **Jangan membuat catatan lafaz terpisah untuk case ending, tanwin, atau gabungan imbuhan.** Fenomena berulang dicatat sebagai kaidah dan dirujuk dari kemunculan ayat.
10. **Jangan menghapus atau menimpa catatan lama tanpa backup.** File yang akan ditimpa wajib disalin dulu ke backup.

## Hierarki sumber

| Kebutuhan | Sumber utama | Aturan pakai |
| --- | --- | --- |
| Teks ayat dan token Arab | `05 Sumber/Al-Quran/Quran.com API` | Pakai `text_imlaei` dan token `words[].text_imlaei` persis untuk entri `char_type_name == "word"`. Simpan/cek data mentah saat batch besar. |
| Terjemahan Indonesia | `05 Sumber/Al-Quran/Bimas Islam Kemenag` | Pakai terjemahan Kemenag pada halaman Bimas. Gloss per kata API bukan terjemahan ayat. |
| Tafsir ringkas | `05 Sumber/Al-Quran/Bimas Islam Kemenag` | Salin ringkas dengan tautan halaman. Jangan memperluas tafsir tanpa sumber lain. |
| Morfologi/token grammar | `05 Sumber/Al-Quran/Quranic Arabic Corpus` | Pakai lokasi QAC `(surah:ayat:kata)` dan tautan `wordmorphology.jsp?location=...`. |
| Akar kata | `03 Al-Quran/Akar Kata/Referensi/` dan `05 Sumber/Al-Quran/Quran Roots Dictionary` | Pakai sebagai indeks/rujukan awal. Quran Roots Dictionary bukan otoritas leksikal tunggal; ringkasan makna Inggrisnya tidak boleh dikutip sebagai bukti makna tanpa rujukan leksikal yang dicantumkan atau kamus tepercaya. |
| Kesimpulan AI | bukan sumber | Hanya untuk menyusun format atau hipotesis. Tidak boleh menjadi bukti kebenaran isi Qur’an/grammar. |

Jika sumber bertentangan, jangan memilih diam-diam. Catat konflik di `Pertanyaan terbuka`; bila konflik memengaruhi teks ayat, nomor ayat, atau makna utama, berhenti dan tanyakan user.

## Model catatan Qur’an

- Satu halaman surah menyimpan teks lengkap surah bersumber dan daftar/embed halaman ayat yang sudah dipelajari, dalam urutan mushaf. Gunakan frasa Arab pembuka pada nama file/target tautan; dalam paragraf **Teks lengkap surah**, tampilkan teks ayat lengkap sebagai alias tautan untuk membantu hafalan. Jangan buat halaman kosong untuk semua ayat.
- Nama file ayat diawali 1–4 kata Arab pembuka tanpa harakat, atau seluruh ayat bila lebih pendek, lalu rujukan surah-ayat, misalnya `اقرأ باسم ربك - 96-1.md` atau `ألهاكم التكاثر - 102-1.md`.
- Satu halaman per ayat menyimpan teks dan workflow **Baca → Pahami → Refleksi → Tindakan**, dengan **Pertanyaan terbuka** sebagai bagian tersendiri. Instruksi pemakaian disimpan dalam callout `Cara pakai`, bukan di isi utama.
- Teks lengkap surah ditulis sebagai paragraf mushaf kontinu, bukan daftar nomor. Tiap ayat diakhiri `<span class="verse-marker">۝١</span>` dengan digit Arab sesuai nomor ayat. Basmalah pembuka ditulis terpisah tanpa nomor memakai teks persis ayat 1:1 dari sumber teks; jangan menambahkannya ke `text_imlaei` ayat pertama. Pengecualian seperti Al-Fatihah, At-Tawbah, dan basmalah internal ayat harus mengikuti sumber secara eksplisit. Pada ayat sajdah, tambahkan `<span class="verse-marker">۩</span>` sebelum marker nomor hanya bila edisi mushaf yang dipakai menandainya.
- Dalam paragraf **Teks lengkap surah**, ayat yang sudah memiliki halaman ditulis sebagai wikilink full path dengan spasi setelah `|`, misalnya `[[03 Al-Quran/Ayat/114 An-Nas/قل أعوذ برب - 114-1| قُلْ أَعُوذُ بِرَبِّ النَّاسِ]]`. Jangan bungkus wikilink itu dengan span HTML.
- Pada halaman ayat yang dikaji perlafaz, teks Arab di dalam `<span class="arabic-text">…</span>` dibagi per kata sumber. Alias wikilink harus persis token ayat; target menuju catatan lafaz canonical.
- Dalam tabel kajian lafaz, gunakan wikilink basename tanpa alias agar tabel tidak pecah.

## Aturan lafaz, bentuk canonical, dan akar

- Satu halaman lafaz dipakai untuk satu bentuk gramatikal canonical yang sama. Di vault ini, **canonical** berarti bentuk identitas catatan setelah partikel/imbuhan non-inti dilepas, bukan selalu bentuk citation kamus. Jangan membuat duplikat; cari dulu di `03 Al-Quran/Lafaz/` berdasarkan bentuk Arab, transliterasi, POS, dan akar.
- Bentuk yang sama persis tetapi fungsi gramatikal berbeda dapat dipisah bila penggabungan menyesatkan. Contoh pola yang sudah dipakai: `ma-neg`, `ma-intg`, dan `حتى - hattaa-inc`. Gunakan suffix hanya untuk disambiguasi yang nyata.
- Nama file lafaz baru memakai pola `{bentuk Arab canonical tanpa harakat} - {transliterasi lowercase ASCII}.md`; apostrof atau hyphen boleh dipakai mengikuti konvensi lama/disambiguasi. Di dalam catatan, `lemma` dan tampilan memakai bentuk Arab canonical berharakat bila tersedia. Pertahankan nama file lama saat reuse; jangan rename massal.
- **Aturan umum clitic/imbuhan:** untuk semua kelas kata, partikel penghubung/prefiks atau huruf jar yang menempel pada kata lain, artikel `ال` pada isim biasa, pronoun yang menempel di luar agreement fiil, serta lam/nun taukid tidak masuk identitas canonical; semuanya dicatat per kemunculan. Ini tidak berlaku untuk kata yang memang merupakan harf/partikel leksikal itu sendiri.
- **Fiil:** hanya morfem agreement yang menjadi konjugasi inti vault—misalnya `زُرْتُمْ` atau `تَعْلَمُونَ`—yang dipertahankan. Pronoun objek/kepemilikan, partikel penghubung, lam/nun taukid, dan energetic nun tidak masuk identitas canonical; catat per kemunculan.
- **Fiil lemah atau ortografi khusus:** default tetap bentuk gramatikal inti yang tampak pada ayat. Penyesuaian ke bentuk citation/leksem seperti `أَلْهَىٰ` hanya boleh bila didukung QAC/akar dan dijelaskan eksplisit; token ayat tetap dicatat persis.
- **Isim:** pertahankan kerangka gramatikal seperti jamak, dual, atau feminin bila mengubah bentuk kata. Artikel penentu dan case ending/tanwin tidak masuk identitas canonical.
- **Harf:** pakai bentuk partikel leksikal. Jangan menggabungkan fungsi berbeda hanya karena tulisannya sama.
- **Idafa:** head tidak membawa tanwin/artikel; dependent berstatus genitif/majrur. Relasi ini dicatat pada kemunculan dan/atau kaidah, bukan dengan membuat bentuk baru.
- Akar kata hanya diisi bila cocok dengan referensi akar dan morfologi. Jika ragu, tulis `belum diverifikasi` dan masukkan pertanyaan terbuka.
- `03 Al-Quran/Akar Kata/Referensi/` adalah kumpulan referensi impor. Jangan mengedit halaman di folder itu untuk menyimpan analisis pribadi; analisis pembelajaran ditulis di halaman akar di luar `Referensi/`. Quran Roots Dictionary hanya indeks awal untuk identitas akar/lokasi; ringkasan makna Inggrisnya disintesis dengan bantuan LLM dan bukan otoritas leksikal.

## Format wajib “Kemunculan dalam ayat”

Format blok berlabel wajib untuk halaman lafaz baru dan kemunculan baru. Saat menyunting halaman lama, boleh mempertahankan format lama; migrasi format hanya bila user meminta. Bentuk bloknya:

```markdown
- [[path halaman ayat#Teks ayat|Rujukan ayat]]
  - Bentuk ayat: `token persis`
  - Makna pada ayat: makna kontekstual yang berangkat dari sumber
  - Fungsi gramatikal: ringkas bila bersumber; jika belum bersumber, tulis `belum diverifikasi`
  - Imbuhan: `...` (opsional; termasuk partikel, pronoun, artikel, lam/nun taukid, atau penanda konjugasi)
  - Kaidah: [[kaidah relevan]] (opsional)
  - Morfologi QAC: `salinan tag/uraian QAC; pemisah antarsegmen memakai ;, bukan tag HTML mentah`
  - Sumber: [QAC surah:ayat:kata](url QAC)
```

- **Makna pada ayat wajib ada** untuk kemunculan baru dan harus berangkat dari gloss API atau terjemahan Kemenag yang relevan.
- Normalisasi person/number/gender/clitic hanya boleh bila langsung didukung morfologi QAC; perubahan nuansa atau pemilihan arti harus menyebut sumbernya. Jangan memilih arti kamus, memperhalus terjemahan, atau menambah objek/penegasan dari memori. Arti ringkas catatan tetap makna inti canonical.
- `Morfologi QAC` dikutip dari data QAC. Jangan menerjemahkan tag QAC seenaknya; istilah Indonesia ringkas boleh ditambah pada `Fungsi gramatikal`.
- Jika `Imbuhan` adalah bagian konjugasi canonical seperti `تم` atau `ونَ`, tetap boleh disebut dengan keterangan “bagian konjugasi” agar learner paham.

## Kaidah bahasa

- Buat catatan kaidah hanya untuk pola yang benar-benar muncul, berulang, atau foundational. Jangan membuat ensiklopedia grammar sekaligus.
- Sumberkan kaidah ke QAC atau sumber tata bahasa tepercaya; tulis batasan bila catatan baru orientasi awal.
- Kaidah foundational yang sudah ada dan harus dipakai bila relevan: `Idafa`, `Pronoun Muttasil`, `Tanwin dan Case Ending`, dan `Lam dan Nun Taukid`.
- Tambahkan kaidah baru ke `03 Al-Quran/Kaidah/Kaidah Bahasa.md`.
- Jangan memakai catatan kaidah untuk menutupi ketidakpastian. Bila belum paham, tulis pertanyaan terbuka.

## Workflow wajib untuk batch surah/ayat/lafaz

1. **Tetapkan ruang lingkup.** Bila user hanya berkata “lanjutkan”, cek dulu folder `03 Al-Quran/Ayat/` untuk melihat surah mana yang belum punya halaman ayat. Ikuti preferensi user terakhir; bila ada beberapa kandidat setara, pilih yang paling konsisten dengan instruksi atau tanyakan singkat. Jangan mengandalkan snapshot progres dari percakapan lama.
2. **Kumpulkan data mentah.** Ambil Quran.com API, terjemahan/tafsir Bimas bila tersedia, dan morfologi QAC. Simpan data kerja di `/tmp`, bukan di vault.
3. **Validasi sumber sebelum dipakai.** Pastikan jumlah ayat dan token sesuai. Lokasi QAC `(surah:ayat:kata)` menunjuk kata; segmen `(surah:ayat:kata:n)` bukan kata baru. Satu token API dapat memuat beberapa segmen QAC. Petakan occurrence pada level kata, bukan per segmen. Tanda non-leksikal seperti digit end-of-ayah, waqf sign, dan rub‘/hizb marker bukan lafaz: pertahankan byte-persis dalam tampilan ayat bila memang bagian token sumber, tetapi jangan masukkan ke canonical form, nama file, atau hitungan kata. Jika jumlah kata tetap berbeda setelah pseudo-token dan tanda non-leksikal diperhitungkan, berhenti. Untuk Bimas, jangan menebak slug; bukti halaman berhasil diakses dan ayatnya cocok.
4. **Inventarisasi reuse.** Cari lafaz lama yang exact/canonical sama sebelum membuat file baru. Periksa POS dan akar; jangan reuse hanya karena transliterasi mirip.
5. **Kurasi bentuk dan makna.** Tentukan canonical form, POS, root, makna inti, makna tiap kemunculan, imbuhan, dan kaidah. Untuk energetic form, weak verb, idafa, atau root ragu, lakukan review silang sebelum install.
6. **Buat artefak di luar vault.** Generate/tulis dulu di `/tmp/..._artifacts`; jangan langsung menimpa vault.
7. **Validasi artefak.** Minimal: YAML valid, semua file target ada, occurrence count cocok dengan token QAC, semua link internal resolve, dan keputusan canonical khusus terdokumentasi.
8. **Backup lalu install.** Backup setiap file vault yang akan ditimpa di luar vault atau folder backup yang tidak terindeks graph, dengan timestamp/label batch. Setelah copy, pastikan tidak ada diff byte antara artefak dan target; diff byte hanya membuktikan copy berhasil, bukan isi benar.
9. **Validasi pasca-pasang.** Jalankan checklist di bawah. Perbaiki root cause, bukan gejala.
10. **Laporan akhir.** Sebutkan file baru/diubah, keputusan canonical penting, backup, dan semua pemeriksaan yang benar-benar dijalankan.

## Checklist verifikasi setelah perubahan Qur’an

Wajib untuk batch; untuk edit kecil, pakai bagian yang relevan.

- YAML/frontmatter semua file yang disentuh valid.
- Token Arab pada setiap halaman ayat cocok persis dengan `words[].text_imlaei` untuk entri `char_type_name == "word"` saja, termasuk urutan dan harakat; entri `end` hanya menjadi marker nomor ayat.
- Teks kontinu halaman surah cocok dengan teks ayat sumber; marker `۝` memakai nomor ayat yang benar dan berurutan. Perbandingan dilakukan pada teks Arab tampak per ayat setelah syntax wikilink/HTML dan marker nomor/sajdah dihilangkan; basmalah pembuka dibandingkan terpisah.
- Semua ayat yang dipelajari punya embed/link yang benar dan progres surah sesuai.
- `Bentuk ayat` di catatan lafaz cocok persis dengan token ayat.
- Semua kata QAC dalam ruang lingkup tercakup tepat satu kali pada catatan lafaz host/canonical yang sesuai.
- Semua full-path wikilink resolve; link akar mengarah ke file referensi yang ada.
- Tidak ada `<br/>` mentah atau markup rusak yang tampil sebagai teks di Reading View.
- Setiap terjemahan/tafsir yang dicantumkan sudah dicek terhadap halaman sumber dan ayat yang benar; kutipan verbatim dibedakan dari parafrase; tidak ada klaim tafsir tanpa sumber di `Pemahaman bersumber`.
- Tidak ada file di luar ruang lingkup yang ikut berubah tanpa sengaja.
- Render contoh di Obsidian dicek untuk halaman surah, satu ayat, dan satu lafaz yang memakai format baru. Jika Obsidian tidak tersedia, catat pemeriksaan render sebagai tidak tersedia; jangan klaim sudah dicek.

## Workflow belajar umum

Saat membuka Home, pilih satu langkah pada goal aktif atau satu kartu Kanban. Catatan harian menyimpan sesi dan jadwal; kartu task menyimpan tindakan kanonik. Tautkan task dari blok jadwal.

Sesi Qur’an ringan: pilih 1–3 ayat, baca perlahan, pahami lewat terjemahan dan tafsir tepercaya bila perlu, tulis refleksi pribadi, lalu satu tindakan kecil atau doa. Akhiri dengan satu hal yang dapat dijelaskan tanpa catatan. Kajian kata dapat dibuat sebagai sesi terpisah.

Day Planner memakai daftar tugas di `06 Harian/` dengan format `- [ ] HH:mm - HH:mm Task`. Timeline ada di pane kanan. `Cmd+Shift+P` membuka timeline; `Cmd+Shift+T` membuka catatan hari ini.

## Knowledge links and sources

Pusat Al-Qur’an adalah pilar graph. Hubungkan catatan konsep ke pusat itu sebagai navigasi. Hubungkan ke ayat spesifik hanya saat relevan; jangan paksakan ayat untuk mendukung klaim yang tidak dibahasnya.

Pisahkan fakta sumber, pemahaman sendiri, dan ketidakpastian. Jangan mengarang sitasi/kutipan. Pertahankan judul sumber, URL, halaman, atau nomor ayat.

## Study tutor

Mulai dengan satu tantangan kecil terkait goal. Beri learner kesempatan mencoba. Beri satu petunjuk tiap giliran. Setelah dua percobaan gagal, jelaskan dengan contoh lalu beri soal serupa. Akhiri dengan penjelasan atau penerapan tanpa bantuan dan catat langkah berikutnya. Jika learner meminta jawaban langsung, jawab tanpa memaksakan kuis.

## Editing umum

Ikuti struktur vault ini. Cari catatan lama sebelum membuat duplikat. Jangan menambah plugin, sistem tracking, atau goal tambahan tanpa diminta. Pertahankan tema Nebula, CSS snippet `secondbrain`, dan fitur Day Planner.
