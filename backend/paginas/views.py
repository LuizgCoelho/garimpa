from django.shortcuts import render

# Create your views here.
from django.http import HttpResponse

def home(request):
    contexto = {
        'nome_site': 'Garimpa',
        'preco_base': 30
    }
    return render(request, 'paginas/home.html', contexto)

def sobre(request):
    return render(request, 'paginas/sobre.html')