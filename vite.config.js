export default {
  base: "./",
  build: { outDir: "docs", emptyOutDir: true },
  // MLT tiles (bvmap-koicha): Ortho Earth's documented switch that registers the "mlt" tile format.
  resolve: { alias: [{ find: "#tile-formats", replacement: "@ortho-earth/core/tileformats-mlt" }] },
  optimizeDeps: { exclude: ["@ortho-earth/globe", "@ortho-earth/core"] },
  worker: { format: "es" },
};
