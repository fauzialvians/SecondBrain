---
type: quran-source
kind: quran-text-api
url: https://api.quran.com/
---

# Quran.com API

## Identitas sumber

- **Jenis:** API teks Al-Qur’an dan data ayat.
- **Penyelenggara:** Quran.com.
- **Endpoint teks Imlaei per surah:** `https://api.quran.com/api/v4/quran/verses/imlaei?chapter_number=N`; contoh [chapter 96](https://api.quran.com/api/v4/quran/verses/imlaei?chapter_number=96).
- **Endpoint teks Uthmani per surah:** `https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=N`; contoh [chapter 96](https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=96).
- **Endpoint data kata per surah:** `https://api.quran.com/api/v4/verses/by_chapter/N?language=id&words=true&word_fields=text_imlaei`; dipakai untuk token, gloss Indonesia, dan transliterasi kata.
- **Dipakai untuk:** teks ayat pada halaman surah dan ayat, serta token/gloss kata pada halaman ayat dan lafaz.

## Batasan

- Endpoint teks yang dipakai vault menyediakan teks ayat. Quran.com API juga memiliki resource terjemahan/tafsir terpisah, tetapi jurnal Al-‘Alaq memakai terjemahan dan tafsir ringkas dari [[05 Sumber/Al-Quran/Bimas Islam Kemenag]].
- Vault ini memakai teks Imlaei agar konsisten dengan ortografi catatan awal. Teks Uthmani tetap tercatat sebagai pembanding mushaf.
- Endpoint per surah tidak menyertakan basmalah pembuka untuk surah 78–114; basmalah pada halaman surah mengikuti teks Imlaei 1:1 dan ditulis tanpa nomor ayat.
- Jika memakai mushaf cetak tertentu, cocokkan teks dan catat edisi mushaf itu secara terpisah.

## Catatan yang memakai sumber ini

- Halaman surah Juz 30, yaitu surah 78–114 dalam folder `03 Al-Quran/Surah/`.
- Halaman ayat Al-‘Alaq 96:1–19 dalam folder `03 Al-Quran/Ayat/096 Al-Alaq/`.
- Halaman ayat untuk surah 97, 103, 105, 106, 108, 109, 110, 112, 113, dan 114 dalam folder `03 Al-Quran/Ayat/`.
