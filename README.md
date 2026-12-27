# Second Brain

Second Brain adalah vault [Obsidian](https://obsidian.md) untuk pembelajaran berkelanjutan — merapikan pengetahuan, progres belajar, dan refleksi harian dalam satu sistem yang sederhana dipakai setiap hari.

## Tentang Proyek

Vault ini dirancang agar learner tidak mudah berhenti karena alur yang membingungkan atau terlalu banyak pemeliharaan. Prinsip utamanya:

- **Satu goal aktif** dengan hasil terukur, syarat selesai, dan satu langkah berikutnya.
- **Active recall, latihan, umpan balik, dan proyek kecil** — bukan rangkuman panjang.
- Belajar diukur dari penjelasan tanpa bantuan, penerapan yang benar, dan hasil yang selesai.
- Tidak ada streak yang menghukum; jika satu sesi terlewat, lanjut dari langkah berikutnya.

## Struktur Vault

| Folder | Isi |
| --- | --- |
| `00 Home.md` | Pusat: goal, Kanban, planner, tautan utama |
| `01 Inbox/` | Tangkapan cepat yang belum diproses |
| `02 Kendali/` | Goal aktif, task Kanban, proyek, panduan format |
| `03 Al-Quran/` | Kajian Al-Quran: surah, ayat, lafaz, akar kata, kaidah, tafsir, tadabbur |
| `04 Ilmu/` | Catatan konsep di luar kajian ayat per ayat |
| `05 Sumber/` | Satu catatan per sumber (teks ayat, terjemahan, tafsir, morfologi) |
| `06 Harian/` | Catatan sesi dan blok Day Planner |
| `07 Review/` | Rekap mingguan singkat berbasis bukti |
| `90 Arsip/` | Goal/proyek/catatan yang selesai atau tidak aktif |
| `Templates/` | Formulir catatan siap pakai |

## Sorotan: Kajian Al-Quran

Bagian terbesar vault adalah kajian Al-Quran yang ketat secara akurasi:

- Teks ayat bersumber dari [Quran.com API](https://quran.com) dan disalin **byte-persis** — tanpa parafrase, normalisasi, atau hafalan model.
- Terjemahan dan tafsir ringkas merujuk ke Bimas Islam Kemenag.
- Morfologi kata merujuk ke Quranic Arabic Corpus; akar kata ke referensi akar di `03 Al-Quran/Akar Kata/`.
- Satu halaman per ayat dengan workflow **Baca → Pahami → Refleksi → Tindakan**, dan satu halaman per bentuk gramatikal (lafaz) canonical beserta kaidah bahasanya.

Aturan lengkapnya terdokumentasi di [`AGENTS.md`](AGENTS.md) — berguna juga sebagai panduan jika vault ini dipakai atau dikembangkan bersama AI agent.

## Tangkapan Layar

![Tampilan vault Second Brain di Obsidian](screenshot-vault.png)

## Cara Pakai

1. Install [Obsidian](https://obsidian.md).
2. Clone repository ini.
3. Di Obsidian: **Open folder as vault** → pilih folder hasil clone.
4. Buka `00 Home.md` sebagai titik mulai.

## Lisensi

Konten catatan adalah milik pribadi pemilik vault. Silakan fork untuk penggunaan pribadi; mohon tidak mengklaim ulang isi catatan.
