import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

/** GitHub Pages serves the site from a folder named after the repository. */
const base = `${process.env.BASE_PATH ?? ""}/`;

export default defineConfig({ base, plugins: [vue()] });
