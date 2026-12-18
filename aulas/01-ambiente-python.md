# Aula 1 — Ambiente Python e Django

**Objetivo:** deixar o computador pronto para o backend do Garimpa, com um ambiente virtual e o Django instalado.
**Você faz:** todos os comandos. Eu explico e corrijo.
**Onde:** PowerShell, dentro de `D:\Projetos\garimpa`.

## Conceitos (leia antes)

**Ambiente virtual (`venv`).** É uma pasta com uma cópia isolada do Python e das bibliotecas do projeto. Sem ele, todo projeto instalaria bibliotecas no mesmo lugar e versões diferentes brigariam entre si. Com ele, o Garimpa tem as suas versões, e outros projetos têm as deles.

**`pip`.** O instalador de bibliotecas do Python. `pip install django` baixa o Django e coloca no ambiente ativo.

**`requirements.txt`.** A lista das bibliotecas e versões do projeto. Quem clonar o repositório roda um comando e instala tudo igual. É o equivalente a "receita" do ambiente.

**Django.** Framework web em Python. Ele organiza o site em partes: rotas (URLs), lógica (views), banco (models) e páginas (templates). Vamos conhecer cada uma nas próximas aulas.

## Passo a passo

### 1. Entre na pasta do projeto e crie a pasta do backend
```powershell
cd D:\Projetos\garimpa
mkdir backend
cd backend
```
O `frontend/` já existe ao lado. O backend vai ficar em `backend/`.

### 2. Crie o ambiente virtual
```powershell
python -m venv .venv
```
Isso cria a pasta `.venv`. Ela já está no `.gitignore`, então não vai para o GitHub.

### 3. Ative o ambiente
```powershell
.\.venv\Scripts\Activate.ps1
```
Se der erro de "execução de scripts desabilitada", rode uma vez só:
```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```
e repita a ativação. Quando funcionar, o terminal mostra `(.venv)` no começo da linha. **Sempre que abrir um terminal novo para o projeto, ative de novo.**

### 4. Confira que está usando o Python do ambiente
```powershell
python -c "import sys; print(sys.prefix)"
```
O caminho impresso deve terminar em `garimpa\backend\.venv`.

### 5. Atualize o pip e instale o Django
```powershell
python -m pip install --upgrade pip
python -m pip install django
```

### 6. Confira a versão instalada
```powershell
python -m django --version
```

### 7. Gere o requirements.txt
```powershell
pip freeze | Set-Content requirements.txt -Encoding ascii
```
Abra o arquivo e veja o que apareceu. Use `-Encoding ascii` de propósito: no PowerShell 5.1, o `>` salva em UTF-16 e o `pip` não consegue ler depois.

## Checkpoint
Rode e me envie a saída destes dois comandos:
```powershell
python -m django --version
Get-Content requirements.txt
```

## Perguntas para pensar (sem pressa)
1. O que aconteceria se você instalasse o Django sem ativar o ambiente virtual?
2. Por que `requirements.txt` vai para o Git e `.venv` não?

## Próxima aula
Criar o projeto Django e rodar o servidor pela primeira vez.
