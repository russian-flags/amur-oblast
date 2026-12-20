import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const cityLoader = getFlagModuleLoader("belogorsk");
assert.equal(typeof cityLoader, "function");
assert.equal(getFlagModuleLoader(" BELOGORSK "), cityLoader);
assert.equal(getFlagModuleLoader("Белогорск"), cityLoader);
assert.equal(getFlagModuleLoader("SHIMANOVSK"), getFlagModuleLoader("shimanovsk"));
assert.equal(getFlagModuleLoader("Shimanovsk"), getFlagModuleLoader("shimanovsk"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("belogorsk"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const cityModule = await loadFlagModule("Belogorsk");
assert.equal(cityModule.default, cityModule.createImage);
assert.equal(typeof cityModule.createImage, "function");
assert.ok(cityModule.src.endsWith("/flags/belogorsk.svg"));

const moduleImage = cityModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/belogorsk.svg"));

const loadedImage = await loadFlagImage("BELOGORSK", {
  alt: "Lazy Belogorsk",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Belogorsk");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/belogorsk.svg"));

const aliasImage = await loadFlag("Shimanovsk", { alt: "Alias Shimanovsk" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Shimanovsk");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Amur Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Amur Oblast settlement: unknown/
);

const { settlements } = await import("../dist/index.js");
for (const {slug, code, nameRu} of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  assert.equal((await loadFlag(slug)).src, mod.src);
}
