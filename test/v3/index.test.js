import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import build from "../../src/index.js";

const clientRoot = path.dirname(fileURLToPath(import.meta.url));
const outputRoot = path.join(clientRoot, "output");

const sourceRoot = path.join(clientRoot, "input", "source-of-truth");
const treePath = path.join(sourceRoot, "tree.json");
const templatePath = path.join(clientRoot, "input", "source-of-truth", "templates");

const tree = JSON.parse(fs.readFileSync(treePath, "utf8"));

test("V2 orchestrator builds complete application purely via AST and astring", () => {
    fs.rmSync(outputRoot, { recursive: true, force: true });

    const result = build({ tree, outputRoot, clientRoot, templatePath, sourceRoot });
});
