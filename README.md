<div align="center">
  <img src="assets/logo.webp" alt="ARA 422" width="520">
  <h1>ARA 422 · Social Profile Monitor</h1>
  <p><strong>Entenda sua rede social com dados claros, privacidade local e decisões sob seu controle.</strong></p>
  <p>Monitoramento pessoal de relações entre seguidores e contas seguidas.</p>
</div>

<p align="center"><img src="assets/ara422-demo.gif" alt="Demonstração do painel ARA 422" width="760"></p>

<p align="center"><img src="assets/ara422-preview.svg" alt="Prévia do painel ARA 422" width="100%"></p>

## Visão do produto

ARA 422 compara listas de seguidores e de contas seguidas para mostrar seguidores, seguindo, conexões mútuas e perfis que não seguem de volta. A análise acontece no navegador com arquivos JSON ou CSV que você seleciona.

> **Você decide cada ação.** Perfis podem ser selecionados individualmente para gerar uma lista CSV de revisão manual. O projeto não solicita senha, não faz login, não automatiza unfollows e não contorna limites ou controles das plataformas.

## Como rodar

Não há build nem dependências. Abra `index.html` em um navegador moderno e escolha **Carregar demonstração** para explorar a interface sem importar dados (a demonstração é fictícia).

Se preferir servir a pasta como site estático:

```bash
python3 -m http.server 4220
# depois abra http://127.0.0.1:4220/
```

## Recursos

- Comparação local de listas de seguidores e seguindo.
- Indicadores de seguidores, seguindo, seguimento mútuo e não recíprocos.
- Seleção individual, seleção em lote e exportação CSV da revisão (`ara-422-revisao-manual.csv`).
- Interface responsiva e modo de demonstração.
- Nenhuma conta, senha ou token é armazenado ou enviado.

## Dados aceitos

Selecione dois arquivos: primeiro a lista de **seguidores**, depois a lista de **seguindo**. São aceitos CSV com o nome de usuário na primeira coluna (e nome opcional na segunda) ou JSON com registros de usuário — inclusive o formato de exportação com `relationships_followers`/`string_list_data`. A comparação ignora maiúsculas e o `@` inicial. A estrutura de exportação varia entre plataformas; arquivos incompatíveis devem ser normalizados para CSV antes da análise.

A disponibilidade de exportação de dados e os nomes dos arquivos dependem da plataforma. Use as ferramentas oficiais para obter seus dados e respeite os termos e limites aplicáveis.

## Como funciona

<p align="center"><img src="assets/grafico.svg" alt="Diagrama do fluxo do ARA 422" width="100%"></p>

## Privacidade

**Privacidade local explícita:** o processamento e os cálculos são executados inteiramente no seu navegador. O ARA 422 não conecta a APIs de redes sociais, não faz nenhuma requisição de rede, não pede login/senha/token e não envia nem armazena seus arquivos em servidor algum. Fechar a aba descarta a análise.

## Testes

```bash
node tests/run-tests.js
```

Os testes (sem dependências, só Node) carregam `src/app.js` de verdade e exercitam a demonstração, a importação CSV e JSON, a seleção em lote, a exportação CSV e os avisos de erro — além de conferir que o app não faz requisições de rede. O CI (`.github/workflows/ci.yml`, Ubuntu 24.04) roda sintaxe, testes, validação de HTML/SVG e um smoke test servindo o site com GET 200.

## Estrutura

```text
ara422/
├── index.html
├── styles.css
├── src/app.js
├── tests/run-tests.js
├── assets/
│   ├── logo.webp
│   ├── ara422-preview.svg
│   ├── ara422-demo.gif
│   └── grafico.svg
├── .github/workflows/ci.yml
├── CHANGELOG.md
└── LICENSE
```

## Limitações

- Não valida se os arquivos importados estão atualizados nem completos; o resultado reflete exatamente a exportação que você selecionou.
- Não executa a ação de deixar de seguir: a lista CSV serve apenas como apoio para sua revisão dentro da plataforma.
- Formatos de exportação incomuns podem precisar de normalização prévia para CSV.

## Tecnologia

HTML, CSS e JavaScript sem dependências de build. O projeto funciona como uma aplicação estática no navegador.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.

<div align="center"><sub>ARA 422 · Privacidade primeiro · v1.0.0</sub></div>
