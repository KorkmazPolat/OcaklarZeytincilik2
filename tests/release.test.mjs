import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { validateReleaseConfig } from "../scripts/release-config.mjs";
const valid = { NEXT_PUBLIC_SITE_URL: "https://magaza.test", NEXT_PUBLIC_WHATSAPP_NUMBER: "905321112233", NEXT_PUBLIC_CONTACT_PHONE: "+90 532 111 22 33", NEXT_PUBLIC_CONTACT_ADDRESS: "Test Mahallesi, Test Sokak No: 12", NEXT_PUBLIC_WORKING_HOURS: "09:00–18:00", NEXT_PUBLIC_MAP_LATITUDE: "40.443", NEXT_PUBLIC_MAP_LONGITUDE: "27.755", SITE_PREVIEW: "false" };
test("Release requires verified business configuration", () => {
  assert.deepEqual(validateReleaseConfig(valid), []);
  assert.ok(validateReleaseConfig({}).length >= 7);
  assert.ok(validateReleaseConfig({ ...valid, NEXT_PUBLIC_WHATSAPP_NUMBER: "905551234567" }).length);
});
test("Release rejects preview mode, invalid coordinates and unsafe origins", () => {
  for (const value of ["http://magaza.test", "https://localhost", "https://example.com", "https://u:p@magaza.test", "https://magaza.test/path", "https://magaza.test/?q=x"]) assert.ok(validateReleaseConfig({ ...valid, NEXT_PUBLIC_SITE_URL: value }).length);
  assert.ok(validateReleaseConfig({ ...valid, SITE_PREVIEW: "true" }).length);
  assert.ok(validateReleaseConfig({ ...valid, NEXT_PUBLIC_MAP_LATITUDE: "91" }).length);
  assert.ok(validateReleaseConfig({ ...valid, NEXT_PUBLIC_MAP_LONGITUDE: "NaN" }).length);
});

test("Production builds allow unfinished business details unless validation is explicitly required", () => {
  const cwd = mkdtempSync(join(tmpdir(), "ocaklar-release-"));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("NEXT_PUBLIC_") && !["REQUIRE_PUBLISH_CONFIG", "SITE_PREVIEW", "VERCEL_ENV"].includes(key)));
  const script = fileURLToPath(new URL("../scripts/release-check.mjs", import.meta.url));
  const run = (args, extra = {}) => spawnSync(process.execPath, [script, ...args], { cwd, env: { ...env, VERCEL_ENV: "production", ...extra }, encoding: "utf8" });
  try {
    const build = run(["--optional"]);
    assert.equal(build.status, 0, build.stderr);
    assert.match(build.stderr, /Derleme mevcut bilgilerle devam ediyor/);
    assert.equal(run(["--optional"], { REQUIRE_PUBLISH_CONFIG: "1" }).status, 1);
    assert.equal(run([]).status, 1);
  } finally {
    rmdirSync(cwd);
  }
});
