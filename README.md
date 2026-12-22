# CardapIo

![Status](https://img.shields.io/badge/status-MVP-brightgreen?style=flat-square)
![Last Commit](https://img.shields.io/github/last-commit/IancSantana/CardapIo?style=flat-square)
![Repo Size](https://img.shields.io/github/repo-size/IancSantana/CardapIo?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-main%20%2F%20root-222222?style=flat-square&logo=githubpages&logoColor=white)

Cardapio digital white-label com acesso via QR Code, finalizacao de pedido no WhatsApp e painel operacional opcional.

## Estrutura do Projeto

- `index.html`: Cardapio digital mobile-first.
- `qrcode.html`: Gerador e download de QR Code em PNG.
- `painel.html`: Painel operacional opcional.
- `config/store.json`: Configuracao da loja, Pix, WhatsApp e produtos.
- `src/css/styles.css` e `src/js/*.js`: Estilos, persistencia local e fluxo WhatsApp.
- `scripts/publicar-github.ps1`: Script de commit e push.
- `docs/CONTEXTO.md`: Contexto tecnico e checklist.

## Execucao Local

Execute `python -m http.server 5500` na raiz do projeto e acesse:

- Cardapio: `http://localhost:5500/index.html`
- QR Code: `http://localhost:5500/qrcode.html`
- Painel: `http://localhost:5500/painel.html`

## Repositorio e GitHub Pages

- Repositorio: `[https://github.com/IancSantana/CardapIo.git](https://github.com/IancSantana/CardapIo.git)`
- Pages: `[https://iancsantana.github.io/CardapIo/](https://iancsantana.github.io/CardapIo/)`
- Ativar em **Settings -> Pages -> Deploy from a branch -> main / (root)**.
