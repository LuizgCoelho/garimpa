# Aula 4 — Servindo a landing pelo Django (templates e arquivos estáticos)

**Objetivo:** abrir a landing page do Garimpa pelo Django, com CSS, JavaScript e fontes funcionando.
**Onde:** `D:\Projetos\garimpa\backend`, com `(.venv)` ativo.

## O que eu já preparei (front-end)
- `paginas/templates/paginas/landing.html`: a landing convertida em template Django.
- `paginas/static/paginas/`: pastas `css/`, `js/`, `fonts/`, `vendor/` e `assets/`.
- A pasta `frontend/` deixou de existir. A landing agora vive dentro do app `paginas`.

## Conceitos

**Arquivos estáticos.** CSS, JavaScript, fontes e imagens que não mudam a cada pedido. O Django os serve pelo endereço `/static/...`.

**`{% load static %}` e `{% static '...' %}`.** No topo do template, `{% load static %}` liberta a tag. Depois, `{% static 'paginas/css/styles.css' %}` vira o endereço correto do arquivo. Abra o `landing.html` e veja as linhas 1, 10, 24, 25 e 443 a 445.

**Por que `static/paginas/` e não só `static/`?** Pelo mesmo motivo dos templates: evitar conflito de nomes entre apps.

**Quem serve os arquivos?** Com `DEBUG = True`, o próprio `runserver` serve. Na hora de publicar o site, isso muda (vamos ver na Fase 7).

## Passo a passo

### 1. Faça duas limpezas em `paginas/views.py` e `config/settings.py`
1. Em `views.py`, apague o `from django.http import HttpResponse`, que não é usado.
2. Em `settings.py`, mova `'paginas'` para o **fim** de `INSTALLED_APPS`, depois dos apps do Django.

### 2. Aponte a view `home` para a landing
Em `views.py`, a função `home` não precisa mais do dicionário `contexto`. Troque o template para `'paginas/landing.html'`:
```python
def home(request):
    return render(request, 'paginas/landing.html')
```

### 3. Rode e confira
```powershell
python manage.py runserver
```
Abra http://127.0.0.1:8000. Deve aparecer a landing completa, com tema escuro, fontes e animações.

Olhe o terminal do servidor. Você deve ver linhas como:
```
"GET /static/paginas/css/styles.css HTTP/1.1" 200
```
O `200` quer dizer que o arquivo foi encontrado. Um `404` ali quer dizer caminho errado.

### 4. Experimento
1. Pare o servidor e, em `landing.html`, mude de propósito o nome de um arquivo, por exemplo `styles.css` para `estilos.css`.
2. Recarregue e veja o que quebra e o que aparece no terminal (`404`).
3. Desfaça a mudança.

### 5. Exercício: link para a página Sobre usando `{% url %}`
No `landing.html`, no `<nav aria-label="Rodapé">`, adicione um link para a página Sobre **sem escrever o endereço na mão**:
```html
<a href="{% url 'sobre' %}">Sobre</a>
```
O `'sobre'` é o `name` que você deu à rota em `paginas/urls.py`. Se um dia o endereço mudar, o link continua certo.

### 6. Seu primeiro teste automático
Abra `paginas/tests.py` e escreva:
```python
from django.test import TestCase


class PaginasTests(TestCase):
    def test_home_responde_200(self):
        resposta = self.client.get('/')
        self.assertEqual(resposta.status_code, 200)

    def test_sobre_responde_200(self):
        # TODO: escreva você, no mesmo estilo
        ...

    def test_home_tem_o_nome_do_produto(self):
        # TODO: confira que o texto "Garimpa" aparece na resposta.
        # Dica: self.assertContains(resposta, "Garimpa")
        ...
```
Complete os dois `TODO` e rode:
```powershell
python manage.py test
```
O resultado esperado é `OK`.

## Checkpoint
Eu confiro direto na pasta: `views.py`, `settings.py`, `landing.html` e `tests.py`. Você só precisa me dizer, no chat:
1. Se a landing abriu com visual completo.
2. O que aconteceu no experimento do passo 4.
3. Se algum teste falhou (cole o erro).

## Perguntas para pensar
1. Por que testar com `self.client.get('/')` é melhor do que abrir o navegador a cada mudança?
2. O que `{% url 'sobre' %}` resolve que `href="/sobre/"` não resolve?

## Próxima aula (Fase 3)
Banco de dados: instalar o PostgreSQL e conectar o Django.
