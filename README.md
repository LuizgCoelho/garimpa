<div align="center">

# ⛏️ Garimpa

### Suas ofertas de afiliado no Telegram. No piloto automático.

Mercado Livre · Amazon · Shopee → seu grupo, com o **seu** link de afiliado.

![status](https://img.shields.io/badge/status-em%20constru%C3%A7%C3%A3o-2aabee)
![python](https://img.shields.io/badge/Python-3.12+-3776ab?logo=python&logoColor=white)
![django](https://img.shields.io/badge/Django-backend-092e20?logo=django&logoColor=white)
![postgres](https://img.shields.io/badge/PostgreSQL-banco-4169e1?logo=postgresql&logoColor=white)
![telegram](https://img.shields.io/badge/Telegram-bot-2aabee?logo=telegram&logoColor=white)

</div>

---

## 💡 A ideia

Quem vive de afiliado sabe: encontrar oferta, gerar link, montar a mensagem e postar no grupo, todo dia, na mão. **O Garimpa faz esse trabalho por você.** Você coloca o bot no seu grupo do Telegram, e ele garimpa ofertas e publica com o seu link de afiliado. Depois, você acompanha cliques e conversões em um painel.

## ✨ O que o Garimpa entrega

- 🤖 **Bot de Telegram** que publica ofertas no seu grupo
- 🛒 **Mercado Livre, Amazon e Shopee**
- 🔗 **Links com o seu código de afiliado**
- 📊 **Painel com cliques e conversões**
- ⚡ **Acesso imediato** após o pagamento
- 🛡️ **Reembolso em até 7 dias**

## 💸 Plano

| | |
|---|---|
| **R$ 30 / mês** | 1 grupo incluído |
| **+ R$ 10 / mês** | por grupo extra |

## 🧱 Stack

| Camada | Tecnologia |
|---|---|
| Backend | Python + Django |
| Banco | PostgreSQL |
| Front-end | Templates Django, CSS e JS puros, GSAP |
| Bot | Python (biblioteca a definir) |
| Design | Dark mode first, Liquid Glass, tema claro em areia/marfim |

## 🗺️ Roadmap

Acompanhe a evolução em [`CHECKLIST.md`](CHECKLIST.md). Decisões e histórico em [`referencias/memoria.md`](referencias/memoria.md).

- [x] Planejamento e documentação
- [x] Design system e landing page (v0.2.0)
- [ ] Backend Django: contas, grupos, assinatura
- [ ] Bot de Telegram e coleta de ofertas
- [ ] Painel de cliques e conversões
- [ ] Pagamento e reembolso
- [ ] Lançamento

## 📚 Sobre este projeto

O Garimpa também é um projeto de **aprendizado**: o front-end é construído com ajuda do Claude e o backend em Python/Django é escrito à mão, etapa por etapa, com cada avanço versionado neste repositório.

## 📁 Estrutura

```
garimpa/
├── README.md
├── CHECKLIST.md        # evolução do projeto
├── CLAUDE.md
├── aulas/              # passo a passo do backend
├── backend/            # Django
│   ├── config/         # configurações e rotas principais
│   └── paginas/        # app das páginas públicas (landing)
│       ├── templates/  # HTML (Django templates)
│       └── static/     # CSS, JS, fontes
└── referencias/        # specs, design e memória do projeto
```

## 👀 Rodar o projeto

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py runserver
```

Abra http://127.0.0.1:8000.

## 🏷️ Versionamento

[Conventional Commits](https://www.conventionalcommits.org/pt-br/) e tags `v0.x.0` a cada etapa concluída.

---

<div align="center">Feito com Python, café e vontade de aprender. ☕</div>
