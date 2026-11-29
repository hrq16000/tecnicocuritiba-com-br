import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// O rodapé escolhe URLs pseudoaleatoriamente por página. Valide toda a lista
// de links de problemas, não apenas os selecionados pela amostra do crawler.
test("rodapé: seis destinos de problemas usam o caminho canônico publicado no sitemap", () => {
  const footer = readFileSync("src/components/Footer.tsx", "utf8");
  const block = footer.match(/const procedimentosTvLinks = \[([\s\S]*?)\];/)?.[1];
  assert.ok(block, "lista de procedimentos do rodapé");
  const hrefs = [...block.matchAll(/to: "([^"]+)"/g)].map((m) => m[1]);
  const urls = new Set([...readFileSync("public/sitemap-problemas.xml", "utf8")
    .matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
  const expected = [
    "/problemas/reparo-placa-principal-tv-curitiba",
    "/problemas/reparo-placa-mae-notebook-curitiba",
    "/problemas/reparo-placa-mae-celular-curitiba",
    "/problemas/tv-listras-na-tela-curitiba",
    "/problemas/tv-listras-horizontais-verticais-conserto-curitiba",
    "/problemas/por-que-conserto-placa-mae-custa-caro-curitiba"
  ];
  for (const path of expected) {
    assert.equal(hrefs.filter((href) => href === path).length, 1, path);
    assert.ok(urls.has(path), `destino fora do sitemap: ${path}`);
    assert.ok(!hrefs.includes(path.replace("/problemas", "")), `caminho legado inválido: ${path}`);
  }
});
