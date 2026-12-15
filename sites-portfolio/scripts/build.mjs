import { mkdir, readFile, writeFile } from "node:fs/promises";

const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
  "/sms-opt-in-proof": ["sms-opt-in-proof.html", "text/html; charset=utf-8"],
  "/sms-opt-in": ["sms-opt-in.html", "text/html; charset=utf-8"],
  "/sms-terms": ["sms-terms.html", "text/html; charset=utf-8"],
  "/privacy": ["privacy.html", "text/html; charset=utf-8"],
  "/chat.js": ["chat.js", "text/javascript; charset=utf-8"],
};
const assets = {};
for (const [route, [file, type]] of Object.entries(files)) {
  assets[route] = [await readFile(new URL("../web/" + file, import.meta.url), "utf8"), type];
}
const worker = await readFile(new URL("../worker/index.mjs", import.meta.url), "utf8");
const output = new URL("../dist/server/", import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL("index.js", output), "const assets = " + JSON.stringify(assets) + ";\n" + worker);
