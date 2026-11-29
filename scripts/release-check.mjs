import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { validateReleaseConfig } from "./release-config.mjs";
for (const file of [".env.production.local", ".env.local", ".env.production", ".env"]) {
  if (!existsSync(file)) continue;
  for (const [key, value] of Object.entries(parseEnv(readFileSync(file, "utf8")))) process.env[key] ??= value;
}
const optional = process.argv.includes("--optional");
const required = !optional || process.env.REQUIRE_PUBLISH_CONFIG === "1";
const issues = validateReleaseConfig(process.env);
if (issues.length) {
  const message = "İşletme ayarları tamamlanmadı:\n- " + issues.join("\n- ");
  if (required) {
    console.error(message);
    process.exitCode = 1;
  } else {
    console.warn(message + "\nDerleme mevcut bilgilerle devam ediyor. Gerçek işletme bilgileri daha sonra hosting değişkenlerinden güncellenebilir.");
  }
} else console.log("Yayın ayarları doğrulandı.");
