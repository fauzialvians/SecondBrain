---
type: format-guide
---

# Panduan Format Catatan

## Jenis catatan

| Bagian vault | Peran | Isi utama | Bukan isi utama |
| --- | --- | --- | --- |
| `02 Kendali/`, `06 Harian/`, `07 Review/` | Kendali belajar | goal, task, jadwal, bukti, keputusan berikutnya | penjelasan ilmu panjang |
| `03 Al-Quran/`, `04 Ilmu/` | Ilmu | pemahaman, bukti, sumber, pertanyaan, refleksi | daftar perintah harian |
| `05 Sumber/` | Rujukan | identitas sumber, batasan, tautan, berkas | refleksi pribadi |
| `01 Inbox/`, `90 Arsip/` | Transit | tangkapan cepat atau catatan tidak aktif | goal aktif |

## Pola catatan ilmu

- Instruksi pemakaian ditulis dalam callout `> [!info]- Cara pakai` agar tidak tercampur dengan isi.
- `Pemahaman bersumber` berisi klaim yang dapat ditelusuri ke sumber.
- `Pertanyaan terbuka` berisi hal yang belum pasti atau perlu diperiksa. Jangan menjawabnya tanpa sumber.
- `Refleksi pribadi` berisi pengalaman atau makna pribadi; bukan tafsir.
- `Tindakan` hanya berisi langkah nyata yang bisa dilakukan atau doa.

## Pola catatan Qur’an

- **Halaman surah:** teks lengkap surah, ayat yang sudah dipelajari, pemahaman surah, pertanyaan lintas ayat, dan kemajuan.
- **Halaman ayat:** teks ayat, pemahaman bersumber, pertanyaan terbuka, refleksi, tindakan atau doa. Kajian lafaz bersifat opsional.
- **Halaman lafaz/akar:** identitas, analisis bersumber, kemunculan, dan pertanyaan terbuka.
- Teks Arab, token ayat, dan `Bentuk ayat` disalin persis dari sumber teks yang dicatat. Jangan mengetik ulang dari memori, mengubah harakat, atau menormalisasi Unicode; bentuk yang tampak sama dapat berbeda urutan byte. Transformasi untuk nama file atau bentuk canonical dilakukan pada salinan terpisah dan tidak boleh mengubah token sumber.
- Nama catatan lafaz memakai bentuk gramatikal canonical: bentuk identitas catatan setelah partikel/imbuhan non-inti dilepas, bukan selalu bentuk citation kamus. Untuk semua kelas kata, partikel penghubung/prefiks atau huruf jar yang menempel pada kata lain, artikel `ال` pada isim biasa, pronoun yang menempel di luar agreement fi‘il, serta lam/nun taukid tidak masuk identitas canonical; semuanya dicatat per kemunculan.
- Untuk fi‘il, pertahankan morfem agreement yang menjadi konjugasi inti, misalnya `قُلْ` pada [[قل - qul]], `اقْرَأْ` pada [[اقرأ - iqra]], `زُرْتُمْ`, atau `تَعْلَمُونَ`; jangan memakai bentuk citation `قَالَ` atau `قَرَأَ` bila bentuk pada ayat adalah fi‘il amr/konjugasi lain. Untuk isim, infleksi yang mengubah kerangka kata juga dipertahankan, misalnya `النَّفَّاثَاتِ` → [[نفاثات - naffaathaat]] dan `الْمَلَائِكَةُ` → [[ملائكة - malaaikah]]; akhiran jer/tanwin tidak masuk nama catatan. Untuk harf, pakai bentuk inti leksikal seperti `رَبِّكَ` → [[رب - rabb]].
- Pada bagian **Kemunculan dalam ayat** di halaman lafaz, tulis tiap kemunculan baru sebagai blok berlabel: **Bentuk ayat**, **Makna pada ayat**, **Fungsi gramatikal** bila bersumber (atau `belum diverifikasi`), **Imbuhan** bila ada, **Kaidah** bila relevan, **Morfologi QAC**, dan **Sumber**. Jangan membuat catatan lafaz terpisah hanya untuk case ending/tanwin atau kombinasi imbuhan; pola yang berulang diarahkan ke catatan kaidah. Format lama boleh dipertahankan saat menyunting catatan lama; migrasi format hanya bila diminta.
- Jangan buat halaman kosong untuk ayat yang belum dipelajari. Teks lengkap surah tetap tampil di halaman surah.
- Pada **Teks lengkap surah**, tulis ayat sebagai satu paragraf mushaf berurutan, bukan daftar nomor. Akhiri tiap ayat dengan `<span class="verse-marker">۝١</span>` memakai digit Arab sesuai nomor ayat. Basmalah pembuka ditulis terpisah tanpa nomor memakai teks persis ayat 1:1 dari sumber teks; jangan menambahkannya ke `text_imlaei` ayat pertama. Tambahkan `<span class="verse-marker">۩</span>` sebelum penanda nomor pada ayat sajdah hanya bila edisi mushaf yang dipakai menandainya. Arah RTL paragraf diatur lewat class `quran-surah` dan hook `.verse-marker`.
- Ayat yang sudah punya halaman ditulis sebagai wikilink full path dengan spasi setelah `|`, misalnya `[[03 Al-Quran/Ayat/114 An-Nas/قل أعوذ برب - 114-1| قُلْ أَعُوذُ بِرَبِّ النَّاسِ]]`. Jangan bungkus wikilink itu dengan span HTML karena Live Preview bisa menampilkannya sebagai teks mentah.
- Teks Arab ayat yang sudah dikaji perlafaz dapat dibagi per kata di dalam `<span class="arabic-text">…</span>`, dengan setiap kata menjadi wikilink ber-target lengkap ke halaman lafaz seperti pada [[03 Al-Quran/Ayat/096 Al-Alaq/اقرأ باسم ربك - 96-1#Teks ayat|Al-‘Alaq 96:1]].
- Dalam tabel kajian lafaz, gunakan wikilink basename tanpa alias, misalnya `[[اقرأ - iqra]]`; tanda `|` alias dapat memecah sel tabel.
- Warna kedudukan lafaz: fi‘il memakai `pos-fiil` hijau, isim memakai `pos-isim` biru, harf/jar memakai `pos-harf` oranye, dan status belum diverifikasi memakai `pos-belum` abu-abu.

## Aturan cepat

1. Rencana atau keputusan belajar → `02 Kendali` atau `06 Harian`.
2. Pemahaman atau ilmu → `03 Al-Quran` atau `04 Ilmu`.
3. Asal bukti atau berkas → `05 Sumber`.
4. Belum tahu harus ke mana → `01 Inbox`.
