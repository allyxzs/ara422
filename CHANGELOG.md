# Changelog

## 2026-12-14

- Padronização do repositório: README completo em pt-BR com GIF no topo,
  `LICENSE` MIT, `.gitattributes`, `.gitignore` e diagrama
  `assets/grafico.svg`.
- Testes automatizados em `tests/run-tests.js` (demonstração, importação
  CSV/JSON, seleção e exportação) executáveis com `node tests/run-tests.js`.
- CI no GitHub Actions (`.github/workflows/ci.yml`): sintaxe do JavaScript,
  testes, validação de HTML/SVG e smoke test servindo o site estático.
- Correção: o botão de exportar agora nasce desabilitado até haver perfis
  selecionados para revisão (antes exportava um CSV só com o cabeçalho).
- Nenhuma mudança de identidade visual.
