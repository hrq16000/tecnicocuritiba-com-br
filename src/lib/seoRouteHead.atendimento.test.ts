import { describe, expect, it } from "vitest";
import { CIDADES } from "./servicoCidadeData";
import { listAllAtendimentoBairroPaths } from "./atendimentoBairrosData";
import { atendimentoHead, seoForPath } from "./seoRouteHead";

describe("atendimento route SEO (SSR and client)", () => {
  const routes = [
    ...CIDADES.map(({ slug }) => ({ path: `/atendimento/${slug}`, city: slug, bairro: undefined })),
    ...listAllAtendimentoBairroPaths().map(({ cidade, bairro }) => ({
      path: `/atendimento/${cidade}/${bairro}`, city: cidade, bairro,
    })),
  ];

  it("uses curated locality metadata on every published city/bairro pair", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const { path, city, bairro } of routes) {
      const meta = seoForPath(path);
      expect(meta, path).not.toBeNull();
      expect(meta, path).toEqual(atendimentoHead(city, bairro));
      expect(meta?.canonical).toBe(`https://tecnicocuritiba.com.br${path}`);
      expect(meta!.title.length).toBeGreaterThanOrEqual(25);
      expect(meta!.title.length).toBeLessThanOrEqual(70);
      expect(meta!.description.length).toBeGreaterThanOrEqual(70);
      expect(meta!.description.length).toBeLessThanOrEqual(175);
      expect(meta!.description).toContain("R$ 99,99");
      expect(meta!.ogImage).toContain("photo-1531482615713-2afd69097998");
      titles.add(meta!.title);
      descriptions.add(meta!.description);
    }
    expect(titles.size).toBe(routes.length);
    expect(descriptions.size).toBe(routes.length);
  });

  it("preserves accented locality names and rejects unsupported pairs", () => {
    expect(seoForPath("/atendimento/curitiba/agua-verde/?utm_source=teste")?.title)
      .toContain("Água Verde, Curitiba");
    expect(seoForPath("/atendimento/almirante-tamandare/centro")?.title)
      .toContain("Centro, Almirante Tamandaré");
    expect(seoForPath("/atendimento/cidade-inexistente")).toBeNull();
    expect(seoForPath("/atendimento/curitiba/guatupe")).toBeNull();
    expect(seoForPath("/atendimento/curitiba/centro/invalido")).toBeNull();
  });
});
