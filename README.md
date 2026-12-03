<div align="center">
  <img src="assets/logo.webp" alt="ARA 422" width="520">
  <h1>ARA 422 · Social Profile Monitor</h1>
  <p><strong>Entenda sua rede social com dados claros, privacidade local e decisões sob seu controle.</strong></p>
  <p>Monitoramento pessoal de relações entre seguidores e contas seguidas.</p>
</div>

<p align="center"><img src="assets/ara422-preview.svg" alt="Prévia do painel ARA 422" width="100%"></p>

## Visão do produto

ARA 422 compara listas de seguidores e de contas seguidas para mostrar seguidores, seguindo, conexões mútuas e perfis que não seguem de volta. A análise acontece no navegador com arquivos JSON ou CSV que você seleciona.

> **Você decide cada ação.** Perfis podem ser selecionados individualmente para gerar uma lista CSV de revisão manual. O projeto não solicita senha, não faz login, não automatiza unfollows e não contorna limites ou controles das plataformas.

## Demonstração

<p align="center"><img src="assets/ara422-demo.gif" alt="Demonstração do painel ARA 422" width="760"></p>

Abra `index.html` em um navegador moderno e escolha **Carregar demonstração** para explorar a interface sem importar dados. A demonstração é fictícia.

## Recursos

- Comparação local de listas de seguidores e seguindo.
- Indicadores de seguidores, seguindo, seguimento mútuo e não recíprocos.
- Seleção individual, seleção em lote e exportação CSV da revisão.
- Interface responsiva e modo de demonstração.
- Nenhuma conta, senha ou token é armazenado ou enviado.

## Dados aceitos

Selecione dois arquivos: primeiro a lista de **seguidores**, depois a lista de **seguindo**. São aceitos CSV com o nome de usuário na primeira coluna (e nome opcional na segunda) ou JSON com registros de usuário. A estrutura de exportação varia entre plataformas; arquivos incompatíveis devem ser normalizados para CSV antes da análise.

A disponibilidade de exportação de dados e os nomes dos arquivos dependem da plataforma. Use as ferramentas oficiais para obter seus dados e respeite os termos e limites aplicáveis.

## Privacidade e limites

O processamento e os cálculos são executados no navegador. A ARA 422 não conecta a APIs de redes sociais e não valida se os arquivos estão atualizados. O app não executa a ação de deixar de seguir; a lista CSV serve apenas como apoio para sua revisão dentro da plataforma.

## Estrutura

```text
ara-422/
├── index.html
├── styles.css
├── src/app.js
└── assets/
    ├── logo.webp
    ├── ara422-preview.svg
    └── ara422-demo.gif
```

## Tecnologia

HTML, CSS e JavaScript sem dependências de build. O projeto funciona como uma aplicação estática no navegador.

<div align="center"><sub>ARA 422 · Privacidade primeiro · v1.0.0</sub></div>
