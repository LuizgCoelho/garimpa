# Garimpa — instruções do projeto

Leia este arquivo sempre que a pasta for aberta. Ele é curto de propósito; os detalhes estão nas specs.

## Fontes de verdade
- @specs/site.md — o que construir (escopo, seções, stack, requisitos).
- @specs/design.md — como deve parecer (cores, tipografia, componentes, movimento).
- @memoria.md — decisões aprovadas/rejeitadas, histórico, pendências e próximos passos.

## Projeto em uma frase
Garimpa é um SaaS em português do Brasil que publica ofertas com link de afiliado (Mercado Livre, Amazon, Shopee) em grupos de Telegram. Plano de R$ 30/mês (1 grupo), R$ 10 por grupo extra, reembolso em até 7 dias.

## Divisão de trabalho
- **Front-end:** o Claude constrói inteiro (landing, páginas, painel).
- **Back-end (Python/Django):** o Claude **ensina**; o Luiz escreve. Explicar o porquê, passar o passo a passo, dar pequenos exercícios e só mostrar código pronto quando pedido. Não escrever o backend no lugar do Luiz.
- Cada etapa concluída vira item marcado em `CHECKLIST.md` (raiz) e um commit + push no GitHub (Conventional Commits, tags `v0.x.0`).

## Regra obrigatória
Se algum pedido meu contradisser uma decisão registrada em @specs/site.md, @specs/design.md ou @memoria.md, pare e me avise antes de realizar qualquer alteração. Explique qual decisão seria afetada e pergunte se desejo substituí-la.

## Regras gerais
- Responda em português do Brasil, de forma clara e objetiva.
- Não altere a stack técnica sem minha autorização.
- Não remova uma decisão aprovada silenciosamente.
- Não invente informações comerciais, médicas ou técnicas sobre o produto. O que não estiver definido fica como "A definir".
- Sempre preserve a consistência visual e estrutural entre as seções.
- Antes de uma mudança grande, apresente um plano resumido.
- Depois de uma decisão importante aprovada, atualize @memoria.md.
- Código limpo, documentado e simples o bastante para eu manter sozinho.
- Nunca commitar segredos (`.env`, tokens do bot, chaves de API).
