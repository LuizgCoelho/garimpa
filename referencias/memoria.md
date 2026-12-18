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
- **2026-12-18** Checkpoints das aulas: o Claude lê os arquivos direto da pasta do projeto, sem pedir que o Luiz cole código.
- **2026-12-17** Versionamento: Conventional Commits, tags `v0.x.0`, push a cada etapa, checklist em `CHECKLIST.md`.

## Decisões rejeitadas
- WhatsApp na primeira versão (fora do escopo).
- Vídeo no site.
- Nome "Promo Bot" (genérico demais).
- "Anel X" e conteúdo de produto físico/médico do pedido inicial: era texto de outro projeto, não se aplica.

## Alterações realizadas
- **2026-12-17** Criados repositório Git local, `CLAUDE.md`, `specs/site.md`, `specs/design.md`, `memoria.md`, `README.md` e `CHECKLIST.md`. Nenhum código do site ainda.

- **2026-12-17** (`v0.2.0`) Front-end da landing em `frontend/` (HTML/CSS/JS estáticos): 12 seções, tema sol/lua com `localStorage`, mockup de celular, preview do dashboard, preço com seletor de grupos (R$ 30 + R$ 10 por extra), FAQ, menu móvel e CTA fixo no celular. Testado em 1280 px e 375 px, nos dois temas.
- **2026-12-17** (`v0.2.1`) Baixados do npm, com autorização do Luiz: Geist 1.10.0 e Geist Mono (variáveis, licença OFL) em `frontend/fonts/`; GSAP 3.15.1 e ScrollTrigger em `frontend/vendor/` (licença "Standard no charge" do GSAP, não MIT). GSAP controla a entrada das seções e a paralaxe do hero; sem GSAP ou com "reduzir movimento", cai no CSS/IO.

- **2026-12-18** Estrutura mudou: a pasta `frontend/` foi movida para dentro do app Django `paginas` (`templates/paginas/landing.html` e `static/paginas/{css,js,fonts,vendor,assets}`), com `git mv`. Motivo: servir a landing pelo Django, como previsto na stack. Backend criado pelo Luiz: projeto `config`, app `paginas`, páginas `/` e `/sobre/`.
- **2026-12-18** Aulas 1 a 3 concluídas e conferidas; aula 4 (arquivos estáticos e primeiros testes) em andamento. Aulas ficam em `aulas/`.

## Problemas encontrados
- Brilho decorativo do hero causava rolagem horizontal no celular: `.hero` sem `position: relative`. Corrigido.
- O navegador de teste tem "reduzir movimento" ligado; o caminho animado do GSAP só foi checado de forma parcial (classe aplicada, sem erros de console). Falta conferir a olho.
- `gh auth login` não funciona para o Luiz (causa ainda não identificada).
- Firecrawl sem autorização; referências lidas pelo navegador embutido.
- Não havia print do site de referência; a análise veio das páginas ao vivo.

## Soluções aplicadas
- Referências analisadas direto nas URLs e resumidas em `specs/design.md`.
- **2026-12-17** Push sem `gh`: repositório vazio criado no github.com (https://github.com/LuizgCoelho/garimpa), conectado por `git remote add origin`; `v0.1.0` enviada.

## Pendências
- Ver a animação do GSAP com "reduzir movimento" desligado e ajustar se algo ficar estranho.
- Páginas legais e textos (links do rodapé apontam para `#`).
- Botão "Garantir meu acesso" está inerte até existir o pagamento (Fase 4).
- Itens da seção 16 de `specs/site.md` (gateway, APIs de afiliados, limites, textos legais, domínio, logo).
- Confirmar o nome "Garimpa" (disponibilidade de domínio e marca).

## Próximos passos
1. Front-end: base do design system (tokens, tema, fontes) e landing.
2. Backend (aprendizado): ambiente Python, venv, Django, PostgreSQL, primeiro app. Ver `CHECKLIST.md`.
