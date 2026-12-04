const PRODUTOS = [
  {
    id: 1,
    categoria: "pizzas",
    nome: "Pizza Forno Especial",
    descricao: "Molho de tomate, muçarela, calabresa, cebola e azeitona preta.",
    ingredientes: "Muçarela, calabresa, cebola, azeitona preta, orégano",
    preco: "R$ 42,90",
    imagem: "img/pizza-1.jpg",
    whatsapp: "Olá! Gostaria de pedir uma Pizza Forno Especial Grande.",
  },
  {
    id: 2,
    categoria: "pizzas",
    nome: "Pizza Margherita",
    descricao: "Molho de tomate, muçarela de búfala, manjericão fresco e azeite.",
    ingredientes: "Muçarela de búfala, manjericão, azeite extra virgem",
    preco: "R$ 38,90",
    imagem: "img/pizza-2.jpg",
    whatsapp: "Olá! Gostaria de pedir uma Pizza Margherita.",
  },
  {
    id: 3,
    categoria: "pizzas",
    nome: "Pizza Quatro Queijos",
    descricao: "Muçarela, gorgonzola, parmesão e catupiry com toque de orégano.",
    ingredientes: "Muçarela, gorgonzola, parmesão, catupiry, orégano",
    preco: "R$ 45,90",
    imagem: "img/pizza-3.jpg",
    whatsapp: "Olá! Gostaria de pedir uma Pizza Quatro Queijos.",
  },
  {
    id: 4,
    categoria: "hamburgueres",
    nome: "Hambúrguer Brasa",
    descricao: "Blend de 180g, queijo prato, alface, tomate e molho da casa.",
    ingredientes: "Blend 180g, queijo prato, alface, tomate, molho da casa",
    preco: "R$ 34,90",
    imagem: "img/burger-1.jpg",
    whatsapp: "Olá! Gostaria de pedir um Hambúrguer Brasa.",
  },
  {
    id: 5,
    categoria: "hamburgueres",
    nome: "Hambúrguer Bacon Cheddar",
    descricao: "Blend de 180g, bacon crocante, cheddar, cebola roxa e maionese.",
    ingredientes: "Blend 180g, bacon, cheddar, cebola roxa, maionese",
    preco: "R$ 39,90",
    imagem: "img/burger-2.jpg",
    whatsapp: "Olá! Gostaria de pedir um Hambúrguer Bacon Cheddar.",
  },
  {
    id: 6,
    categoria: "hamburgueres",
    nome: "Hambúrguer Forno & Brasa",
    descricao: "Blend duplo de 180g, queijo, cebola caramelizada e molho barbecue.",
    ingredientes: "Blend duplo 180g, queijo, cebola caramelizada, molho barbecue",
    preco: "R$ 44,90",
    imagem: "img/burger-3.jpg",
    whatsapp: "Olá! Gostaria de pedir um Hambúrguer Forno &amp; Brasa.",
  },
  {
    id: 7,
    categoria: "acompanhamentos",
    nome: "Batata Rústica",
    descricao: "Batata ao forno com alecrim, sal grosso e azeite.",
    ingredientes: "Batata, alecrim, sal grosso, azeite",
    preco: "R$ 18,90",
    imagem: "img/acompanhamento-1.jpg",
    whatsapp: "Olá! Gostaria de pedir uma Batata Rústica.",
  },
  {
    id: 8,
    categoria: "acompanhamentos",
    nome: "Cebola Onion Rings",
    descricao: "Anéis de cebola empanados e fritos, crocantes.",
    ingredientes: "Cebola, farinha de trigo, óleo, tempero",
    preco: "R$ 22,90",
    imagem: "img/acompanhamento-2.jpg",
    whatsapp: "Olá! Gostaria de pedir Cebola Onion Rings.",
  },
  {
    id: 9,
    categoria: "bebidas",
    nome: "Refrigerante Lata",
    descricao: "Coca-Cola, Guaraná ou Sprite.",
    ingredientes: "Refrigerante 350ml",
    preco: "R$ 6,90",
    imagem: "img/bebida-1.jpg",
    whatsapp: "Olá! Gostaria de pedir um Refrigerante Lata.",
  },
  {
    id: 10,
    categoria: "bebidas",
    nome: "Suco Natural",
    descricao: "Laranja, abacaxi ou limão.",
    ingredientes: "Fruta natural, água, gelo",
    preco: "R$ 11,90",
    imagem: "img/bebida-2.jpg",
    whatsapp: "Olá! Gostaria de pedir um Suco Natural.",
  },
];

