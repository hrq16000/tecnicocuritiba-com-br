# Roadmap
- [x] Preparar uma capa 1200×630 por categoria dos 30 tutoriais, reutilizando fotos reais e a identidade visual da marca.
- [x] Exportar as capas e atualizar os campos de imagem das 30 postagens, listagens e metadados; validar links.

- [x] HOTFIX P0: rota splat entregando LegacyApp em entrada direta (200 válidas, 404 inválidas) + teste
- [x] Auditoria global de responsividade/lentidão: erros de carregamento corrigidos, sem quebra de layout em 4 tamanhos

## Continuidade — C1, gate de metadados editoriais (30/11/2026)
- **Feito:** CI #68, [job E2E](https://github.com/hrq16000/tecnicocuritiba-com-br/actions/runs/46360902673/job/141659766616), apontou 11 violações de limites de metadata em 10 artigos (nove títulos e duas descrições; amostra 300 rotas). Overrides editoriais específicos compartilhados pelo head SSR e pela metadata hidratada; preservados título editorial, corpo, slug, canonical, imagens, CTAs e regras comerciais. Limites e amostra do gate intactos. Teste unitário cobre limites, unicidade e fallback das rotas não afetadas; validação isolada local das 10 rotas e ausência de colisão com os títulos/descrições existentes no catálogo.
- **Conciliado:** commit paralelo 5b931e5e (curl sem pipe) preservado. Links internos, build, Lighthouse posts pesados, imagens, JSON-LD, acessibilidade, performance local e tracking passaram no HEAD precedente. Security #138 ainda falha no matcher interno Semgrep gha-curl-pipe-shell (exit 2; não há autorização para suprimir o gate); Lighthouse geral e E2E final também reprovados.
- **Em andamento:** CI automático na PR #10, branch `docs/contextual-funnel-standard-20261127`. Confirmar build/unitários, novo relatório de 300 rotas e restante do E2E, identificar causa real do matcher e Lighthouse. **HOLD** de merge/publicação até todos os gates. Nenhum deploy redundante, Lovable, alteração de DNS, credenciais ou dados.
- Referência: `ECO-C1-20261130-TC-BLOG-META`.
