# Aula 2 — Criando o projeto Django e rodando o servidor

**Objetivo:** gerar o esqueleto do Django, ligar o servidor e entender o que cada arquivo faz.
**Onde:** PowerShell, em `D:\Projetos\garimpa\backend`, com o ambiente `(.venv)` ativo.

## Conceitos

**Projeto e app.** O *projeto* é o site inteiro (configurações e rotas principais). Um *app* é uma parte dele com uma função (contas, grupos, ofertas). Nesta aula criamos só o projeto.

**`manage.py`.** O comando do seu projeto. Tudo passa por ele: rodar o servidor, criar apps, mexer no banco.

**Servidor de desenvolvimento.** O `runserver` liga um site local só para você testar. Não é para publicar na internet.

## Passo a passo

### 1. Confirme que o ambiente está ativo
O terminal deve mostrar `(.venv)`. Se não mostrar, ative de novo (aula 1, passo 3).

### 2. Crie o projeto
```powershell
django-admin startproject config .
```
- `config` é o nome da pasta de configurações do projeto.
- O **ponto final** é importante: ele cria os arquivos aqui em `backend/`, em vez de criar uma pasta extra.

### 3. Veja o que foi criado
```powershell
Get-ChildItem -Recurse -File -Exclude *.pyc | Where-Object FullName -notmatch '\.venv' | Select-Object -ExpandProperty FullName
```
Você deve ver `manage.py` e, dentro de `config/`: `__init__.py`, `settings.py`, `urls.py`, `asgi.py` e `wsgi.py`.

### 4. Ligue o servidor
```powershell
python manage.py runserver
```
Abra http://127.0.0.1:8000 no navegador. Deve aparecer a página de boas-vindas do Django com um foguete.
Para desligar o servidor: `Ctrl + C` no terminal.

O terminal vai avisar `You have 18 unapplied migrations` (ou número parecido). Por enquanto, ignore. Isso tem a ver com o banco de dados e vamos tratar na Fase 3.

### 5. Leia os arquivos (sem mexer ainda)
Abra no VS Code e leia com calma:
- `manage.py`: só chama o Django. Raramente se mexe.
- `config/settings.py`: as configurações. Procure `INSTALLED_APPS`, `DATABASES`, `LANGUAGE_CODE`, `TIME_ZONE` e `DEBUG`.
- `config/urls.py`: a lista de rotas. Hoje só tem `admin/`.
- `config/wsgi.py` e `asgi.py`: usados na hora de publicar o site. Ignore por enquanto.

### 6. Exercício: traduza o projeto
Em `config/settings.py`, mude estas duas linhas:
```python
LANGUAGE_CODE = "pt-br"
TIME_ZONE = "America/Sao_Paulo"
```
Com o servidor rodando, ele recarrega sozinho. Abra http://127.0.0.1:8000/admin/ e veja o que mudou (ainda não dá para entrar, não temos usuário).

### 7. Mantenha o segredo fora do Git (só leia, não mexa)
Em `settings.py` existe a `SECRET_KEY`. Hoje ela é uma chave de desenvolvimento. Antes de publicar o site, ela vai para um arquivo `.env`, que o `.gitignore` já bloqueia. Faremos isso na Fase 3.

## Checkpoint
Me envie:
1. A saída do `runserver` (as primeiras linhas que aparecem no terminal).
2. O que mudou na tela do `/admin/` depois do exercício.

## Perguntas para pensar
1. Por que o comando tem o ponto final (`startproject config .`)?
2. Qual arquivo você abriria para adicionar uma nova página ao site?

## Próxima aula
Criar o primeiro app e a primeira view, e servir uma página pelo Django.
