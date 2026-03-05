import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: "src",
  modules: ["@wxt-dev/module-svelte"],
  manifest: {
    name: "Lanbook Downloader",
    description: "Скачивайте книги с reader.lanbook.com в PDF.",
    permissions: ["cookies"],
  },
});
