#!/usr/bin/env node
/**
 * Valida a consistência da marca nas fontes reais do shell SSR e dos schemas.
 * TanStack Start não gera necessariamente dist/index.html: o head é definido
 * em src/routes/__root.tsx e os grafos globais em src/lib/jsonLd.ts.
 *
 * Uso: node scripts/check-brand-consistency.mjs
 *   BRAND override via env BRAND
 */
import fs from "node:fs";

const BRAND = process.env.BRAND || "Técnico em Curitiba";
const rootPath = "src/routes/__root.tsx";
const schemaPath = "src/lib/jsonLd.ts";
const b2bPath = "src/pages/SuporteEmpresas.tsx";
const errors = [];

function readSource(file) {
  if (!fs.existsSync(file)) {
    errors.push(`Fonte obrigatória ausente: ${file}`);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

const root = readSource(rootPath);
const schemas = readSource(schemaPath);
const b2b = readSource(b2bPath);

const og = root.match(/property:\s*"og:site_name"\s*,\s*content:\s*"([^"]+)"/);
if (!og) errors.push(`${rootPath}: og:site_name não encontrado no head SSR`);
else if (og[1].trim() !== BRAND) errors.push(`${rootPath}: og:site_name = "${og[1]}" (esperado "${BRAND}")`);

const localBusiness = schemas.match(/export const localBusinessSchema\s*=\s*\{[\s\S]*?\bname:\s*"([^"]+)"/);
const organization = schemas.match(/export const organizationSchema\s*=\s*\{[\s\S]*?\bname:\s*"([^"]+)"/);
const b2bProvider = b2b.match(/const baseProvider\s*=\s*\{[\s\S]*?\bname:\s*"([^"]+)"/);

for (const [label, match, file] of [
  ["LocalBusiness.name", localBusiness, schemaPath],
  ["Organization.name", organization, schemaPath],
  ["SuporteEmpresas.baseProvider.name", b2bProvider, b2bPath],
]) {
  if (!match) errors.push(`${file}: ${label} não encontrado`);
  else if (match[1].trim() !== BRAND) errors.push(`${file}: ${label} = "${match[1]}" (esperado "${BRAND}")`);
}

if (!root.includes("localBusinessSchema") || !root.includes("organizationSchema")) {
  errors.push(`${rootPath}: schemas globais não estão conectados ao head SSR`);
}

if (errors.length) {
  console.error(`\n✗ Brand consistency FAILED (${errors.length} divergências):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(`✓ Brand consistency OK: og:site_name, Organization, LocalBusiness e provider consistentes com "${BRAND}".`);
