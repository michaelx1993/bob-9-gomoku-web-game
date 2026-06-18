import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("static page includes the playable Gomoku surface", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.match(html, /data-board/);
  assert.match(html, /data-current-player/);
  assert.match(html, /data-result/);
  assert.match(html, /data-reset/);
  assert.equal(html.includes('src="./src/game.js"'), true);
  assert.equal(html.includes('src="./src/app.js" defer'), true);
});

test("styles define a responsive 15-column board and mobile rules", async () => {
  const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");

  assert.equal(css.includes("grid-template-columns: repeat(15, 1fr);"), true);
  assert.equal(css.includes("aspect-ratio: 1;"), true);
  assert.equal(css.includes("@media (max-width: 640px)"), true);
  assert.equal(css.includes("min-height: 44px;"), true);
});
