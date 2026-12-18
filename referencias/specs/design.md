# Garimpa — direção visual

Fonte de verdade sobre **como o site deve parecer**.

## 1. Análise das referências (só direção, nada copiado)
**Pierre (lp.pierre.finance)**
- Fundo quase preto `#09090b`, texto branco, fonte Geist, título grande de peso médio, centralizado.
- Um único acento vivo (verde-limão) em botões em formato de pílula.
- Hero com mockup de celular e elementos flutuando ao redor.
- Ritmo: bloco de confiança, grid de recursos, seção de segurança, planos mensal/anual, FAQ, CTA final repetido várias vezes.
- Tom: conversacional, direto, "sem planilha".

**bemfacilnareal.com**
- Fundo `#111` no escuro e `#fafafa` no claro, com botão de tema.
- Título muito pesado (900), com a segunda frase em cor de destaque.
- Página enxuta, um só foco por tela, muito espaço vazio.
- Banner de privacidade discreto, na base.

**O que levamos:** tema escuro como base, um único acento, título forte em duas camadas, mockup de celular, ritmo de seções repetido, CTA recorrente, tom direto.
**O que NÃO levamos:** textos, nomes, logotipos, imagens, mascotes, o verde-limão, o vermelho, o layout idêntico de qualquer um dos dois.

## 2. Direção
Moderno, limpo, profissional e energético. Sensação de ferramenta de vendas confiável, não de "site de cupom". Dark mode é a experiência principal. Um toque de Liquid Glass em alguns cards. Animações presentes, sem exagero. Nada infantil.

## 3. Paleta
Um único acento: **azul Telegram**. Cores de estado só funcionais.

**Escuro (padrão)**
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0b0f14` | fundo |
| `--surface` | `#121821` | cards |
| `--surface-2` | `#18202b` | cards elevados |
| `--line` | `#243040` | bordas |
| `--text` | `#eef2f6` | texto |
| `--muted` | `#9aa7b6` | texto secundário |
| `--accent` | `#2aabee` | CTA, destaques |
| `--accent-hover` | `#4dbdf5` | hover |
| `--on-accent` | `#04121c` | texto sobre o acento |

**Claro (areia e marfim)**
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#e9e2d4` | fundo |
| `--surface` | `#f6f1e7` | cards |
| `--surface-2` | `#efe8d9` | cards elevados |
| `--line` | `#d3c9b5` | bordas |
| `--text` | `#2f261b` | texto (marrom escuro) |
| `--muted` | `#6b5e4c` | texto secundário |
| `--accent` | `#1a8fd0` | CTA |
| `--accent-text` | `#0f6a9c` | links/texto em azul (contraste AA) |
| `--on-accent` | `#ffffff` | texto sobre o acento |

Estados: sucesso `#3ecf8e`, alerta `#e8b84a`, erro `#ef6b6b`, usados só em dados e formulários.
Verificar contraste de cada par ao implementar; se um par falhar AA, ajustar o tom.

## 4. Tipografia
- **Geist** (títulos e texto) e **Geist Mono** (preços, números, métricas). Licença OFL, self-hosted.
- Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.
- Títulos: peso 700 a 800, `letter-spacing: -0.03em`. Segunda frase do título do hero em `--accent`.

**Escala (fluida, desktop / mobile)**
| Nível | Desktop | Mobile |
|---|---|---|
| Display (hero) | 72 | 40 |
| H2 | 48 | 32 |
| H3 | 28 | 22 |
| Corpo grande | 20 | 18 |
| Corpo | 16 | 16 |
| Legenda | 14 | 13 |
Implementar com `clamp()`. Entrelinha: 1,05 nos títulos, 1,6 no corpo.

## 5. Espaçamento, bordas e raios
- Base de 4 px; escala 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Padding vertical de seção: 96 px desktop, 64 px mobile.
- Largura máxima de conteúdo: 1200 px; texto corrido até 65 caracteres.
- Raios: botões em pílula (999 px), cards 20 px, inputs 12 px, mockup de celular 40 px.
- Bordas de 1 px em `--line`.

## 6. Botões
- **Primário:** pílula, fundo `--accent`, texto `--on-accent`, peso 600, altura 52 px, brilho suave ao hover e leve subida (`translateY(-2px)`).
- **Secundário:** pílula com borda `--line`, fundo transparente, hover com `--surface-2`.
- **Ghost:** só texto com sublinhado animado.
- Estados obrigatórios: hover, focus visível (anel de 2 px no acento), active, disabled, loading.
- Um só CTA primário por tela.

## 7. Cards
- Fundo `--surface`, borda 1 px `--line`, raio 20 px, padding 24 a 32 px.
- **Liquid Glass** só em cards de destaque (preço, dashboard, mockup): `backdrop-filter: blur(16px)`, fundo translúcido, borda interna clara. Sempre com fallback sólido.
- Hover: elevação sutil e brilho na borda.

## 8. Imagens e produto
- **Sem fotografia de pessoas e sem vídeo.** O produto é software.
- Protagonista visual: **mockup de celular** com uma mensagem de oferta no Telegram (imagem do produto, preço, botão) e **preview do dashboard** com gráficos.
- Mockups e ilustrações feitos em HTML/CSS/SVG, com dados fictícios claramente ilustrativos.
- Logos de Mercado Livre, Amazon e Shopee só em texto neutro, ou com permissão de uso das marcas. A definir.
- Ícones em SVG, traço consistente de 1,5 px.
- Gráficos do dashboard: um azul de destaque mais tons neutros.

## 9. Movimento
- Biblioteca: GSAP + ScrollTrigger.
- Entrada de seções: fade + subida de 24 px, 600 ms, `cubic-bezier(.2,.7,.2,1)`, com escalonamento de 80 ms.
- Hero: título revelado por palavra; mockup com leve flutuação; mensagens do Telegram "chegando" em sequência.
- Contadores animados nas métricas do dashboard.
- Microinterações em botões, cards e alternância de tema (sol/lua gira e troca).
- **Obrigatório:** respeitar `prefers-reduced-motion` (desliga tudo que não for essencial). Só animar `transform` e `opacity`.

## 10. Alternância de tema
Botão sol (vai para claro) / lua (vai para escuro) no header. Preferência salva em `localStorage`; padrão segue `prefers-color-scheme`, com escuro como fallback. Aplicar antes da primeira renderização para evitar flash.

## 11. Desktop e celular
- **Desktop:** hero em duas colunas (texto + mockup), grids de 3 a 4 colunas, header fixo translúcido.
- **Celular:** coluna única, CTA fixo curto na base após a rolagem do hero, menu em painel, mockup centralizado e menor, grids viram carrossel ou pilha.
- Mesma ordem de seções e mesma linguagem visual nos dois.

## 12. Evitar
- Mais de um acento de cor; gradientes arco-íris; roxo/neon genérico.
- Fundo branco puro ou texto preto puro no tema claro.
- Visual infantil, emojis como ícones, clip-art, bancos de imagem.
- Parecer site de cupom: faixas piscando, contadores falsos de urgência, "últimas unidades".
- Texto longo em blocos, animações que atrasam a leitura, parallax pesado.
- Copiar layout, texto ou identidade de qualquer referência.
- Afirmações não confirmadas (ganhos garantidos, números de clientes, depoimentos inventados).
