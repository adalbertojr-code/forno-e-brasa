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

const cabecalho = document.getElementById("header");
const atualizarCabecalho = () => cabecalho?.classList.toggle("rolado", window.scrollY > 12);
window.addEventListener("scroll", atualizarCabecalho, { passive: true });
atualizarCabecalho();

const secoes = document.querySelectorAll("section:not(#hero)");
if ("IntersectionObserver" in window) {
  const revelarSecoes = (entradas, observer) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visivel");
      observer.unobserve(entrada.target);
    });
  };
  // O gatilho baixo permite revelar seções altas, como o cardápio no celular.
  const observador = new IntersectionObserver(revelarSecoes, { threshold: 0.01 });

  secoes.forEach((secao) => {
    secao.classList.add("revelar");
    if (secao.id !== "comecamos") observador.observe(secao);
  });

  // A história só entra quando o fim do hero já passou pela barra fixa.
  const historia = document.getElementById("comecamos");
  const revelarHistoriaAposHero = () => {
    if (!historia || historia.classList.contains("visivel") || window.scrollY < 40) return;

    const topoHistoria = historia.getBoundingClientRect().top;
    // Começa a animação quando a seção está entrando na parte inferior da tela.
    if (topoHistoria > window.innerHeight - 120) return;

    historia.classList.add("visivel");
    window.removeEventListener("scroll", revelarHistoriaAposHero);
    window.removeEventListener("resize", revelarHistoriaAposHero);
  };

  window.addEventListener("scroll", revelarHistoriaAposHero, { passive: true });
  window.addEventListener("resize", revelarHistoriaAposHero);
  revelarHistoriaAposHero();
} else {
  secoes.forEach((secao) => secao.classList.add("visivel"));
}

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("carrinho-form");
  if (!formulario) return;

  const campoEndereco = document.getElementById("endereco");
  const grupoEndereco = document.getElementById("endereco-grupo");
  const atualizarRecebimento = () => {
    const retirada = document.querySelector('input[name="recebimento"]:checked')?.value === "retirada";
    if (grupoEndereco) grupoEndereco.hidden = retirada;
    if (campoEndereco) campoEndereco.required = !retirada;
    renderizarCarrinho();
  };
  document.querySelectorAll('input[name="recebimento"]').forEach((opcao) => {
    opcao.addEventListener("change", atualizarRecebimento);
  });
  document.getElementById("regiao-entrega")?.addEventListener("change", renderizarCarrinho);
  document.getElementById("aplicar-cupom")?.addEventListener("click", () => {
    aplicarCupom(document.getElementById("cupom-desconto")?.value);
  });
  document.getElementById("cupom-desconto")?.addEventListener("keydown", (evento) => {
    if (evento.key !== "Enter") return;
    evento.preventDefault();
    aplicarCupom(evento.currentTarget.value);
  });
  atualizarRecebimento();

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!carrinho.length) {
      alert("Seu carrinho está vazio. Escolha ao menos um item antes de enviar.");
      return;
    }

    const nome = document.getElementById("nome").value.trim();
    const endereco = campoEndereco.value.trim();
    const recebimento = document.querySelector('input[name="recebimento"]:checked')?.value || "entrega";
    const pagamento = document.getElementById("pagamento").value;
    const observacao = document.getElementById("observacao").value.trim();
    if (!nome || (recebimento === "entrega" && !endereco) || !pagamento) {
      alert(recebimento === "entrega" ? "Preencha nome, endereço e forma de pagamento." : "Preencha nome e forma de pagamento.");
      return;
    }

    const pagamentos = {
      pix: "Pix",
      dinheiro: "Dinheiro",
      "cartao-credito": "Cartão de crédito",
      "cartao-debito": "Cartão de débito"
    };
    const linhas = ["Olá! Gostaria de fazer um pedido no Forno & Brasa:", ""];

    carrinho.forEach((item, indice) => {
      const opcoes = item.opcoes && Object.keys(item.opcoes).length
        ? ` (${Object.entries(item.opcoes).map(([tipo, valor]) => `${tipo}: ${valor}`).join(", ")})`
        : "";
      const quantidade = item.quantidade > 1 ? ` × ${item.quantidade}` : "";
      linhas.push(`${indice + 1}. ${item.nome}${quantidade}${opcoes} — ${item.preco}`);
    });

    const resumo = calcularResumoCarrinho();
    linhas.push("", `Subtotal: ${formatarDinheiro(resumo.subtotal)}`);
    if (resumo.desconto > 0) {
      linhas.push(`Cupom aplicado: BRASA10`, `Desconto: -${formatarDinheiro(resumo.desconto)}`);
    }
    if (recebimento === "entrega") {
      linhas.push(`Recebimento: Delivery (${resumo.regiao === "bombinhas" ? "Bombinhas" : "outra região atendida"})`);
      linhas.push(`Taxa de entrega: ${resumo.taxaEntrega ? formatarDinheiro(resumo.taxaEntrega) : "Grátis"}`);
    } else {
      linhas.push("Recebimento: Retirada no local");
    }
    linhas.push(`Total: ${formatarDinheiro(resumo.total)}`, "", `Nome: ${nome}`);
    if (recebimento === "entrega") linhas.push(`Endereço: ${endereco}`);
    if (observacao) linhas.push(`Observações: ${observacao}`);
    linhas.push(`Pagamento: ${pagamentos[pagamento] || "A combinar"}`);

    const url = `https://wa.me/5535988642499?text=${encodeURIComponent(linhas.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
