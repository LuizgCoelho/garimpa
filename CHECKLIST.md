# Checklist do Garimpa

Marque `[x]` ao concluir. Cada etapa concluída = commit + push (+ tag quando fechar uma fase).

## Fase 0 — Planejamento (`v0.1.0`)
- [x] Ler nota do projeto no vault
- [x] Analisar referências de design
- [x] Definir nome, escopo, preço e stack
- [x] Criar `referencias/` (CLAUDE, site, design, memória)
- [x] Criar README e checklist
- [x] Criar repositório Git local
- [x] Autenticar no GitHub
- [x] Criar repositório público `garimpa` e fazer o primeiro push

## Fase 1 — Front-end (Claude constrói)
- [x] Estrutura de pastas e tokens de design (cores, espaçamento)
- [x] Fontes Geist e Geist Mono self-hosted (`frontend/fonts/`)
- [x] Tema escuro/claro com botão sol/lua
- [x] Header e rodapé
- [x] Hero com mockup de celular
- [x] Como funciona e recursos
- [x] Preview do dashboard
- [x] Preço com seletor de grupos
- [x] Garantia, FAQ e CTA final
- [ ] Páginas legais (termos, privacidade, reembolso; os links do rodapé ainda apontam para `#`)
- [x] Animações com CSS/JS puro e `prefers-reduced-motion`
- [x] Animações avançadas com GSAP + ScrollTrigger (arquivos locais em `frontend/vendor/`)
- [ ] Conferir a animação do GSAP com "reduzir movimento" desligado no seu navegador
- [ ] Revisão de acessibilidade e desempenho (Lighthouse)

## Fase 2 — Python e ambiente (você constrói)
- [x] Instalar Python 3.12+ e conferir `python --version` (Python 3.14.11 já instalado)
- [x] Criar ambiente virtual (`venv`) e entender o porquê
- [x] Instalar Django com `pip` e gerar `requirements.txt` (Django 6.1.4)
- [x] Criar o projeto Django e rodar `runserver`
- [x] Entender a estrutura: `manage.py`, `settings.py`, `urls.py`
- [x] Criar o primeiro app e a primeira view (app `paginas`, páginas `/` e `/sobre/`)
- [ ] Servir o front-end pelos templates Django (aula 4)
- [ ] Primeiros testes automáticos (`python manage.py test`)

## Fase 3 — Banco de dados
- [ ] Instalar PostgreSQL e criar o banco
- [ ] Conectar o Django ao Postgres
- [ ] Criar models: usuário, grupo, oferta, clique
- [ ] Rodar migrations e usar o Django Admin
- [ ] Variáveis de ambiente (`.env`) fora do Git

## Fase 4 — Contas e assinatura
- [ ] Cadastro, login e logout
- [ ] Área logada (`/painel`)
- [ ] Gateway de pagamento (escolher e integrar)
- [ ] Acesso imediato após pagamento (webhook)
- [ ] Reembolso em até 7 dias
- [ ] Grupos extras (R$ 10 cada)

## Fase 5 — Bot de Telegram
- [ ] Criar o bot no BotFather
- [ ] Enviar a primeira mensagem para um grupo
- [ ] Cadastrar grupo do usuário
- [ ] Publicar uma oferta manual
- [ ] Coletar ofertas (Mercado Livre, Amazon, Shopee)
- [ ] Gerar link de afiliado do usuário
- [ ] Agendar publicações

## Fase 6 — Painel de cliques e conversões
- [ ] Redirecionador de links com contagem de cliques
- [ ] Registro de conversões
- [ ] Dashboard com gráficos

## Fase 7 — Lançamento
- [ ] Testes
- [ ] Segurança e LGPD
- [ ] Hospedagem e domínio
- [ ] Termos, privacidade e reembolso publicados
- [ ] Publicar `v1.0.0`
