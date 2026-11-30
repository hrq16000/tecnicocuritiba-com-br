# Roadmap
- [x] Preparar uma capa 1200×630 por categoria dos 30 tutoriais, reutilizando fotos reais e a identidade visual da marca.
- [x] Exportar as capas e atualizar os campos de imagem das 30 postagens, listagens e metadados; validar links.

- [x] HOTFIX P0: rota splat entregando LegacyApp em entrada direta (200 válidas, 404 inválidas) + teste
- [x] Auditoria global de responsividade/lentidão: erros de carregamento corrigidos, sem quebra de layout em 4 tamanhos

## Checkpoint Rodada 20 — 30/11/2026

- **Feito/documentado:** AGENTS.md e contrato do motor/CRM na main; main consultada `d34d32db5d835411258c9967f26a9afc359a5357`. [PR #10](https://github.com/hrq16000/tecnicocuritiba-com-br/pull/10) continua aberta; HEAD atual `ecd56eab315fc7a45a72a001e40f789fa73a10f7` inclui correção do link de manutenção empresarial para /servicos/conserto-pc-notebook e teste de regressão. Em frente anterior, preview Nitro/Worker alinhado ao Wrangler 4.169.0/Node 22 para QA SSR.
- **Validado neste HEAD:** [Internal links PASS](https://github.com/hrq16000/tecnicocuritiba-com-br/actions/runs/46344037535). [CI](https://github.com/hrq16000/tecnicocuritiba-com-br/actions/runs/46344037484) ainda em andamento (build e lighthouse-heavy-posts). Não declarar a rodada homologada.
- **Bloqueado:** [Security](https://github.com/hrq16000/tecnicocuritiba-com-br/actions/runs/46344037480) falhou após instalação frozen bem-sucedida. Auditoria Bun apontou 7 high: browserslist 4.25.1 (afetado <=4.28.6), sharp 0.34.5 (afetado <0.35.5), vite 8.1.5 (afetado <=8.1.5 na série), zod 3.25.76/4.6.7 (advisory <4.6.6). Consultar os advisories do próprio log; verificar dependências transitivas e compatibilidade Zod antes de qualquer salto major. Atualizar manifest/lockfiles juntos, validar instalação frozen, audit, SSR/JSON-LD e regressões; não ignorar advisories nem enfraquecer o gate. Preservar PR #8 e #9, reconciliar deltas.
- **Pendente:** QA final 390/768/1440, gates e integração/publicação apenas após aprovação. Produção desta candidata não confirmada, nenhum deployment iniciado nesta etapa; manter release anterior. [Registro anterior](https://github.com/hrq16000/tecnicocuritiba-com-br/pull/10#issuecomment-7267406801). M1–M6 seguem fora do fechamento visual.

### Delta de correção de segurança — 30/11/2026

- A candidata da [PR #10](https://github.com/hrq16000/tecnicocuritiba-com-br/pull/10) recebeu o commit [`899b7c7db0b8daee0ed5e253f8edf02679868ebf`](https://github.com/hrq16000/tecnicocuritiba-com-br/commit/899b7c7db0b8daee0ed5e253f8edf02679868ebf) com alterações restritas a package.json e bun.lock: browserslist 4.28.7 (override), sharp 0.35.5, vite 8.1.6 (direta/override) e zod 4.6.7. Não foram alterados thresholds, lógica comercial, infraestrutura, DNS, dados ou runtime próprio da aplicação.
- Validação local do mesmo conteúdo: Bun 1.4.5 install --frozen-lockfile PASS (711 pacotes); audit --audit-level=high PASS (0 high/critical, 31 abaixo do limiar); Vitest 64/64 em 12 arquivos; TypeScript PASS; build Nitro e verificação de privacidade pós-build PASS (1518 arquivos). Teste dirigido do schema UUID: UUID válido aceito, inválido e ausente recusados. Artefatos gerados pelo build não foram incluídos no commit.
- Atenção: o gate de PR usa bun.lock (agora atualizado); package-lock.json e bun.lockb preexistentes não foram regenerados. O agendamento JSON-LD ainda usa npm ci com lock legado anterior, a reconciliar em intervenção dirigida sem impedir os gates atuais do PR. Não declarar todos os gerenciadores sincronizados.
- **Aguardando:** execução CI do novo SHA (security, build/SSR/JSON-LD, links, E2E, Lighthouse). Não integrar à main nem publicar até a homologação remota. Nenhum deploy nesta etapa.

### Delta do gate de segurança — 30/11/2026

- O [run Security](https://github.com/hrq16000/tecnicocuritiba-com-br/actions/runs/46345129323) do commit 899b7c7 confirmou em GitHub Actions: instalação frozen e auditoria high+critical PASS (0 high/critical). Internal links também PASS. O workflow completo não passou: etapa seguinte Gitleaks action parou por ausência de GITLEAKS_LICENSE exigida pelo wrapper em organização, sem realizar scan; demais passos skipped.
- Correção do bloqueio no commit [`19965118dc204f32a2b125a5aeea25ac3a3e6766`](https://github.com/hrq16000/tecnicocuritiba-com-br/commit/19965118dc204f32a2b125a5aeea25ac3a3e6766), exclusivamente .github/workflows/security.yml: scanner oficial Gitleaks CLI MIT v8.30.1, binário oficial fixado e verificado por SHA-256, mesma etapa obrigatória e sem continue-on-error. Checkout continua fetch-depth 0; PR do base ao HEAD, push do commit anterior ao HEAD, agendado/fallback histórico completo; redaction 100%, erro ou achado bloqueia. Não é desativação do scan nem exceção de segredo. Referência: https://github.com/gitleaks/gitleaks e release v8.30.1.
- QA local: checksum do binário PASS, versão confirmada, YAML parse e bash -n PASS, scan do commit anterior PASS, fixture limpa exit 0 e fixture sintética de segredo exit 1 (bloqueio comprovado; sem segredo real). Não publicar artefatos de teste nem credenciais.
- Aguardar o Security e demais checks no novo SHA; corrigir eventuais achados reais sem suprimir o gate. Sem merge/deploy nesta etapa.
