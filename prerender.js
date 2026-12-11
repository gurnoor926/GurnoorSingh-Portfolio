// Writes the rendered page into dist/index.html so search engines see the content.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { render } from "./dist-server/server.js";

const file = "dist/index.html";
writeFileSync(file, readFileSync(file, "utf8").replace("<!--app-->", () => render()));
rmSync("dist-server", { recursive: true });
