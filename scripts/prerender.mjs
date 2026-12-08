// Derlemeden sonra çalışır: React sayfasını HTML'e çevirip dist/index.html içine yazar.
// Sonuç: Google, Bing, WhatsApp vb. sayfanın içeriğini JavaScript çalıştırmadan görür.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = path.join(root, "dist", "index.html");
const serverEntry = path.join(root, "dist-server", "entry-server.js");

const { render } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(templatePath, "utf-8");

if (!template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html içinde <!--app-html--> işareti bulunamadı.");
}

const html = template.replace("<!--app-html-->", render());
fs.writeFileSync(templatePath, html);
fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });

console.log("✓ Prerender tamam: dist/index.html artık sayfa içeriğini içeriyor.");
