# Garimpa — especificação do site

Fonte de verdade sobre **o que construir**. Itens sem dado confirmado ficam em "A definir".

## 1. Objetivo
Vender a assinatura do Garimpa. Fluxo desejado: visitante escolhe o plano, paga, **recebe acesso imediato** ao sistema, e pode pedir reembolso em até 7 dias.

## 2. Público-alvo
Afiliados e donos de grupos de ofertas no Telegram que hoje postam promoções manualmente. Sem nichos específicos.

## 3. Produto e proposta de valor
- Aplicativo web com um bot de Telegram. O usuário informa o que o sistema precisa, coloca o bot no seu grupo, e o Garimpa pega ofertas e publica nele.
- Lojas: **Mercado Livre, Amazon, Shopee**.
- Links com o código de afiliado do próprio usuário.
- Painel com **cliques e conversões** (dashboard) na v1.
- Proposta (rascunho, pode mudar): economizar o tempo de quem posta ofertas na mão e manter o grupo ativo todo dia.
- Telegram apenas. **WhatsApp fora do escopo.**

## 4. Plano e preço
| Item | Valor |
|---|---|
| Plano base | R$ 30/mês, inclui **1 grupo** |
| Grupo extra | + R$ 10/mês cada |
| Garantia | Reembolso em até 7 dias |
| Teste grátis | Não há; a garantia de 7 dias cumpre esse papel |

Plano anual, cupons e limite de ofertas por dia: **A definir**.

## 5. Idioma
Português do Brasil apenas.

## 6. Páginas
- **Landing page única** (v1 do front): `/`
- Páginas legais: `/termos`, `/privacidade`, `/reembolso`
- Depois, com backend: `/login`, `/cadastro`, `/painel` (cliques e conversões), `/painel/grupos`, `/painel/conta`

## 7. Seções da landing (ordem)
1. Header fixo (logo, links âncora, botão sol/lua, CTA)
2. Hero (título, subtítulo, CTA, mockup de celular com mensagem de oferta no Telegram)
3. Faixa de lojas compatíveis (Mercado Livre, Amazon, Shopee)
4. Como funciona (3 a 4 passos)
5. Recursos (agendamento, link de afiliado, painel de cliques/conversões, etc.)
6. Painel/dashboard em destaque (preview ilustrativo)
7. Segurança e transparência (o que o bot faz e não faz) — textos só com fatos confirmados
8. Plano e preço (R$ 30 + R$ 10 por grupo extra, com seletor de grupos)
9. Garantia de 7 dias
10. FAQ
11. CTA final
12. Rodapé (links legais, contato)

## 8. Funcionalidades
**Landing:** alternância de tema (sol/lua, persistida), animações de entrada, seletor de grupos que recalcula o preço, FAQ em acordeão, âncoras com rolagem suave, banner de cookies (só se houver analytics).
**Sistema (back-end, o Luiz escreve):** cadastro/login, assinatura e pagamento, bot de Telegram, cadastro de grupos, coleta e agendamento de ofertas, geração de link de afiliado, rastreamento de cliques, dashboard de cliques e conversões.

## 9. Chamadas para ação
- Principal: **"Comece a vender agora"**
- Secundária: **"Ver como funciona"**
- Plano: **"Garantir meu acesso"**
- Confiança junto ao CTA: "Reembolso em até 7 dias".

## 10. Stack técnica (aprovada)
- **Back-end:** Python + **Django**.
- **Banco:** **PostgreSQL** padrão (local no desenvolvimento). Supabase pode hospedar o Postgres depois, sem mudar o código Django.
- **Front-end:** templates Django, **CSS puro** com variáveis, **JavaScript puro**, **GSAP + ScrollTrigger** para animações (servidos localmente, sem CDN).
- **Bot:** Python; biblioteca (python-telegram-bot ou aiogram) a definir ao chegar nessa etapa.
- **Versionamento:** Git + GitHub público, Conventional Commits, tags `v0.x.0`.
- **Hospedagem e gateway de pagamento:** A definir.

## 11. Responsividade
Mobile-first. Pontos de quebra: 360 (base), 640, 1024, 1280. Sem rolagem horizontal. Alvos de toque de pelo menos 44 px. O mockup de celular do hero deve funcionar em tela estreita.

## 12. Acessibilidade
Meta WCAG 2.2 AA. HTML semântico, contraste mínimo 4.5:1 nos dois temas, foco visível, navegação por teclado, `alt` em imagens, FAQ acessível, `prefers-reduced-motion` respeitado, `lang="pt-BR"`.

## 13. Desempenho
Lighthouse mobile ≥ 90. LCP < 2,5 s. CLS < 0,1. Fontes self-hosted com `font-display: swap`. Imagens em WebP/AVIF com dimensões definidas. JS só onde precisa. Animações em `transform` e `opacity`.

## 14. Dentro do escopo (v1)
Landing, páginas legais, cadastro/login, pagamento com acesso imediato, reembolso em 7 dias, bot de Telegram, painel com cliques e conversões, grupos extras.

## 15. Fora do escopo (v1)
WhatsApp e outros canais; vídeo no site; app mobile nativo; multi-idioma; marketplace de ofertas público.

## 16. Pendências de definição
- [ ] Nome final e domínio (nome provisório aprovado: Garimpa)
- [ ] Gateway de pagamento (Pix, cartão, recorrência)
- [ ] Como cada loja fornece ofertas e links de afiliado (APIs e regras de cada programa de afiliados)
- [ ] Limite de ofertas por dia/grupo e filtros (categoria, desconto mínimo)
- [ ] Como "conversão" é medida em cada loja
- [ ] Texto dos termos, privacidade (LGPD) e reembolso
- [ ] Analytics e política de cookies
- [ ] Contato/suporte e e-mail oficial
- [ ] Logotipo e favicon