const DEPOIMENTOS = [
  {
    nome: "Marina Lopes",
    texto: "A pizza sai do forno com um cheiro que invade a rua. Massa leve, borda crocante. Pedimos toda sexta agora.",
    imagem: "img/depoimento-1.jpg",
  },
  {
    nome: "Ricardo Alves",
    texto: "O hambúrguer Brasa é o melhor que comi na região. O ponto da carne é impecável e o molho da casa faz toda diferença.",
    imagem: "img/depoimento-2.jpg",
  },
  {
    nome: "Fernanda Melo",
    texto: "Entrega rápida pelo WhatsApp, tudo quente e bem embalado. A batata rústica é viciante.",
    imagem: "img/depoimento-3.jpg",
  },
];

function montarCardapio() {
  const grade = document.getElementById("grade-cardapio");
  const filtroDestaques = document.getElementById("grade-destaques");

  PRODUTOS.forEach((p) => {
    const msg = encodeURIComponent(p.whatsapp);
    const el = document.createElement("article");
    el.className = "produto";
    el.dataset.categoria = p.categoria;
    el.innerHTML = `
      <div class="produto-imagem">
        <img src="${p.imagem}" alt="${p.nome}" loading="lazy">
      </div>
      <div class="produto-info">
        <span class="produto-categoria">${p.categoria}</span>
        <h3>${p.nome}</h3>
        <p class="produto-desc">${p.descricao}</p>
        <p class="produto-ingredientes">${p.ingredientes}</p>
        <span class="produto-preco">${p.preco}</span>
        <div class="produto-acoes">
          <button class="btn-whatsapp" type="button" onclick="abrirPedido('${p.nome}', '${msg}')">Pedir pelo WhatsApp</button>
        </div>
      </div>
    `;
    grade.appendChild(el);

    if (p.id <= 4) {
      const d = document.createElement("article");
      d.className = "produto";
      d.dataset.categoria = p.categoria;
      d.innerHTML = `
        <div class="produto-imagem">
          <img src="${p.imagem}" alt="${p.nome}" loading="lazy">
        </div>
        <div class="produto-info">
          <span class="produto-categoria">${p.categoria}</span>
          <h3>${p.nome}</h3>
          <p class="produto-desc">${p.descricao}</p>
          <p class="produto-ingredientes">${p.ingredientes}</p>
          <span class="produto-preco">${p.preco}</span>
          <div class="produto-acoes">
            <button class="btn-whatsapp" type="button" onclick="abrirPedido('${p.nome}', '${msg}')">Pedir pelo WhatsApp</button>
          </div>
        </div>
      `;
      filtroDestaques.appendChild(d);
    }
  });

  montarDepoimentos();
}

function montarDepoimentos() {
  const grade = document.getElementById("grade-depoimentos");
  DEPOIMENTOS.forEach((d) => {
    const el = document.createElement("article");
    el.className = "depoimento";
    el.innerHTML = `
      <div class="depoimento-autor">
        <img class="depoimento-avatar" src="${d.imagem}" alt="" loading="lazy">
        <div>
          <div class="depoimento-nome">${d.nome}</div>
        </div>
      </div>
      <p class="depoimento-texto">“${d.texto}”</p>
    `;
    grade.appendChild(el);
  });
}

function abrirPedido(nome, mensagem) {
  const url = `https://wa.me/5511999999999?text=${mensagem}`;
  window.open(url, "_blank", "noopener");
}

function filtrarCategoria(categoria) {
  const produtos = document.querySelectorAll(".produto");
  produtos.forEach((p) => {
    if (categoria === "todos" || p.dataset.categoria === categoria) {
      p.style.display = "flex";
    } else {
      p.style.display = "none";
    }
  });
}

document.querySelectorAll(".filtro").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    filtrarCategoria(botao.dataset.categoria);
  });
});

window.abrirPedido = abrirPedido;
