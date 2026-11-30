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

test("polos empresariais: apenas páginas de bairro publicadas recebem link", () => {
  const page = read("src/pages/EmpresaTICuritiba.tsx");
  const block = page.match(/const BAIRROS_COMERCIAIS:[^=]+ = \[([\s\S]*?)\];/)?.[1];
  assert.ok(block, "lista explícita de polos");
  const entries = [...block.matchAll(/\{ nome: "([^"]+)", path: ("[^"]+"|null) \}/g)]
    .map((m) => [m[1], m[2] === "null" ? null : JSON.parse(m[2])]);
  assert.deepEqual(entries, [
    [
      "Batel",
      "/bairros/batel"
    ],
    [
      "Centro",
      "/bairros/centro"
    ],
    [
      "Centro Cívico",
      null
    ],
    [
      "Alto da Glória",
      "/bairros/alto-da-gloria"
    ],
    [
      "Água Verde",
      "/bairros/agua-verde"
    ],
    [
      "Ecoville",
      null
    ],
    [
      "Champagnat",
      null
    ],
    [
      "Rebouças",
      "/bairros/reboucas"
    ]
  ]);
  const urls = sitemapPaths("public/sitemap-bairros.xml");
  for (const [, path] of entries) if (path) assert.ok(urls.has(path), `destino fora do sitemap: ${path}`);
  assert.match(page, /BAIRROS_COMERCIAIS\.map\(\(b\) => b\.path \? \(/);
  assert.match(page, /to=\{b\.path\}/);
  assert.doesNotMatch(page, /to=\{\s*`\/bairros\/\$\{b\.slug\}/);
});


test("suporte empresarial: link de manutenção de computadores tem destino canônico", () => {
  const page = read("src/pages/SuporteEmpresas.tsx");
  assert.match(page, /to: "\/servicos\/conserto-pc-notebook"/);
  assert.doesNotMatch(page, /to: "\/servicos\/manutencao-de-computador"/);
  assert.ok(sitemapPaths("public/sitemap-servicos.xml").has("/servicos/conserto-pc-notebook"));
});

test("manutenção de notebook: serviços e bairros usam destinos publicados e Ecoville permanece texto", () => {
  const page = read("src/pages/ManutencaoNotebookPCCuritiba.tsx");
  const services = sitemapPaths("public/sitemap-servicos.xml");
  for (const path of [
    "/servicos/conserto-pc-notebook/batel",
    "/servicos/conserto-pc-notebook/cic",
    "/servicos/conserto-pc-notebook/portao",
    "/servicos/formatacao-computador/centro",
    "/servicos/formatacao-computador/portao",
    "/servicos/remocao-virus/batel"
  ]) {
    assert.ok(page.includes(`to: "${path}"`), path);
    assert.ok(services.has(path), `destino fora do sitemap: ${path}`);
  }
  assert.doesNotMatch(page, /to: "\/servico-bairro\//);
  assert.match(page, /\{ nome: "Ecoville", slug: null \}/);
  assert.match(page, /BAIRROS_FOCO\.map\(\(b\) => b\.slug \?/);
  assert.match(page, /to="\/coleta-e-entrega"/);
  assert.doesNotMatch(page, /to="\/coleta-entrega"/);
  assert.ok(sitemapPaths("public/sitemap-main.xml").has("/coleta-e-entrega"));
});
