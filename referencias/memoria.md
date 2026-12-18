# Memória do projeto — Garimpa

Registro vivo. Só o que ajuda na continuidade; sem conversas inteiras.

## Decisões aprovadas
- **2026-12-17** Nome provisório: **Garimpa** (de "garimpar ofertas"). Repositório GitHub com o mesmo nome (`garimpa`).
- **2026-12-17** Pasta: `D:\Projetos\garimpa`. Referências em `referencias/`.
- **2026-12-17** Idioma: apenas português do Brasil.
- **2026-12-17** Estrutura: landing page única; páginas legais; depois `/login`, `/cadastro`, `/painel`.
- **2026-12-17** Público: afiliados e donos de grupos de ofertas no Telegram, sem nicho específico.
- **2026-12-17** Modelo: pagamento com acesso imediato; reembolso em até 7 dias (sem trial separado).
- **2026-12-17** Preço: R$ 30/mês com 1 grupo; R$ 10/mês por grupo extra.
- **2026-12-17** Lojas: Mercado Livre, Amazon e Shopee.
- **2026-12-17** v1 inclui painel/dashboard de cliques e conversões.
- **2026-12-17** CTA principal: "Comece a vender agora".
- **2026-12-17** Stack: Django + PostgreSQL (Supabase só como hospedagem do Postgres, se for útil); front com templates Django, CSS/JS puros e GSAP. Motivo: Django é o foco de aprendizado e Postgres padrão é o próximo passo do Luiz.
- **2026-12-17** Design: escuro como padrão, claro em areia/marfim, acento único azul Telegram, Geist/Geist Mono, Liquid Glass em poucos cards, botão sol/lua.
- **2026-12-17** Divisão: Claude faz o front inteiro; Claude ensina o backend e o Luiz escreve.
- **2026-12-17** Versionamento: Conventional Commits, tags `v0.x.0`, push a cada etapa, checklist em `CHECKLIST.md`.

## Decisões rejeitadas
- WhatsApp na primeira versão (fora do escopo).
- Vídeo no site.
- Nome "Promo Bot" (genérico demais).
- "Anel X" e conteúdo de produto físico/médico do pedido inicial: era texto de outro projeto, não se aplica.

## Alterações realizadas
- **2026-12-17** Criados repositório Git local, `CLAUDE.md`, `specs/site.md`, `specs/design.md`, `memoria.md`, `README.md` e `CHECKLIST.md`. Nenhum código do site ainda.

## Problemas encontrados
- `gh auth login` não funciona para o Luiz (causa ainda não identificada).
- Firecrawl sem autorização; referências lidas pelo navegador embutido.
- Não havia print do site de referência; a análise veio das páginas ao vivo.

## Soluções aplicadas
- Referências analisadas direto nas URLs e resumidas em `specs/design.md`.
- Para o push sem `gh`: criar o repositório vazio no github.com e conectar por `git remote` (ver Próximos passos).

## Pendências
- Autenticar no GitHub e criar o repositório público `garimpa`.
- Itens da seção 16 de `specs/site.md` (gateway, APIs de afiliados, limites, textos legais, domínio, logo).
- Confirmar o nome "Garimpa" (disponibilidade de domínio e marca).

## Próximos passos
1. Resolver o acesso ao GitHub e fazer o primeiro push.
2. Front-end: base do design system (tokens, tema, fontes) e landing.
3. Backend (aprendizado): ambiente Python, venv, Django, PostgreSQL, primeiro app. Ver `CHECKLIST.md`.
