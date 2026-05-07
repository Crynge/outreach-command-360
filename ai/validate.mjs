import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const schema = JSON.parse(await readFile(join(here, "schemas", "icebreaker.schema.json"), "utf8"));

if (!schema.required?.includes("opener") || !schema.properties?.confidence) {
  throw new Error("Icebreaker schema is missing required production fields.");
}

console.log("AI schema validation passed.");
