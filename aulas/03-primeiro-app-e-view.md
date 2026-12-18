# Aula 3 — Primeiro app, primeira view e primeiro template

**Objetivo:** criar uma página que o Django responde, entendendo o caminho completo: endereço → view → template.
**Onde:** `D:\Projetos\garimpa\backend`, com `(.venv)` ativo.

## Conceitos

O caminho de uma página no Django:

```
navegador pede /  →  urls.py acha a rota  →  views.py roda a função  →  template vira HTML  →  navegador recebe
```

- **URL (rota):** liga um endereço a uma view.
- **View:** uma função Python que recebe o pedido (`request`) e devolve uma resposta.
- **Template:** um arquivo HTML onde o Django preenche valores que vêm da view.
- **App:** a pasta que reúne essas peças para uma parte do site. Vamos criar o app `paginas`, para as páginas públicas.

## Passo a passo

### 1. Crie o app
```powershell
python manage.py startapp paginas
```
Aparece a pasta `paginas/` com `views.py`, `models.py`, `admin.py` e outros. Hoje só usaremos o `views.py`.

### 2. Registre o app no projeto
Em `config/settings.py`, adicione `"paginas"` na lista `INSTALLED_APPS`, depois dos apps do Django:
```python
INSTALLED_APPS = [
    ...
    "django.contrib.staticfiles",
    "paginas",
]
```
Sem esse passo o Django não sabe que o app existe.

### 3. Escreva a primeira view
Em `paginas/views.py`:
```python
from django.http import HttpResponse


def home(request):
    return HttpResponse("Olá, Garimpa!")
```

### 4. Crie as rotas do app
Crie o arquivo `paginas/urls.py` (ele não vem pronto):
```python
from django.urls import path

from . import views

urlpatterns = [
    path("", views.home, name="home"),
]
```
- `""` significa a raiz do site.
- `name="home"` é um apelido da rota, que vamos usar nos templates.

### 5. Ligue as rotas do app ao projeto
Em `config/urls.py`, importe o `include` e adicione a linha:
```python
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include("paginas.urls")),
]
```

### 6. Teste
```powershell
python manage.py runserver
```
Abra http://127.0.0.1:8000. Deve aparecer `Olá, Garimpa!`.

### 7. Troque o texto puro por um template
1. Crie as pastas e o arquivo: `paginas/templates/paginas/home.html` (a pasta `paginas` se repete de propósito; é uma regra do Django para evitar conflito de nomes entre apps).
2. Conteúdo do `home.html`:
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>{{ nome_site }}</title>
</head>
<body>
  <h1>{{ nome_site }}</h1>
  <p>Plano a partir de R$ {{ preco_base }} por mês.</p>
</body>
</html>
```
3. Mude a view para usar o template e enviar valores:
```python
from django.shortcuts import render


def home(request):
    contexto = {
        "nome_site": "Garimpa",
        "preco_base": 30,
    }
    return render(request, "paginas/home.html", contexto)
```
As chaves duplas `{{ }}` mostram valores do dicionário `contexto`. Recarregue a página e veja o resultado.

## Exercício
Crie sozinho a página `/sobre/`, com a view, o template e a rota. Dica: copie o raciocínio dos passos 3, 4 e 7. Mostre o texto "Sobre o Garimpa".

## Checkpoint
Me envie:
1. O conteúdo do seu `paginas/views.py` e `paginas/urls.py`.
2. O que apareceu no navegador em `/` e em `/sobre/`.
3. Se algum erro apareceu, copie a mensagem inteira.

## Perguntas para pensar
1. O que acontece se você esquecer de registrar o app em `INSTALLED_APPS`? (Teste e veja qual erro aparece.)
2. Por que a lógica fica na view e o HTML no template, em vez de tudo junto?

## Próxima aula
Servir a landing do front-end pelos templates do Django (CSS, JS e fontes como arquivos estáticos).
