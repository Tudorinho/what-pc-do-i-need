import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import vue from "@vitejs/plugin-vue";
import { defineConfig, type Plugin } from "vite";

/** GitHub Pages serves the site from a folder named after the repository. */
const base = `${process.env.BASE_PATH ?? ""}/`;

/** GitHub Pages only serves files that exist, so each page gets a copy of the app under its own address. */
const pages = { builds: "Recommended builds", "good-to-know": "Good to know" };

function onePagePerAddress(): Plugin {
  return {
    name: "one-page-per-address",
    apply: "build",
    closeBundle() {
      const app = readFileSync("dist/index.html", "utf8");
      for (const [path, title] of Object.entries(pages)) {
        mkdirSync(`dist/${path}`, { recursive: true });
        writeFileSync(`dist/${path}/index.html`, app.replace("<title>", `<title>${title} | `));
      }
      writeFileSync("dist/404.html", app);
    },
  };
}

export default defineConfig({ base, plugins: [vue(), onePagePerAddress()] });
