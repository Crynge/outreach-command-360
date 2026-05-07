import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const icebreakerSchema = JSON.parse(await readFile(join(here, "schemas", "icebreaker.schema.json"), "utf8"));
const funnelSchema = JSON.parse(await readFile(join(here, "schemas", "funnel-evaluation.schema.json"), "utf8"));

if (!icebreakerSchema.required?.includes("opener") || !icebreakerSchema.properties?.confidence) {
  throw new Error("Icebreaker schema is missing required production fields.");
}

if (!funnelSchema.required?.includes("htmlPreview") || !funnelSchema.properties?.matchedRules) {
  throw new Error("Funnel evaluation schema is missing required production fields.");
}

console.log("AI schema validation passed.");
