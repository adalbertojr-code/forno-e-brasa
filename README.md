# Forno & Brasa

Site demonstrativo de uma pizzaria e hamburgueria artesanal. O projeto é estático: o cardápio e as escolhas ficam no navegador, e a finalização abre uma mensagem pré-preenchida no WhatsApp.

## Abrir localmente

Abra `index.html` no navegador. Se preferir usar um servidor local, execute `python -m http.server 8077` na pasta do projeto e acesse `http://localhost:8077`.

## Organização

- `index.html`: seções, formulários e estrutura da página.
- `css/style.css`: visual principal e responsividade.
- `css/carrinho.css`: estilos do carrinho.
- `js/produtos.js`: produtos, opções, carrinho e filtros.
- `js/app.js`: menu, animações e envio do pedido para o WhatsApp.
- `img/`: fotos e vídeo usados na página.

Não há processo de build nem dependências npm neste protótipo.

## Atualizar o cardápio

Só editar os produtos e preços em `js/produtos.js`. As fotos precisam ficar em `img/` e o caminho usado no produto deve corresponder exatamente ao nome do arquivo.

## Demonstração

Os comentários exibidos na página são conteúdo de demonstração, não avaliações verificadas. Mudanças troco por avaliações autorizadas antes de apresentar o site como negócio real.

**Demo:** [https://adalbertojr-code.github.io/forno-e-brasa/](https://adalbertojr-code.github.io/forno-e-brasa/)

