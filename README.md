# Forno & Brasa

Pizzas e hambúrgueres assados no forno a lenha. Site institucional com cardápio, depoimentos e pedido pelo WhatsApp.

## Estrutura

```
forno-ebrasa/
├── index.html        # Página principal (7 seções)
├── css/
│   └── style.css     # Estilos (paleta carvão, café, terracota, cobre, creme)
├── js/
│   ├── produtos.js   # Dados do cardápio, depoimentos e filtro
│   └── app.js        # Menu mobile e revelação das seções
└── img/              # Imagens do site
```

## Como rodar localmente

Abra o `index.html` diretamente no navegador, ou use um servidor local:

```bash
python -m http.server 8077
```

Depois acesse `http://localhost:8077`.

## Como editar

- **Cardápio**: acesse `js/produtos.js` e altere o array `PRODUTOS` (nome, descrição, ingredientes, preço e imagem).
- **WhatsApp**: substitua o número `5511999999999` pelos links de `wa.me` em `index.html` e `js/produtos.js`.
- **Imagens**: coloque as fotos reais na pasta `img/` mantendo os mesmos nomes de arquivo.

## Regras da missão (dupla)

Este repositório deve ser usado em dupla, seguindo:

1. Um cria o repositório e convida o outro como colaborador.
2. Cada um cria sua própria branch (ex: `seunome-hero`, `parceiro-cardapio`).
3. Nunca commite direto no `main`. Use Pull Requests para revisar antes de juntar.
4. Commit com nome claro: "adicionei seção de serviços", "corrigi cardápio", etc.
5. Nada de enviar código por WhatsApp ou print — tudo pelo GitHub.
