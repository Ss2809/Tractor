import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "beatverse-offline",
      apply: "build",
      writeBundle({ dir }) {
        const files = readdirSync(dir, { recursive: true, withFileTypes: true })
          .filter(file => file.isFile() && !["sw.js", "music-icon1.png", "_redirects"].includes(file.name))
          .map(file => (file.parentPath.slice(dir.length) + "/" + file.name).replaceAll("\\", "/")).sort();
        const worker = readFileSync("public/sw.js", "utf8");
        const hash = createHash("sha256").update(worker);
        for (const file of files) hash.update(file).update(readFileSync(dir + file));
        writeFileSync(dir + "/sw.js", worker.replace("/*files*/[]", JSON.stringify(files))
          .replace("BUILD_ID", hash.digest("hex").slice(0, 16)));
      },
    },
  ],
});
