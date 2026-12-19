import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/portfolio/",
  appType: "mpa",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        notFound: resolve(__dirname, "404.html"),
        cinema4d: resolve(__dirname, "cinema-4d/index.html"),
        bureau: resolve(__dirname, "bureau/index.html"),
        bukmi: resolve(__dirname, "bukmi/index.html"),
      },
    },
  },
});
