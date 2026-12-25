// Bouwt de site: kopieert alles uit src/ naar dist/.
// Vercel publiceert daarna de map dist/.
import { cpSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
cpSync("src", "dist", { recursive: true });
console.log("Gebouwd: src/ → dist/");
