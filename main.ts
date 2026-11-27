// best-meal-ever — writes one sentence about the best meal ever had
// to /output/entry.txt (the make.fun program/v1 artifact path).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "At a plastic table in Bandung, my grandmother ladled soto ayam over rice while rain drummed the tin roof, and the steam smelled of lemongrass and home.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
