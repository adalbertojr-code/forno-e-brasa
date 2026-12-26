# Forno e Brasa

![Tela inicial do site Forno e Brasa](https://s0.wp.com/mshots/v1/https%3A%2F%2Fadalbertojr-code.github.io%2Fforno-e-brasa%2F?w=1200)

Site demonstrativo de uma pizzaria e hamburgueria artesanal. O projeto é estático: o cardápio e as escolhas ficam no navegador, e a finalização abre uma mensagem pré-preenchida no WhatsApp.

**Demo ao vivo:** https://adalbertojr-code.github.io/forno-e-brasa/

## Funcionalidades

- Cardápio com produtos, opções e filtros
- Carrinho de pedidos no navegador
- Finalização do pedido pelo WhatsApp com mensagem pré-preenchida
- Menu, animações e layout responsivo
- Fotos e vídeo na página

## Tecnologias

- HTML5
- CSS3
- JavaScript
- GitHub Pages

Não há processo de build nem dependências npm neste protótipo.

## Como rodar

Abra o `index.html` no navegador. Se preferir usar um servidor local, execute `python -m http.server 8077` na pasta do projeto e acesse `http://localhost:8077`.

## Organização

- `index.html`: seções, formulários e estrutura da página.
- `css/style.css`: visual principal e responsividade.
- `css/carrinho.css`: estilos do carrinho.
- `js/produtos.js`: produtos, opções, carrinho e filtros.
- `js/app.js`: menu, animações e envio do pedido para o WhatsApp.
- `img/`: fotos e vídeo usados na página.
- `arquivo-modelos/`: modelos anteriores do site, guardados como arquivo e fora da versão publicada.

## Atualizar o cardápio

Edite os produtos e preços em `js/produtos.js`. As fotos precisam ficar em `img/` e o caminho usado no produto deve corresponder exatamente ao nome do arquivo.

## Observação sobre a demonstração

Os comentários exibidos na página são conteúdo de demonstração, não avaliações verificadas. Antes de apresentar o site para uma empresa real, substitua esse conteúdo por avaliações autorizadas.

## Autor

Desenvolvido por [Adalberto Júnior](https://github.com/adalbertojr-code).
