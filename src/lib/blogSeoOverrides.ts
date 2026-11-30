/** Curated metadata for the ten articles flagged by title/description CI #68.
 * Keep editorial titles, excerpts, URLs and content intact. The same override
 * feeds SSR and hydrated metadata; other routes retain their existing fallback.
 */
type BlogSeoOverride = { title: string; description?: string };

const OVERRIDES: ReadonlyMap<string, BlogSeoOverride> = new Map([
  ["automatizar-tarefas-com-ia-n8n-make", {"title":"Automação com IA: n8n, Make e Zapier | Técnico em Curitiba"}],
  ["backup-nuvem-empresas-qual-escolher", {"title":"Backup na nuvem para empresas: qual escolher? | Técnico em Curitiba","description":"Compare OneDrive, Google Drive e soluções como Acronis e Veeam para escolher o backup adequado aos arquivos e sistemas da sua empresa."}],
  ["comandos-linux-essenciais-iniciantes", {"title":"50 comandos Linux essenciais para iniciantes | Técnico em Curitiba","description":"Aprenda 50 comandos do terminal Linux com exemplos de navegação, arquivos, busca, permissões, processos e configuração de rede."}],
  ["como-atualizar-windows-corretamente", {"title":"Como atualizar o Windows 11 com segurança | Técnico em Curitiba"}],
  ["como-bloquear-acesso-internet-criancas", {"title":"Controle parental: bloquear Wi-Fi por horário | Técnico em Curitiba"}],
  ["como-bloquear-numero-celular", {"title":"Bloquear telemarketing no Android e iPhone | Técnico em Curitiba"}],
  ["como-cadastrar-preciso-de-um", {"title":"Como se cadastrar no Preciso de Um | Técnico em Curitiba"}],
  ["como-clonar-hd-para-ssd", {"title":"Como clonar HD para SSD sem perder dados | Técnico em Curitiba"}],
  ["como-conectar-celular-tv", {"title":"Conectar celular à TV: 4 formas com e sem cabo | Técnico em Curitiba"}],
  ["como-conectar-wifi-tv-nao-conecta", {"title":"Smart TV não conecta ao Wi-Fi: 8 soluções | Técnico em Curitiba"}],
]);

export function getBlogSeoOverride(slug: string | undefined): BlogSeoOverride | undefined {
  return slug ? OVERRIDES.get(slug) : undefined;
}
