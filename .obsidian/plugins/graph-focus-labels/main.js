"use strict";

const { Plugin } = require("obsidian");

// Graph Focus Labels — label node terfokus dan tetangga langsungnya
// diperbesar instan (tanpa animasi); keadaan netral normal.
//
// Mekanisme (renderer graph Obsidian 1.15, kelas internal):
// - fontSize teks PIXI per node tetap; zoom ditangani lewat scale per frame.
// - Mengubah text.style.fontSize + text.dirty = true memicu regenerasi
//   tekstur oleh PIXI pada frame berikutnya; renderer tidak menimpanya.
// - Node terfokus: renderer.getHighlightNode().
// - Tetangga: node.forward/reverse = object, key = id node tetangga.
const BOOST = 2.2;
const EPS = 0.15;
const INTERVAL_MS = 700;

module.exports = class GraphFocusLabelsPlugin extends Plugin {
  async onload() {
    // baseline fontSize asli per node (WeakMap: ikut hilang saat node dibuang)
    this._base = new WeakMap();
    // node yang sedang diboost per renderer key — cukup satu Set global
    // per renderer karena node tidak berpindah renderer.
    this._boosted = new Map(); // renderer -> Set(node)

    this._scan = this.scanAll.bind(this);
    this._reset = this.clearAll.bind(this);

    this.registerEvent(this.app.workspace.on("layout-change", this._scan));
    this.registerEvent(this.app.workspace.on("active-leaf-change", this._scan));
    this.registerEvent(this.app.workspace.on("resize", this._scan));
    this.registerEvent(this.app.workspace.on("quit", this._reset));

    // safety net: koreksi bila renderer meregenerasi teks di luar pointermove
    this.registerInterval(window.setInterval(this._scan, INTERVAL_MS));

    this.app.workspace.onLayoutReady(() => this.scanAll());
  }

  onunload() {
    this.clearAll();
    this._boosted.clear();
  }

  forEachRenderer(fn) {
    for (const type of ["graph", "localgraph"]) {
      for (const leaf of this.app.workspace.getLeavesOfType(type)) {
        const r = leaf.view && leaf.view.renderer;
        if (r && Array.isArray(r.nodes)) fn(r);
      }
    }
  }

  scanAll() {
    this.forEachRenderer((r) => this.scanRenderer(r));
  }

  clearAll() {
    this.forEachRenderer((r) => {
      const set = this._boosted.get(r);
      if (!set) return;
      for (const n of set) this.applyFont(n, false);
      set.clear();
    });
  }

  scanRenderer(renderer) {
    const focused =
      typeof renderer.getHighlightNode === "function"
        ? renderer.getHighlightNode()
        : null;

    const wanted = new Set();
    if (focused && focused.text) {
      wanted.add(focused);
      const byId = new Map();
      for (const n of renderer.nodes) byId.set(n.id, n);
      for (const map of [focused.forward, focused.reverse]) {
        if (!map) continue;
        for (const key of Object.keys(map)) {
          const n = byId.get(key);
          if (n && n.text) wanted.add(n);
        }
      }
    }

    let set = this._boosted.get(renderer);
    if (!set) {
      set = new Set();
      this._boosted.set(renderer, set);
    }

    // lepas boost dari node yang tidak lagi diinginkan
    for (const n of [...set]) {
      if (!wanted.has(n)) {
        this.applyFont(n, false);
        set.delete(n);
      }
    }
    // boost + penegakan kontinu: applyFont idempoten (hanya menulis bila
    // ukuran menyimpang), jadi aman dipanggil tiap scan — tahan terhadap
    // regenerasi teks oleh renderer
    for (const n of wanted) {
      this.applyFont(n, true);
      set.add(n);
    }
  }

  applyFont(node, boost) {
    const t = node.text;
    if (!t || !t.style) return;
    let base = this._base.get(node);
    if (typeof base !== "number") {
      // baseline = fontSize saat ini bila belum diboost; kalau sedang
      // diboost (teks diregenerasi renderer), dekati dengan membalik BOOST
      base = boost ? t.style.fontSize : t.style.fontSize;
      this._base.set(node, base);
    }
    const target = boost ? base * BOOST : base;
    if (Math.abs(t.style.fontSize - target) > EPS) {
      t.style.fontSize = target;
      t.dirty = true;
    }
  }
};
