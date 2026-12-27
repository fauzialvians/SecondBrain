"use strict";

// Mushaf Verse Blocks — rotasi warna 5 warna untuk ayat dalam paragraf mushaf.
//
// Arsitektur ganda:
// 1. LIVE PREVIEW: CodeMirror memiliki DOM tokennya sendiri; kelas yang dipasang
//    lewat DOM selalu dihapus CM. Karena itu pewarnaan link ayat memakai
//    Decoration CM — dihitung dari TEKS sumber baris mushaf dan diterapkan
//    oleh CM sendiri pada setiap render. Yang ditandai hanya bagian ALIAS
//    wikilink: bagian [[path| dan ]] di-collapse CM sebagai replaced range,
//    dan mark yang menutupinya terpotong.
// 2. Isi widget cm-html-embed (span.arabic-text ayat mentah, penanda ayat) dan
//    reading view tidak dikelola CM — aman ditag lewat DOM biasa.
//
// Rotasi: elemen ayat (link atau arabic-text) menaikkan nomor ayat; penanda ۝
// mewarisi warna ayat yang ditutupnya, jadi nomor menyatu dengan ayatnya.

const { Plugin } = require("obsidian");
const { ViewPlugin, Decoration } = require("@codemirror/view");
const { RangeSetBuilder } = require("@codemirror/state");

const LINE_SEL = "p, .cm-line";
const EL_SEL = "a.internal-link, .cm-hmd-internal-link, .verse-marker, span.arabic-text";

// --- bagian CM6: dekorasi dari teks sumber --------------------------------

const verseMark = [0, 1, 2, 3, 4].map((k) => Decoration.mark({ class: "sb-v" + k }));

// Satu elemen ayat: wikilink ayat, span arabic-text (ayat belum dipelajari),
// atau span penanda. Penanda tidak menaikkan nomor ayat.
const TOKEN_RE = /\[\[[^\]|]+\|[^\]]*\]\]|<span class="arabic-text">[^<]*<\/span>|<span class="verse-marker">[^<]*<\/span>/g;

function scanLine(items, lineText, lineFrom) {
  if (!lineText.includes("verse-marker")) return;
  TOKEN_RE.lastIndex = 0;
  let verse = -1;
  let m;
  while ((m = TOKEN_RE.exec(lineText))) {
    const tok = m[0];
    const isMarker = tok.indexOf("verse-marker") !== -1;
    if (!isMarker) verse++;
    if (verse < 0) continue;
    const k = verse % 5;
    if (tok.charAt(0) === "[") {
      const pipe = tok.indexOf("|");
      const aStart = m.index + pipe + 1;
      const aEnd = m.index + tok.length - 2;
      if (aEnd > aStart) {
        items.push({ from: lineFrom + aStart, to: lineFrom + aEnd, k });
      }
    }
  }
}

const mushafPlugin = ViewPlugin.fromClass(
  class {
    constructor(view) {
      this.decorations = this.buildDeco(view);
    }
    update(update) {
      if (update.docChanged || update.viewportChanged) {
        this.decorations = this.buildDeco(update.view);
      }
    }
    buildDeco(view) {
      try {
        const doc = view.state.doc;
        const items = [];
        const doneLines = new Set();
        // visibleRanges dapat tumpang tindih pada baris raksasa; baris mushaf
        // satu baris bisa ribuan karakter. Set mencegah pemindaian ganda.
        for (const range of view.visibleRanges) {
          let pos = doc.lineAt(range.from).number;
          const endLine = doc.lineAt(range.to).number;
          for (; pos <= endLine; pos++) {
            if (doneLines.has(pos)) continue;
            doneLines.add(pos);
            const line = doc.line(pos);
            scanLine(items, line.text, line.from);
          }
        }
        items.sort((a, b) => a.from - b.from);
        const builder = new RangeSetBuilder();
        let lastFrom = -1;
        for (const it of items) {
          if (it.from <= lastFrom) continue;
          builder.add(it.from, it.to, verseMark[it.k]);
          lastFrom = it.from;
        }
        return builder.finish();
      } catch (e) {
        return Decoration.none;
      }
    }
  },
  { decorations: (v) => v.decorations }
);

// --- bagian Obsidian -------------------------------------------------------

module.exports = class MushafVerseBlocksPlugin extends Plugin {
  async onload() {
    this.registerEditorExtension(mushafPlugin);

    this.app.workspace.onLayoutReady(() => {
      this.retagAll();
      this.registerEvent(this.app.workspace.on("layout-change", () => this.retagAll()));
      this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.retagAll()));
      this.registerEvent(this.app.workspace.on("editor-change", () => this.retagAll()));
      // cadangan untuk render lazy/virtualized di reading view
      this.registerInterval(window.setInterval(() => this.retagAll(), 3000));
    });
  }

  onunload() {
    for (const host of document.querySelectorAll(".quran-surah")) {
      for (const el of host.querySelectorAll("[class*=sb-v]")) {
        for (let k = 0; k < 5; k++) el.classList.remove("sb-v" + k);
      }
    }
  }

  // DOM tagging HANYA untuk elemen yang tidak dikelola CM:
  // - reading view: semua elemen ayat/penanda
  // - live preview: hanya isi widget cm-html-embed (arabic-text, penanda);
  //   token link milik CM tidak disentuh — itu wilayah dekorasi
  retagAll() {
    for (const host of document.querySelectorAll(".quran-surah")) {
      for (const line of host.querySelectorAll(LINE_SEL)) {
        if (!line.textContent.includes("۝")) continue;
        this.tagLine(line);
      }
    }
  }

  tagLine(line) {
    const inEditor = !!line.closest(".cm-content");
    const els = line.querySelectorAll(EL_SEL);
    let verse = -1;
    for (const el of els) {
      const isMarker = el.classList.contains("verse-marker");
      if (!isMarker) verse++;
      if (verse < 0) continue;
      if (inEditor && !el.closest(".cm-html-embed")) continue; // token milik CM
      const k = verse % 5;
      for (let c = 0; c < 5; c++) el.classList.toggle("sb-v" + c, c === k);
    }
  }
};
