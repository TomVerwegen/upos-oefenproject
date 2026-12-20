// Controleert of de pagina de basis bevat. Draait met: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("src/index.html", "utf8");

test("pagina is in het Nederlands", () => {
  assert.match(html, /<html lang="nl">/);
});

test("pagina heeft een titel", () => {
  assert.match(html, /<title>UPOS oefenproject<\/title>/);
});

test("pagina toont een versienummer", () => {
  assert.match(html, /id="versie">Versie \d+</);
});
