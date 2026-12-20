import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("gallery previews have no scrollbars - overflow hidden", async () => {
  // This guards the CSS setting; wheel and touch behavior need a real browser.
  const css = await readFile(new URL("../src/gallery.css", import.meta.url), "utf8");
  const declaration = css.match(/\.stage-content\s*\{([^}]*)\}/)?.[1];
  assert.ok(declaration, "the gallery preview rule should exist");
  assert.match(declaration, /(?:^|;)\s*overflow:\s*hidden\s*;/);
  assert.match(declaration, /(?:^|;)\s*overscroll-behavior:\s*contain\s*;/);
});
