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
