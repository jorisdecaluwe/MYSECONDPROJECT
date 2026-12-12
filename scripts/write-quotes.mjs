import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { fetchQuotes } from "../server/quotes.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const target = join(root, "public", "quotes.json");
const quotes = await fetchQuotes();
await mkdir(dirname(target), { recursive: true });
await writeFile(target, `${JSON.stringify(quotes)}\n`);
