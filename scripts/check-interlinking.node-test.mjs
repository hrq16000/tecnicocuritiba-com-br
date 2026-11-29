import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const sitemapPaths = (path) => new Set([...read(path).matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => new URL(m[1]).pathname));

const expected = [
  "/problemas/computador-nao-liga-curitiba",
  "/problemas/computador-lento-curitiba",
  "/problemas/computador-travando-curitiba",
  "/problemas/computador-com-tela-preta-curitiba",
  "/problemas/pc-superaquecendo-curitiba",
  "/problemas/notebook-nao-liga-curitiba",
  "/problemas/notebook-lento-curitiba",
  "/problemas/notebook-com-agua-ou-liquido-curitiba",
  "/problemas/notebook-com-tela-quebrada-curitiba",
  "/problemas/tv-nao-liga-curitiba",
  "/problemas/tv-com-som-sem-imagem-curitiba",
  "/problemas/placa-mae-queimada",
  "/problemas/gpu-desgastada",
  "/problemas/upgrade-deu-problema",
  "/problemas/computador-com-virus-curitiba",
  "/problemas/windows-lento-curitiba",
  "/problemas/vale-a-pena-consertar-computador",
  "/problemas/assistencia-tecnica-urgente-curitiba"
];

test("InterlinkingBlock: 18 destinos de problemas publicados e sem caminhos legados", () => {
  const source = read("src/components/InterlinkingBlock.tsx");
  const block = source.match(/const problemaLinks = \[([\s\S]*?)\];/)?.[1];
  assert.ok(block, "lista de problemas");
  const hrefs = [...block.matchAll(/to: "([^"]+)"/g)].map((m) => m[1]);
  const urls = sitemapPaths("public/sitemap-problemas.xml");
  assert.equal(hrefs.length, new Set(hrefs).size, "sem destinos duplicados");
  for (const path of expected) {
    assert.ok(hrefs.includes(path), `link ausente: ${path}`);
    assert.ok(!hrefs.includes(path.replace("/problemas", "")), `link legado: ${path}`);
  }
  for (const path of hrefs) {
    assert.ok(path.startsWith("/problemas/") && urls.has(path), `destino fora do sitemap: ${path}`);
  }
});

test("guia: preço aponta à página canônica publicada", () => {
  const guide = read("src/pages/guias/ComoEscolherTecnicoPrecoPrazo.tsx");
  assert.match(guide, /to="\/precos-e-politicas"/);
  assert.doesNotMatch(guide, /to="\/precos"/);
  assert.ok(sitemapPaths("public/sitemap-main.xml").has("/precos-e-politicas"));
});


test("conserto de placa: três destinos de reparos publicados, sem links legados", () => {
  const page = read("src/pages/servicos/ConsertoPlaca.tsx");
  const hrefs = [...page.matchAll(/to: "([^"]+)"/g)].map((m) => m[1]);
  const urls = sitemapPaths("public/sitemap-problemas.xml");
  for (const path of [
    "/problemas/reparo-placa-mae-notebook-curitiba",
    "/problemas/reparo-placa-mae-celular-curitiba",
    "/problemas/reparo-placa-principal-tv-curitiba"
  ]) {
    assert.equal(hrefs.filter((href) => href === path).length, 1, path);
    assert.ok(urls.has(path), `destino fora do sitemap: ${path}`);
    assert.ok(!hrefs.includes(path.replace("/problemas", "")), `link legado: ${path}`);
  }
});

test("segurança dos dados: suporte empresarial aponta ao serviço canônico", () => {
  const page = read("src/pages/SegurancaDados.tsx");
  assert.ok(page.includes('to="/suporte-empresas"'), "link canônico ausente");
  assert.ok(!page.includes('to="/servicos/suporte-tecnico-empresarial"'), "link legado presente");
  assert.ok(sitemapPaths("public/sitemap-main.xml").has("/suporte-empresas"));
});
