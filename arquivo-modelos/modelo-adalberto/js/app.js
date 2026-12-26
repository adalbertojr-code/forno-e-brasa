const toggleMenu = document.getElementById("nav-toggle");
const menu = document.getElementById("nav");

if (toggleMenu && menu) {
  toggleMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberta");
    toggleMenu.setAttribute("aria-expanded", String(aberto));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("aberta");
      toggleMenu.setAttribute("aria-expanded", "false");
    });
  });
}

const secoes = document.querySelectorAll("section:not(#hero)");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas, observer) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visivel");
      observer.unobserve(entrada.target);
    });
  // Seções altas (como o cardápio no celular) podem nunca atingir 12% da área visível.
  }, { threshold: 0.01 });

  secoes.forEach((secao) => {
    secao.classList.add("revelar");
    observador.observe(secao);
  });
} else {
  secoes.forEach((secao) => secao.classList.add("visivel"));
}

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("carrinho-form");
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!carrinho.length) {
      alert("Seu carrinho está vazio. Escolha ao menos um item antes de enviar.");
      return;
    }

    const nome = document.getElementById("nome").value.trim();
    const endereco = document.getElementById("endereco").value.trim();
    const pagamento = document.getElementById("pagamento").value;
    const observacao = document.getElementById("observacao").value.trim();
    if (!nome || !endereco || !pagamento) {
      alert("Preencha nome, endereço e forma de pagamento.");
      return;
    }

    const pagamentos = {
      pix: "Pix",
      dinheiro: "Dinheiro",
      "cartao-credito": "Cartão de crédito",
      "cartao-debito": "Cartão de débito"
    };
    const linhas = ["Olá! Gostaria de fazer um pedido no Forno & Brasa:", ""];
    let total = 0;

    carrinho.forEach((item, indice) => {
      const opcoes = item.opcoes && Object.keys(item.opcoes).length
        ? ` (${Object.entries(item.opcoes).map(([tipo, valor]) => `${tipo}: ${valor}`).join(", ")})`
        : "";
      const quantidade = item.quantidade > 1 ? ` × ${item.quantidade}` : "";
      linhas.push(`${indice + 1}. ${item.nome}${quantidade}${opcoes} — ${item.preco}`);
      total += Number(item.precoNum) || 0;
    });

    linhas.push("", `Total: R$ ${total.toFixed(2).replace(".", ",")}`, "");
    linhas.push(`Nome: ${nome}`, `Endereço: ${endereco}`);
    if (observacao) linhas.push(`Observações: ${observacao}`);
    linhas.push(`Pagamento: ${pagamentos[pagamento] || "A combinar"}`);

    const url = `https://wa.me/5535988642499?text=${encodeURIComponent(linhas.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
