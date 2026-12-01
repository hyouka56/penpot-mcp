import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import test from "node:test";
import { getPluginAssetPath } from "./plugin-assets.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));

test("the official manifest remains global", async () => {
    const manifest = JSON.parse(await readFile(path.join(root, "packages/plugin/public/manifest.json"), "utf8"));
    assert.equal(manifest.scope, "global");
    assert.equal(manifest.code, "plugin-2.18.4.js");
});

test("the hosted manifest is workspace-scoped and uses the stable bundle", async () => {
    const manifest = JSON.parse(await readFile(path.join(root, "packages/plugin/public/manifest.workspace.json"), "utf8"));
    assert.equal(manifest.scope, "workspace");
    assert.equal(manifest.code, "plugin.js");
});

test("serves both manifests and stable plugin assets", () => {
    assert.equal(getPluginAssetPath("/manifest.json"), "manifest.json");
    assert.equal(getPluginAssetPath("/manifest.workspace.json"), "manifest.workspace.json");
    assert.equal(getPluginAssetPath("/plugin.js"), "plugin.js");
});

test("maps versioned release bundles to the current plugin bundle", () => {
    assert.equal(getPluginAssetPath("/plugin-2.18.4.js"), "plugin.js");
    assert.equal(getPluginAssetPath("/plugin-3.0.0-beta.1.js"), "plugin.js");
    assert.equal(getPluginAssetPath("/plugin-3.0.0+build.2.js"), "plugin.js");
});

test("serves safe public assets", () => {
    assert.equal(getPluginAssetPath("/assets/icon.svg"), "assets/icon.svg");
});

test("rejects traversal, nested asset paths, and unknown routes", () => {
    assert.equal(getPluginAssetPath("/assets/../secret"), null);
    assert.equal(getPluginAssetPath("/assets/nested/icon.svg"), null);
    assert.equal(getPluginAssetPath("/unknown.js"), null);
});
