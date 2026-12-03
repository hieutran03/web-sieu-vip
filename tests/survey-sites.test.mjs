import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { SITE_PRECISIONS, SURVEY_SITES, siteForDocument } from "../src/data/surveySites.js";

const catalog = JSON.parse(fs.readFileSync(new URL("../src/data/documentCatalog.json", import.meta.url), "utf8"));
const provinces = JSON.parse(fs.readFileSync(new URL("../src/data/vietnamProvinces.geo.json", import.meta.url), "utf8"));
const locatedDocs = catalog.documents.filter((doc) => doc.provinceSlug && doc.zoneSlug);

function ringContains(ring, [x, y]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function provinceAt(lng, lat) {
  const feature = provinces.features.find((item) =>
    item.geometry.coordinates.some(([outer, ...holes]) => ringContains(outer, [lng, lat]) && !holes.some((hole) => ringContains(hole, [lng, lat])))
  );
  return feature?.properties.slug ?? null;
}

test("every located record belongs to exactly one survey site of its own zone", () => {
  for (const doc of locatedDocs) {
    const site = siteForDocument(doc);
    assert.ok(site, `no survey site for ${doc.relPath}`);
    assert.equal(site.provinceSlug, doc.provinceSlug, doc.relPath);
    assert.equal(site.zone, doc.zoneSlug, doc.relPath);
  }
});

test("every survey site has records and a known precision", () => {
  assert.equal(new Set(SURVEY_SITES.map((site) => site.key)).size, SURVEY_SITES.length, "site keys must be unique");
  for (const site of SURVEY_SITES) {
    assert.ok(locatedDocs.some((doc) => siteForDocument(doc)?.key === site.key), `${site.key} has no records`);
    assert.ok(SITE_PRECISIONS.includes(site.precision), `${site.key} precision ${site.precision}`);
    assert.match(site.source, /^https:\/\/www\.(openstreetmap\.org|wikidata\.org)\//, `${site.key} source`);
  }
});

test("every survey site lies inside its province", () => {
  for (const site of SURVEY_SITES) {
    assert.equal(provinceAt(site.lng, site.lat), site.provinceSlug, `${site.key} at ${site.lat},${site.lng}`);
  }
});

test("a point in the wrong province is caught", () => {
  // Tân Bình industrial park of Bình Dương once geocoded to Tân Bình district of Ho Chi Minh City.
  assert.notEqual(provinceAt(106.61265, 10.81222), "binh-duong");
});
