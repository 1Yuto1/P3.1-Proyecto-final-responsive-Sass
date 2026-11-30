import { defineConfig } from "vite";
import { resolve } from "node:path";

// Las páginas viven en /src (estructura pedida en la práctica).
// La compilación sale a /docs para servirla con GitHub Pages.
export default defineConfig({
  root: "src",
  base: "./", // rutas relativas: funciona en https://usuario.github.io/repositorio/
  build: {
    outDir: "../docs",
    emptyOutDir: true,
    // El sprite de iconos se referencia con <use href>, no puede ir en base64
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        producto: resolve(__dirname, "src/producto.html"),
        login: resolve(__dirname, "src/login.html"),
      },
    },
  },
});
