const PRODUTOS = [
  /* ---------- HAMBÚRGUERES ---------- */
  { id: 1, categoria: "hamburgueres", nome: "Crispy Chicken & Cheese", descricao: "Pão brioche macio, sobrecoxa de frango empanada crocante, queijo derretido, rodelas de tomate fresco, alface crespa e maionese especial da casa.", preco: "R$ 36,90", imagem: "img/crispy-chicken-cheese.webp", whatsapp: "Olá! Gostaria de pedir um Crispy Chicken & Cheese.", opcoes: [] },
  { id: 2, categoria: "hamburgueres", nome: "Pesto & Mozzarella Burger", descricao: "Pão com gergelim, blend bovino alto suculento, queijo branco derretido, molho pesto artesanal de ervas, tomate fatiado e rúcula fresca.", preco: "R$ 42,90", imagem: "img/pesto-mozzarella-burger.webp", whatsapp: "Olá! Gostaria de pedir um Pesto & Mozzarella Burger.", opcoes: [] },
  { id: 3, categoria: "hamburgueres", nome: "BBQ & Onion Rings", descricao: "Pão com gergelim, blend bovino suculento, queijo cheddar derretido, molho barbecue encorpado, anéis de cebola empanados crocantes e base de alface com molho da casa.", preco: "R$ 44,90", imagem: "img/bbq-onion-rings.webp", whatsapp: "Olá! Gostaria de pedir um BBQ & Onion Rings.", opcoes: [] },
  { id: 4, categoria: "hamburgueres", nome: "Double Bacon Melt", descricao: "Pão brioche, blend duplo de carne, bacon crocante, queijo derretido, picles, cebola caramelizada e molho da casa.", preco: "R$ 49,90", imagem: "img/double-bacon-melt.webp", whatsapp: "Olá! Gostaria de pedir um Double Bacon Melt.", opcoes: [] },
  { id: 5, categoria: "hamburgueres", nome: "Classic Cheddar", descricao: "Pão com gergelim, blend bovino suculento, queijo cheddar derretido, tomate fatiado, alface crespa e molho especial.", preco: "R$ 38,90", imagem: "img/classic-cheddar.webp", whatsapp: "Olá! Gostaria de pedir um Classic Cheddar.", opcoes: [] },
  { id: 6, categoria: "hamburgueres", nome: "Double Cheddar Overload (Edição Especial)", descricao: "Pão com gergelim, blend bovino suculento, fatias generosas de bacon crocante, queijo cheddar derretido, queijo cheddar extra, alface fresca e molho cremoso da casa.", preco: "R$ 45,90", imagem: "img/double-cheddar-overload-edicao-especial.webp", whatsapp: "Olá! Gostaria de pedir um Double Cheddar Overload.", opcoes: [] },
  /* ---------- PIZZAS ---------- */
  { id: 7, categoria: "pizzas", nome: "Pepperoni", descricao: "Molho de tomate, muçarela, pepperoni fatiado e orégano.", preco: "R$ 45,90 / R$ 52,90 / R$ 59,90", imagem: "img/pepperoni.webp", whatsapp: "Olá! Gostaria de pedir uma Pizza Pepperoni.", opcoes: [ { tipo: "Tamanho", valores: ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"] }, { tipo: "Borda", valores: ["Sem borda", "Borda de Cheddar (+R$ 7,00)", "Borda de Catupiry (+R$ 7,00)"] } ] },
  { id: 8, categoria: "pizzas", nome: "Margherita", descricao: "Molho de tomate, muçarela de búfala, manjericão fresco e azeite.", preco: "R$ 42,90 / R$ 48,90 / R$ 54,90", imagem: "img/margherita.webp", whatsapp: "Olá! Gostaria de pedir uma Pizza Margherita.", opcoes: [ { tipo: "Tamanho", valores: ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"] }, { tipo: "Borda", valores: ["Sem borda", "Borda de Cheddar (+R$ 7,00)", "Borda de Catupiry (+R$ 7,00)"] } ] },
  { id: 9, categoria: "pizzas", nome: "Quatro Queijos", descricao: "Muçarela, gorgonzola, parmesão e catupiry com toque de orégano.", preco: "R$ 48,90 / R$ 55,90 / R$ 62,90", imagem: "img/quatro-queijos.webp", whatsapp: "Olá! Gostaria de pedir uma Pizza Quatro Queijos.", opcoes: [ { tipo: "Tamanho", valores: ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"] }, { tipo: "Borda", valores: ["Sem borda", "Borda de Cheddar (+R$ 7,00)", "Borda de Catupiry (+R$ 7,00)"] } ] },
  { id: 10, categoria: "pizzas", nome: "Pampa Nobre", descricao: "Molho de tomate, muçarela, carne desfiada, cebola roxa fatiada, azeitonas pretas, orégano e azeite.", preco: "R$ 46,90 / R$ 55,90 / R$ 64,90", imagem: "img/pampa-nobre.webp", whatsapp: "Olá! Gostaria de pedir uma Pizza Pampa Nobre.", opcoes: [ { tipo: "Tamanho", valores: ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"] }, { tipo: "Borda", valores: ["Sem borda", "Borda de Cheddar (+R$ 7,00)", "Borda de Catupiry (+R$ 7,00)"] } ] },
  { id: 11, categoria: "pizzas", nome: "Funghi e Presunto", descricao: "Molho de tomate, muçarela, cogumelos frescos salteados, presunto cozido desfiado, orégano e azeite de oliva.", preco: "R$ 52,90 / R$ 62,90 / R$ 72,90", imagem: "img/funghi-presunto.webp", whatsapp: "Olá! Gostaria de pedir uma Pizza Funghi e Presunto.", opcoes: [ { tipo: "Tamanho", valores: ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"] }, { tipo: "Borda", valores: ["Sem borda", "Borda de Cheddar (+R$ 7,00)", "Borda de Catupiry (+R$ 7,00)"] } ] },
  { id: 12, categoria: "pizzas", nome: "Rúcula com Tomate Seco e Parmesão (Especial)", descricao: "Molho de tomate, muçarela, folhas frescas de rúcula, tomates secos ou cereja, lascas de queijo parmesão e redução de balsâmico.", preco: "R$ 49,90 / R$ 59,90 / R$ 68,90", imagem: "img/rucula-tomate-seco-parmesao-especial.webp", whatsapp: "Olá! Gostaria de pedir uma Pizza Rúcula.", opcoes: [ { tipo: "Tamanho", valores: ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"] }, { tipo: "Borda", valores: ["Sem borda", "Borda de Cheddar (+R$ 7,00)", "Borda de Catupiry (+R$ 7,00)"] } ] },
  { id: 13, categoria: "pizzas", nome: "Morango com Chocolate", descricao: "Pizza doce com creme de chocolate, morangos frescos e raspas de chocolate.", preco: "R$ 44,90 / R$ 53,90 / R$ 62,90", imagem: "img/morango-chocolate.webp", whatsapp: "Olá! Gostaria de pedir uma Pizza Morango com Chocolate.", opcoes: [ { tipo: "Tamanho", valores: ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"] }, { tipo: "Borda", valores: ["Sem borda", "Borda de doce de leite (+R$ 7,00)", "Borda de brigadeiro (+R$ 7,00)"] } ] },
  /* ---------- ACOMPANHAMENTOS ---------- */
  { id: 14, categoria: "acompanhamentos", nome: "Batatas Rústicas", descricao: "Batatas rústicas crocantes com tempero da casa.", preco: "R$ 29,90 / R$ 49,90", imagem: "img/batatas-rusticas.webp", whatsapp: "Olá! Gostaria de pedir Batatas Rústicas.", opcoes: [ { tipo: "Tamanho", valores: ["300g", "600g"] } ] },
  { id: 15, categoria: "acompanhamentos", nome: "Onion Rings", descricao: "Anéis de cebola empanados crocantes.", preco: "R$ 24,90 / R$ 39,90", imagem: "img/onion-rings.webp", whatsapp: "Olá! Gostaria de pedir Onion Rings.", opcoes: [ { tipo: "Tamanho", valores: ["300g", "600g"] } ] },
  /* ---------- BEBIDAS ---------- */
  { id: 16, categoria: "bebidas", nome: "Refrigerante", descricao: "Refrigerante gelado da casa.", preco: "R$ 6,90 / R$ 12,90", imagem: "img/refri.webp", whatsapp: "Olá! Gostaria de pedir um Refrigerante.", opcoes: [ { tipo: "Sabor", valores: ["Coca-Cola", "Sprite", "Guaraná"] }, { tipo: "Tamanho", valores: ["Lata (350ml)", "2 Litros"] } ] },
  { id: 17, categoria: "bebidas", nome: "Suco Natural", descricao: "Suco natural da casa.", preco: "R$ 8,90", imagem: "img/sucos.webp", whatsapp: "Olá! Gostaria de pedir um Suco Natural.", opcoes: [ { tipo: "Sabor", valores: ["Morango", "Maracujá", "Abacaxi com Hortelã", "Laranja"] } ] }
];

const TAXA_ENTREGA = 7.9;
const ENTREGA_GRATIS_A_PARTIR_DE = 120;
const CUPONS = { BRASA10: { tipo: "percentual", valor: 10 } };
const QTD_PROMO = {};
const PROMOCOES = [
  { id: 1, nome: "Noite de pizza", descricao: "Pizza Pepperoni média (30cm, 8 fatias) + Coca-Cola 2L.", inclui: "Pepperoni média, sem borda + Coca-Cola 2L", precoOriginal: 58.8, preco: 48.8, imagem: "img/pepperoni.webp" },
  { id: 2, nome: "Combo da chapa", descricao: "Dois Classic Cheddar com uma porção de Batatas Rústicas 300g.", inclui: "2 Classic Cheddar + Batatas Rústicas 300g", precoOriginal: 107.7, preco: 87.2, imagem: "img/classic-cheddar.webp" },
  { id: 3, nome: "Um doce final", descricao: "Pizza Morango com Chocolate média (30cm) + suco natural de morango.", inclui: "Morango com Chocolate média + Suco de Morango", precoOriginal: 53.8, preco: 44.7, imagem: "img/morango-chocolate.webp" }
];

let carrinho = [];
let cupomAplicado = "";

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, (caractere) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[caractere]);
}

function formatarDinheiro(valor) {
  return `R$ ${Number(valor || 0).toFixed(2).replace(".", ",")}`;
}

function calcularResumoCarrinho() {
  const subtotal = carrinho.reduce((soma, item) => soma + (Number(item.precoNum) || 0), 0);
  const recebimento = document.querySelector('input[name="recebimento"]:checked')?.value || "entrega";
  const regiao = document.getElementById("regiao-entrega")?.value || "bombinhas";
  const entregaGratis = recebimento === "entrega" && (
    regiao === "bombinhas" || subtotal >= ENTREGA_GRATIS_A_PARTIR_DE
  );
  const taxaEntrega = recebimento === "entrega" && subtotal > 0 && !entregaGratis ? TAXA_ENTREGA : 0;
  const cupom = CUPONS[cupomAplicado];
  const desconto = cupom?.tipo === "percentual"
    ? Math.round(subtotal * cupom.valor) / 100
    : 0;
  return { subtotal, recebimento, regiao, taxaEntrega, desconto, entregaGratis, total: subtotal - desconto + taxaEntrega };
}

function criarOfertas() {
  const grade = document.getElementById("grade-ofertas");
  if (!grade) return;

  grade.innerHTML = PROMOCOES.map((oferta) => `
    <article class="oferta-card">
      <div class="oferta-imagem">
        <img src="${escaparHTML(oferta.imagem)}" alt="${escaparHTML(oferta.nome)}" loading="lazy">
        <span class="oferta-desconto" aria-label="${Math.round((1 - oferta.preco / oferta.precoOriginal) * 100)} por cento de desconto">−${Math.round((1 - oferta.preco / oferta.precoOriginal) * 100)}%</span>
      </div>
      <div class="oferta-info">
        <span class="oferta-tipo">Combo da casa</span>
        <h3>${escaparHTML(oferta.nome)}</h3>
        <p class="oferta-descricao">${escaparHTML(oferta.descricao)}</p>
        <p class="oferta-inclui">${escaparHTML(oferta.inclui)}</p>
        <div class="oferta-compra">
          <div class="oferta-precos">
            <span class="oferta-preco-antigo">${formatarDinheiro(oferta.precoOriginal)}</span>
            <strong class="oferta-preco-atual">${formatarDinheiro(oferta.preco)}</strong>
          </div>
          <div class="oferta-qtd">
            <button type="button" class="qtd-btn" onclick="alterarQtdPromocao(${oferta.id}, -1)">−</button>
            <span class="qtd-valor" id="qtd-promocao-${oferta.id}">0</span>
            <button type="button" class="qtd-btn" onclick="alterarQtdPromocao(${oferta.id}, 1)">+</button>
          </div>
          <button class="btn btn-terracota" type="button" data-acao="adicionar-promocao" data-promo-id="${oferta.id}"><span aria-hidden="true">+</span> Adicionar</button>
        </div>
      </div>
    </article>
  `).join("");
}

/* ---------- Modal de escolha do item ---------- */
function getTextoBotao(categoria) {
  switch (categoria) {
    case "pizzas": return "Eu quero!";
    case "hamburgueres": return "Eu preciso!";
    case "acompanhamentos": return "Quero esse!";
    case "bebidas": return "Coloca na sacola!";
    default: return "Adicionar";
  }
}

function abrirEscolha(id) {
  const produto = PRODUTOS.find(p => String(p.id) === String(id));
  if (!produto) return;

  const modal = document.getElementById("escolha-modal");
  const corpo = document.getElementById("escolha-corpo");
  if (!modal || !corpo) return;

  let linhasHTML = "";
  Object.keys(QTD_LINHAS).forEach((chave) => delete QTD_LINHAS[chave]);

  const criarLinha = (indice, nome, preco) => {
    const nomeSeguro = escaparHTML(nome);
    const precoFormatado = Number(preco).toFixed(2).replace(".", ",");
    return `<div class="opcao-linha" data-linha="${indice}" data-preco="${Number(preco)}" data-label="${nomeSeguro}">
      <div class="opcao-linha-info"><span class="opcao-linha-nome">${nomeSeguro}</span><span class="opcao-linha-preco">R$ ${precoFormatado}</span></div>
      <div class="opcao-linha-qtd">
        <button type="button" class="qtd-btn" data-acao="alterar-qtd-linha" data-linha="${indice}" data-delta="-1" aria-label="Diminuir ${nomeSeguro}">−</button>
        <span class="qtd-valor" id="qtd-linha-${indice}" aria-live="polite">0</span>
        <button type="button" class="qtd-btn" data-acao="alterar-qtd-linha" data-linha="${indice}" data-delta="1" aria-label="Adicionar ${nomeSeguro}">+</button>
      </div>
    </div>`;
  };

  if (produto.categoria === "pizzas") {
    // Pizzas: linhas por tamanho (Média/Grande/Família) × borda (sem/com)
    const tamanhos = ["Média (30cm) — 8 fatias", "Grande (35cm) — 12 fatias", "Família (40cm) — 16 fatias"];
    const precosBase = produto.preco.split("/").map(p => parseFloat(p.replace("R$", "").replace(",", ".").trim()));
    const bordas = produto.id === 13
      ? [
          { nome: "Sem borda", extra: 0 },
          { nome: "Com borda de doce de leite", extra: 7 },
          { nome: "Com borda de brigadeiro", extra: 7 }
        ]
      : [
          { nome: "Sem borda", extra: 0 },
          { nome: "Com borda de Cheddar", extra: 7 },
          { nome: "Com borda de Catupiry", extra: 7 }
        ];
    let linhaIndex = 0;
    bordas.forEach((borda) => {
      tamanhos.forEach((tm, ti) => {
        const precoBase = precosBase[ti] || precosBase[0];
        const precoFinal = precoBase + borda.extra;
        const label = `${tm} — ${borda.nome}`;
        linhasHTML += criarLinha(linhaIndex, label, precoFinal);
        linhaIndex++;
      });
    });
  } else if (produto.categoria === "bebidas") {
    // Bebidas: sucos têm sabores; refrigerantes também combinam sabor e tamanho.
    const sabores = produto.opcoes?.find(opt => opt.tipo === "Sabor")?.valores || [""];
    const tamanhos = produto.opcoes?.find(opt => opt.tipo === "Tamanho")?.valores || [""];
    const precosBase = produto.preco.split("/").map(p => parseFloat(p.replace("R$", "").replace(",", ".").trim()));
    let linhaIndex = 0;
    sabores.forEach((sabor) => {
      tamanhos.forEach((tm, ti) => {
        const precoBase = precosBase[ti] ?? precosBase[0] ?? 0;
        const label = [sabor, tm].filter(Boolean).join(" — ");
        linhasHTML += criarLinha(linhaIndex, label || produto.nome, precoBase);
        linhaIndex++;
      });
    });
  } else {
    const precosBase = produto.preco.split("/").map(p => parseFloat(p.replace("R$", "").replace(",", ".").trim()));
    let linhaIndex = 0;
    const tamanhos = produto.opcoes?.find(opt => opt.tipo === "Tamanho")?.valores;
    if (tamanhos) {
      tamanhos.forEach((tamanho, indice) => {
        linhasHTML += criarLinha(linhaIndex++, tamanho, precosBase[indice] ?? precosBase[0] ?? 0);
      });
    } else {
      linhasHTML = criarLinha(0, produto.nome, precosBase[0] ?? 0);
    }
  }

  const textoBotao = getTextoBotao(produto.categoria);

  corpo.innerHTML = `
    <h3 class="escolha-titulo" id="escolha-titulo">${escaparHTML(produto.nome)}</h3>
    <p class="escolha-descricao">${escaparHTML(produto.descricao)}</p>
    <div class="opcao-linhas">${linhasHTML}</div>
    <div class="escolha-preco" id="escolha-preco" aria-live="polite">Total: R$ 0,00</div>
    <div class="escolha-botoes">
      <button class="btn btn-terracota" data-acao="confirmar-escolha" data-produto-id="${produto.id}">${textoBotao}</button>
      <button class="btn btn-outline" data-acao="fechar-escolha">Fechar</button>
    </div>
  `;

  modal.classList.add("aberto");
  modal.dataset.escolhaId = String(produto.id);
  atualizarPrecoEscolhaMultipla();
  corpo.querySelector('[data-acao="confirmar-escolha"]')?.focus();
}

function fecharEscolha() {
  const modal = document.getElementById("escolha-modal");
  if (modal) modal.classList.remove("aberto");
}

// ---------- Quantidade por linha ----------
const QTD_LINHAS = {};

function alterarQtdLinha(idx, delta) {
  QTD_LINHAS[idx] = Math.max(0, (QTD_LINHAS[idx] || 0) + delta);
  const el = document.getElementById(`qtd-linha-${idx}`);
  if (el) el.textContent = QTD_LINHAS[idx];
  atualizarPrecoEscolhaMultipla();
}

function atualizarPrecoEscolhaMultipla() {
  const linhas = document.querySelectorAll(".opcao-linha");
  let total = 0;
  linhas.forEach((linha) => {
    const idx = linha.dataset.linha;
    const qtd = QTD_LINHAS[idx] || 0;
    const preco = parseFloat(linha.dataset.preco);
    total += preco * qtd;
  });
  const el = document.getElementById("escolha-preco");
  if (el) el.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
}

function alterarQtdPromocao(promoId, delta) {
  // Promoções: começa em 0, Math.max garante mínimo 0
  QTD_PROMO[promoId] = Math.max(0, (QTD_PROMO[promoId] || 0) + delta);
  const el = document.getElementById(`qtd-promocao-${promoId}`);
  if (el) el.textContent = QTD_PROMO[promoId];
}

// ---------- Confirmar escolha múltipla ----------
function confirmarEscolhaMultipla(id) {
  const produto = PRODUTOS.find(p => String(p.id) === String(id));
  if (!produto) return;

  const linhas = document.querySelectorAll(".opcao-linha");
  let adicionou = false;

  linhas.forEach((linha) => {
    const idx = linha.dataset.linha;
    const qtd = QTD_LINHAS[idx] || 0;
    if (qtd <= 0) return;

    const preco = parseFloat(linha.dataset.preco);
    const label = linha.dataset.label;
    const totalItem = preco * qtd;
    const precoFinal = `R$ ${totalItem.toFixed(2).replace(".", ",")}`;

    const chave = `${produto.id}::${label}`;
    const existente = carrinho.find((it) => it.chave === chave);
    if (existente) {
      existente.quantidade += qtd;
      existente.precoNum = existente.precoNum + totalItem;
      existente.preco = `R$ ${existente.precoNum.toFixed(2).replace(".", ",")}`;
    } else {
      carrinho.push({
        id: produto.id,
        nome: label === produto.nome ? produto.nome : `${produto.nome} — ${label}`,
        categoria: produto.categoria,
        preco: precoFinal,
        precoNum: totalItem,
        quantidade: qtd,
        imagem: produto.imagem,
        opcoes: { "Variação": label },
        chave
      });
    }
    adicionou = true;
  });

  if (!adicionou) {
    alert("Selecione pelo menos uma quantidade.");
    return;
  }

  // Reset quantidades
  Object.keys(QTD_LINHAS).forEach(k => delete QTD_LINHAS[k]);

  atualizarBadgeCarrinho();
  fecharEscolha();

  const cardapio = document.getElementById("cardapio") || document.getElementById("grade-cardapio")?.closest("section");
  if (cardapio) cardapio.scrollIntoView({ behavior: "smooth" });
}

/* ---------- Carrinho ---------- */
function abrirCarrinho() {
  const modal = document.getElementById("carrinho-modal");
  if (modal) modal.classList.add("aberto");
  renderizarCarrinho();
}

function fecharCarrinho() {
  const modal = document.getElementById("carrinho-modal");
  if (modal) modal.classList.remove("aberto");
}

function atualizarBadgeCarrinho() {
  const badge = document.getElementById("carrinho-badge");
  if (!badge) return;
  const quantidade = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  badge.textContent = quantidade;
  badge.hidden = quantidade === 0;
}

function renderizarCarrinho() {
  const lista = document.getElementById("carrinho-lista");
  const totalEl = document.getElementById("carrinho-valor-total");
  const subtotalEl = document.getElementById("carrinho-subtotal");
  const descontoEl = document.getElementById("carrinho-desconto");
  const taxaEl = document.getElementById("carrinho-taxa-entrega");
  const mensagemEntrega = document.getElementById("carrinho-entrega-mensagem");
  if (!lista) return;

  const resumo = calcularResumoCarrinho();
  if (subtotalEl) subtotalEl.textContent = formatarDinheiro(resumo.subtotal);
  if (descontoEl) descontoEl.textContent = resumo.desconto > 0 ? `− ${formatarDinheiro(resumo.desconto)}` : formatarDinheiro(0);
  if (totalEl) totalEl.textContent = formatarDinheiro(resumo.total);
  if (taxaEl) {
    taxaEl.textContent = resumo.recebimento === "retirada"
      ? "Sem taxa"
      : resumo.entregaGratis
        ? "Grátis"
        : formatarDinheiro(TAXA_ENTREGA);
  }
  if (mensagemEntrega) {
    if (resumo.recebimento === "retirada") {
      mensagemEntrega.textContent = "Retirada no local, sem taxa de entrega.";
    } else if (resumo.regiao === "bombinhas") {
      mensagemEntrega.textContent = "Entrega grátis para Bombinhas.";
    } else if (resumo.entregaGratis) {
      mensagemEntrega.textContent = "Entrega grátis aplicada ao seu pedido.";
    } else if (resumo.subtotal > 0) {
      mensagemEntrega.textContent = `Faltam ${formatarDinheiro(ENTREGA_GRATIS_A_PARTIR_DE - resumo.subtotal)} para ganhar entrega grátis.`;
    } else {
      mensagemEntrega.textContent = `Entrega por ${formatarDinheiro(TAXA_ENTREGA)} · grátis acima de ${formatarDinheiro(ENTREGA_GRATIS_A_PARTIR_DE)} nesta região.`;
    }
  }

  if (carrinho.length === 0) {
    lista.innerHTML = `<div class="carrinho-vazio">
      <span class="carrinho-vazio-icone" aria-hidden="true">🛍️</span>
      <p>Seu carrinho ainda está vazio</p>
      <small>Escolha seus favoritos no cardápio para começar.</small>
    </div>`;
    return;
  }

  lista.innerHTML = carrinho.map((item, i) => {
    let opts = "";
    if (item.opcoes && Object.keys(item.opcoes).length > 0) {
      opts = "<br><small>" + Object.entries(item.opcoes).map(([t, v]) => `${escaparHTML(t)}: ${escaparHTML(v)}`).join(" · ") + "</small>";
    }
    const qtd = item.quantidade > 1 ? ` ×${item.quantidade}` : "";
    return `<div class="carrinho-item">
      <img src="${escaparHTML(item.imagem)}" alt="">
      <div class="carrinho-item-info">
        <strong>${escaparHTML(item.nome)}</strong>${qtd}${opts}
        <div class="carrinho-item-preco">${escaparHTML(item.preco)}</div>
      </div>
      <button type="button" class="carrinho-remover" data-acao="remover-carrinho" data-index="${i}">Remover</button>
    </div>`;
  }).join("");

}

function removerItemCarrinho(idx) {
  carrinho.splice(idx, 1);
  atualizarBadgeCarrinho();
  renderizarCarrinho();
}

function aplicarCupom(codigo) {
  const mensagem = document.getElementById("cupom-mensagem");
  const normalizado = String(codigo || "").trim().toUpperCase();
  const cupom = CUPONS[normalizado];
  cupomAplicado = cupom ? normalizado : "";

  if (mensagem) {
    mensagem.textContent = !normalizado
      ? "Digite um cupom para aplicar."
      : cupom
        ? `Cupom ${normalizado} aplicado: ${cupom.valor}% de desconto.`
        : "Esse cupom não é válido.";
    mensagem.classList.toggle("cupom-erro", Boolean(normalizado) && !cupom);
    mensagem.classList.toggle("cupom-sucesso", Boolean(cupom));
  }

  renderizarCarrinho();
}

function adicionarPromocao(id) {
  const oferta = PROMOCOES.find((item) => String(item.id) === String(id));
  if (!oferta) return;

  const qtd = QTD_PROMO[id] || 0;

  if (qtd <= 0) {
    alert("Selecione uma quantidade maior que zero.");
    return;
  }

  const chave = `oferta-${oferta.id}`;
  const existente = carrinho.find((item) => item.chave === chave);
  if (existente) {
    existente.quantidade += qtd;
    existente.precoNum += oferta.preco * qtd;
    existente.preco = formatarDinheiro(existente.precoNum);
  } else {
    carrinho.push({
      id: `oferta-${oferta.id}`,
      nome: oferta.nome,
      categoria: "ofertas",
      preco: formatarDinheiro(oferta.preco * qtd),
      precoNum: oferta.preco * qtd,
      quantidade: qtd,
      imagem: oferta.imagem,
      opcoes: { "Combo inclui": oferta.inclui },
      chave
    });
  }

  atualizarBadgeCarrinho();

  const cardapio = document.getElementById("cardapio") || document.getElementById("grade-cardapio")?.closest("section");
  if (cardapio) cardapio.scrollIntoView({ behavior: "smooth" });
}

/* ---------- Renderização de produtos ---------- */
function criarProdutos() {
  const grade = document.getElementById("grade-cardapio");
  if (!grade) return;
  grade.innerHTML = "";

  PRODUTOS.forEach((p) => {
    const el = document.createElement("article");
    el.className = "produto";
    el.dataset.categoria = p.categoria;

    el.innerHTML = `
      <div class="produto-imagem">
        <img src="${escaparHTML(p.imagem)}" alt="${escaparHTML(p.nome)}" loading="lazy">
      </div>
      <div class="produto-info">
        <h3>${escaparHTML(p.nome)}</h3>
        <p class="produto-descricao">${escaparHTML(p.descricao)}</p>
        <div class="produto-preco">${escaparHTML(p.preco)}</div>
        <button class="btn btn-terracota" data-acao="abrir-escolha" data-produto-id="${p.id}">${getTextoBotao(p.categoria)}</button>
      </div>
    `;
    grade.appendChild(el);
  });
}

function criarDestaques() {
  const grade = document.getElementById("grade-destaques");
  if (!grade) return;
  grade.innerHTML = "";

  const hamburgueres = PRODUTOS.filter(p => p.categoria === "hamburgueres").slice(0, 2);
  const pizzas = PRODUTOS.filter(p => p.categoria === "pizzas").slice(0, 1);
  const destaques = hamburgueres.concat(pizzas);

  destaques.forEach((p) => {
    const el = document.createElement("article");
    el.className = "produto destaque";
    el.innerHTML = `
      <div class="produto-imagem">
        <img src="${escaparHTML(p.imagem)}" alt="${escaparHTML(p.nome)}" loading="lazy">
      </div>
      <div class="produto-info">
        <h3>${escaparHTML(p.nome)}</h3>
        <p class="produto-descricao">${escaparHTML(p.descricao)}</p>
        <div class="produto-preco">${escaparHTML(p.preco)}</div>
        <button class="btn btn-terracota" data-acao="abrir-escolha" data-produto-id="${p.id}">${getTextoBotao(p.categoria)}</button>
      </div>
    `;
    grade.appendChild(el);
  });
}

function criarDepoimentos() {
  const grade = document.getElementById("grade-depoimentos");
  if (!grade) return;
  grade.innerHTML = "";

  const DEPOIMENTOS = [
    { nome: "Fernanda Oliveira", texto: "Comprei a Pizza Quatro Queijos e veio com a massa super fresca e bem recheada. O forno a lenha faz toda a diferença, o sabor é incomparável. Voltarei com certeza!", nota: 5, data: "Há 2 semanas" },
    { nome: "Ricardo Mendes", texto: "O Double Bacon Melt é absurdo de bom! A carne suculenta, o bacon crocante e o molho da casa combinam perfeitamente. Melhor hambúrguer que já comi em Bombinhas.", nota: 5, data: "Há 1 mês" },
    { nome: "Juliana Costa", texto: "Fomos com a família no sábado e todos amaram. A pizza de Morango com Chocolate foi a sensação da mesa! Atendimento atencioso e ambiente aconchegante. Nota 10!", nota: 5, data: "Há 3 semanas" },
    { nome: "Marcos Silva", texto: "Peço toda semana a Pizza Pepperoni e nunca decepciona. A massa é leve e o queijo derrete na medida certa. Entrega rápida e sempre quentinha.", nota: 5, data: "Há 5 dias" },
    { nome: "Camila Rocha", texto: "Fomos em casal e pedimos o Pesto & Mozzarella Burger. Surpreendente! O molho pesto artesanal combina demais com o queijo. Lugar aconchegante e preço justo.", nota: 4, data: "Há 1 semana" },
    { nome: "Thiago Almeida", texto: "A pizza de Rúcula com Tomate Seco é sensacional. Massa fina e crocante, recheio generoso e o tomate seco combina perfeitamente com o parmesão. Recomendo demais!", nota: 5, data: "Há 2 meses" }
  ];

  DEPOIMENTOS.forEach((d) => {
    const el = document.createElement("article");
    el.className = "depoimento";
    const estrelas = "★".repeat(d.nota || 5) + "☆".repeat(5 - (d.nota || 5));
    el.innerHTML = `
      <div>
        <div class="depoimento-nome">${escaparHTML(d.nome)}</div>
        <div class="depoimento-estrelas">${estrelas}</div>
        <p class="depoimento-texto">“${escaparHTML(d.texto)}”</p>
        <div class="depoimento-data">${escaparHTML(d.data || "")}</div>
      </div>
    `;
    grade.appendChild(el);
  });
}

function configurarCarrosselDepoimentos() {
  const trilho = document.getElementById("grade-depoimentos");
  const voltar = document.querySelector("[data-depoimentos-voltar]");
  const avancar = document.querySelector("[data-depoimentos-avancar]");
  const posicao = document.getElementById("depoimentos-posicao");
  if (!trilho || !voltar || !avancar) return;

  const atualizarControles = () => {
    const cartoes = [...trilho.children];
    if (!cartoes.length) return;
    const estilos = getComputedStyle(trilho);
    const intervalo = parseFloat(estilos.columnGap || estilos.gap) || 0;
    const passo = cartoes[0].getBoundingClientRect().width + intervalo;
    const inicio = Math.max(0, Math.round(trilho.scrollLeft / passo));
    const visiveis = Math.max(1, Math.floor((trilho.clientWidth + intervalo) / passo));
    const fim = Math.min(cartoes.length, inicio + visiveis);

    if (posicao) posicao.textContent = `${inicio + 1}–${fim} de ${cartoes.length}`;
    voltar.disabled = trilho.scrollLeft <= 2;
    avancar.disabled = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 2;
  };

  const mover = (direcao) => {
    const primeiroCartao = trilho.firstElementChild;
    if (!primeiroCartao) return;
    const intervalo = parseFloat(getComputedStyle(trilho).columnGap || getComputedStyle(trilho).gap) || 0;
    trilho.scrollBy({ left: direcao * (primeiroCartao.getBoundingClientRect().width + intervalo), behavior: "smooth" });
  };

  voltar.addEventListener("click", () => mover(-1));
  avancar.addEventListener("click", () => mover(1));
  trilho.addEventListener("scroll", () => requestAnimationFrame(atualizarControles), { passive: true });
  window.addEventListener("resize", atualizarControles);
  atualizarControles();
}

/* ---------- Filtro de categorias ---------- */
function filtrarCategoria(categoria) {
  const produtos = document.querySelectorAll(".produto");
  produtos.forEach((p) => {
    p.classList.toggle("oculto", categoria !== "todos" && p.dataset.categoria !== categoria);
  });
  const maisPedidos = document.getElementById("mais-pedidos");
  if (maisPedidos) maisPedidos.classList.toggle("oculto", categoria !== "todos");
}

/* ---------- Inicialização ---------- */
document.addEventListener("DOMContentLoaded", () => {
  criarProdutos();
  criarOfertas();
  criarDestaques();
  criarDepoimentos();
  configurarCarrosselDepoimentos();

  document.querySelectorAll(".filtro").forEach((botao) => {
    botao.addEventListener("click", () => {
      document.querySelectorAll(".filtro").forEach((b) => b.classList.remove("ativo"));
      botao.classList.add("ativo");
      filtrarCategoria(botao.dataset.categoria);
    });
  });

  document.addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-acao]");
    if (!botao) return;
    const linha = Number(botao.dataset.linha);
    switch (botao.dataset.acao) {
      case "abrir-carrinho": abrirCarrinho(); break;
      case "fechar-carrinho": fecharCarrinho(); break;
      case "abrir-escolha": abrirEscolha(botao.dataset.produtoId); break;
      case "alterar-qtd-linha": alterarQtdLinha(linha, Number(botao.dataset.delta)); break;
      case "confirmar-escolha": confirmarEscolhaMultipla(botao.dataset.produtoId); break;
      case "fechar-escolha": fecharEscolha(); break;
      case "remover-carrinho": removerItemCarrinho(Number(botao.dataset.index)); break;
      case "adicionar-promocao": adicionarPromocao(botao.dataset.promoId); break;
    }
  });

  ["carrinho-modal", "escolha-modal"].forEach((id) => {
    const modal = document.getElementById(id);
    modal?.addEventListener("click", (evento) => {
      if (evento.target !== modal) return;
      id === "carrinho-modal" ? fecharCarrinho() : fecharEscolha();
    });
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;
    fecharCarrinho();
    fecharEscolha();
  });
});
