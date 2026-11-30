import { describe, expect, it } from "vitest";
import { getBlogSeoOverride } from "./blogSeoOverrides";

const affected = [
  {
    "slug": "automatizar-tarefas-com-ia-n8n-make",
    "excerpt": "Crie automações poderosas conectando IA a planilhas, e-mails, WhatsApp e CRMs sem precisar programar."
  },
  {
    "slug": "backup-nuvem-empresas-qual-escolher",
    "excerpt": "Comparativo entre OneDrive, Google Drive e soluções profissionais."
  },
  {
    "slug": "comandos-linux-essenciais-iniciantes",
    "excerpt": "Guia definitivo de comandos do terminal."
  },
  {
    "slug": "como-atualizar-windows-corretamente",
    "excerpt": "Atualização do Windows travando ou dando erro? Aprenda como atualizar o Windows 11 corretamente. Suporte técnico em Curitiba se precisar."
  },
  {
    "slug": "como-bloquear-acesso-internet-criancas",
    "excerpt": "Filhos online o dia inteiro? Aprenda como bloquear o Wi-Fi em horários no próprio roteador, sem instalar app. Configuração ajudada em Curitiba."
  },
  {
    "slug": "como-bloquear-numero-celular",
    "excerpt": "Cansado de ligações de telemarketing e spam? Aprenda como bloquear números no celular um a um ou em lista. Funciona em qualquer aparelho."
  },
  {
    "slug": "como-cadastrar-preciso-de-um",
    "excerpt": "Passo a passo completo para profissionais de qualquer ramo se cadastrarem gratuitamente na plataforma."
  },
  {
    "slug": "como-clonar-hd-para-ssd",
    "excerpt": "Migração segura de disco com clonagem setor a setor usando ferramentas profissionais."
  },
  {
    "slug": "como-conectar-celular-tv",
    "excerpt": "Aprenda como espelhar o celular na Smart TV usando Chromecast, HDMI, Miracast ou AirPlay. Funciona com Android e iPhone."
  },
  {
    "slug": "como-conectar-wifi-tv-nao-conecta",
    "excerpt": "Smart TV não acha sua rede Wi-Fi ou desconecta sozinha? Veja 8 soluções testadas. Atendimento técnico em domicílio em Curitiba."
  }
] as const;

describe("curated blog SEO metadata", () => {
  it("passes the existing bounds and is unique across the ten reported routes", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const { slug, excerpt } of affected) {
      const seo = getBlogSeoOverride(slug);
      expect(seo, slug).toBeDefined();
      const title = seo!.title;
      const description = seo!.description ?? excerpt;
      expect(title.length, slug).toBeGreaterThanOrEqual(25);
      expect(title.length, slug).toBeLessThanOrEqual(70);
      expect(description.length, slug).toBeGreaterThanOrEqual(70);
      expect(description.length, slug).toBeLessThanOrEqual(175);
      expect(title).toContain(" | Técnico em Curitiba");
      titles.add(title);
      descriptions.add(description);
    }
    expect(titles.size).toBe(affected.length);
    expect(descriptions.size).toBe(affected.length);
  });

  it("preserves defaults for other and unknown slugs", () => {
    expect(getBlogSeoOverride("meu-computador-precisa-de-formatacao")).toBeUndefined();
    expect(getBlogSeoOverride("toString")).toBeUndefined();
    expect(getBlogSeoOverride(undefined)).toBeUndefined();
  });
});
