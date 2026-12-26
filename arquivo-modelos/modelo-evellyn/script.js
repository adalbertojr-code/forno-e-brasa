(() => {
    "use strict";

    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];

    const brl = n => n.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(pointer: fine)").matches;


    /* PRELOADER */

    window.addEventListener("load", () => {
        setTimeout(() => $("#preloader").classList.add("done"), 500);
    });

    setTimeout(() => {
        $("#preloader").classList.add("done");
    }, 3000);

    $("#year").textContent = new Date().getFullYear();

    $("#waLink").href = `https://wa.me/${CONFIG.whatsapp}`;


    /* CABEÇALHO E MENU */

    const header = $("#header");
    const nav = $("#nav");
    const toggle = $("#menuToggle");

    addEventListener("scroll", () => {
        header.classList.toggle("scrolled", scrollY > 40);
    }, { passive: true });

    toggle.addEventListener("click", () => {

        const open = nav.classList.toggle("open");

        toggle.classList.toggle("active", open);

        toggle.setAttribute("aria-expanded", open);

    });

    $$("a", nav).forEach(a => {

        a.addEventListener("click", () => {

            nav.classList.remove("open");

            toggle.classList.remove("active");

            toggle.setAttribute("aria-expanded", false);

        });

    });


    /* NOTIFICAÇÕES */

    let tt;

    const toast = msg => {

        const t = $("#toast");

        t.textContent = msg;

        t.classList.add("show");

        clearTimeout(tt);

        tt = setTimeout(() => {
            t.classList.remove("show");
        }, 2200);

    };


    /* CARDÁPIO */

    let activeCat = "all";
    let query = "";

    const filters = $("#filters");

    filters.innerHTML = CATEGORIES.map(c => `
        <button
            role="tab"
            class="chip${c.id === "all" ? " active" : ""}"
            data-cat="${c.id}"
            aria-selected="${c.id === "all"}"
        >
            ${c.label}
        </button>
    `).join("");


    filters.addEventListener("click", e => {

        const b = e.target.closest(".chip");

        if (!b) return;

        activeCat = b.dataset.cat;

        $$(".chip", filters).forEach(c => {

            c.classList.toggle("active", c === b);

            c.setAttribute("aria-selected", c === b);

        });

        renderProducts();

    });


    $("#search").addEventListener("input", e => {

        query = e.target.value.trim().toLowerCase();

        renderProducts();

    });


    const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");


    /* CRIAR CARDS DOS PRODUTOS */

    function card(p) {

        return `
            <article class="product tilt">

                <div class="p-img">

                    <img
                        src="${p.img}"
                        alt="${p.name}"
                        loading="lazy"
                        width="400"
                        height="400"
                    >

                    ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}

                </div>

                <div class="p-body">

                    <h3>${p.name}</h3>

                    <p>${p.desc}</p>

                    <div class="p-foot">

                        <span class="price">
                            ${brl(p.price)}
                        </span>

                        <button
                            class="add magnetic"
                            data-add="${p.id}"
                            aria-label="Adicionar ${p.name} ao carrinho"
                        >
                            + Adicionar
                        </button>

                    </div>

                </div>

            </article>
        `;

    }


    /* RENDERIZAR PRODUTOS */

    function renderProducts() {

        const q = norm(query);

        const list = PRODUCTS.filter(p =>

            (activeCat === "all" || p.cat === activeCat) &&

            (!q || norm(p.name + " " + p.desc).includes(q))

        );

        $("#products").innerHTML = list.map(card).join("");

        $("#empty").hidden = list.length > 0;

        bindFx($("#products"));

    }


    /* PROMOÇÕES */

    $("#promoGrid").innerHTML = PROMOS.map(p => `

        <article class="promo tilt reveal">

            <div class="p-img">

                <img src="${p.img}" alt="${p.name}" loading="lazy">

                <span class="off">${p.off}</span>

            </div>

            <div class="p-body">

                <h3>${p.name}</h3>

                <p>${p.desc}</p>

                <div class="p-foot">

                    <span>
                        <s>${brl(p.old)}</s>
                        <span class="price">${brl(p.price)}</span>
                    </span>

                    <button
                        class="add magnetic"
                        data-add="${p.id}"
                    >
                        + Adicionar
                    </button>

                </div>

            </div>

        </article>

    `).join("");


    /* CARRINHO */

    const ALL = [...PRODUCTS, ...PROMOS];

    let cart = JSON.parse(localStorage.getItem("fb_cart") || "[]");

    let coupon = localStorage.getItem("fb_coupon") || "";


    const save = () => {

        localStorage.setItem("fb_cart", JSON.stringify(cart));

        localStorage.setItem("fb_coupon", coupon);

    };


    /* ADICIONAR PRODUTO */

    function add(id) {

        const it = cart.find(i => i.id === id);

        if (it) {
            it.qty++;
        } else {
            cart.push({
                id,
                qty: 1
            });
        }

        save();

        renderCart();

        const c = $("#cartCount");

        c.classList.remove("bump");

        void c.offsetWidth;

        c.classList.add("bump");

        toast(`${ALL.find(p => p.id === id).name} adicionado ao carrinho`);

    }


    /* ALTERAR QUANTIDADE */

    function setQty(id, d) {

        const it = cart.find(i => i.id === id);

        if (!it) return;

        it.qty += d;

        if (it.qty <= 0) {

            cart = cart.filter(i => i.id !== id);

        }

        save();

        renderCart();

    }


    /* CALCULAR VALORES */

    function totals() {

        const subtotal = cart.reduce((s, i) => {

            return s + ALL.find(p => p.id === i.id).price * i.qty;

        }, 0);

        const c = CONFIG.coupons[coupon];

        const discount = c && c.type === "percent"
            ? subtotal * c.value / 100
            : 0;

        let delivery = subtotal === 0 ||
            subtotal >= CONFIG.freeDeliveryFrom ||
            (c && c.type === "delivery")
                ? 0
                : CONFIG.deliveryFee;

        return {
            subtotal,
            discount,
            delivery,
            total: subtotal - discount + delivery
        };

    }


    /* ATUALIZAR CARRINHO */

    function renderCart() {

        const ul = $("#cartItems");

        ul.innerHTML = cart.map(i => {

            const p = ALL.find(x => x.id === i.id);

            return `

                <li class="ci">

                    <img src="${p.img}" alt="" width="56" height="56">

                    <div class="ci-info">

                        <b>${p.name}</b>

                        <span>${brl(p.price * i.qty)}</span>

                    </div>

                    <div class="qty">

                        <button data-dec="${p.id}">−</button>

                        <span>${i.qty}</span>

                        <button data-inc="${p.id}">+</button>

                    </div>

                    <button class="rm" data-rm="${p.id}">
                        🗑
                    </button>

                </li>

            `;

        }).join("");


        const t = totals();

        $("#cartCount").textContent = cart.reduce(
            (s, i) => s + i.qty,
            0
        );

        $("#cartEmpty").hidden = cart.length > 0;

        $("#subtotal").textContent = brl(t.subtotal);

        $("#discount").textContent = "– " + brl(t.discount);

        $("#delivery").textContent = t.delivery
            ? brl(t.delivery)
            : "Grátis";

        $("#total").textContent = brl(t.total);

        $("#checkoutBtn").disabled = cart.length === 0;

        $("#couponMsg").textContent = coupon
            ? `Cupom ${coupon} aplicado ✓`
            : "";

    }


    /* CLIQUES DO CARRINHO */

    document.addEventListener("click", e => {

        const a = e.target.closest("[data-add]");

        if (a) return add(+a.dataset.add);


        const inc = e.target.closest("[data-inc]");

        if (inc) return setQty(+inc.dataset.inc, 1);


        const dec = e.target.closest("[data-dec]");

        if (dec) return setQty(+dec.dataset.dec, -1);


        const rm = e.target.closest("[data-rm]");

        if (rm) {

            cart = cart.filter(i => i.id !== +rm.dataset.rm);

            save();

            renderCart();

            return;

        }


        if (e.target.closest("[data-open-cart]")) {
            openCart();
        }

    });


    /* CUPONS */

    $("#couponForm").addEventListener("submit", e => {

        e.preventDefault();

        const code = $("#couponInput").value.trim().toUpperCase();

        if (CONFIG.coupons[code]) {

            coupon = code;

            save();

            renderCart();

            toast("Cupom aplicado!");

        } else {

            $("#couponMsg").textContent = "Cupom inválido.";

        }

    });


    /* FINALIZAR PEDIDO PELO WHATSAPP */

    $("#checkoutForm").addEventListener("submit", e => {

        e.preventDefault();

        if (!cart.length) return;

        const t = totals();

        const lines = cart.map(i => {

            const p = ALL.find(x => x.id === i.id);

            return `• ${i.qty}x ${p.name} – ${brl(p.price * i.qty)}`;

        });

        const msg = [

            "*Novo pedido – Forno & Brasa*",

            "",

            ...lines,

            "",

            `Subtotal: ${brl(t.subtotal)}`,

            coupon ? `Cupom ${coupon}: – ${brl(t.discount)}` : null,

            `Entrega: ${t.delivery ? brl(t.delivery) : "Grátis"}`,

            `*Total: ${brl(t.total)}*`,

            "",

            `Nome: ${$("#cName").value}`,

            `Endereço: ${$("#cAddress").value}`,

            `Pagamento: ${$("#cPay").value}`

        ].filter(l => l !== null).join("\n");


        window.open(
            `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`,
            "_blank",
            "noopener"
        );

    });


    /* ABRIR E FECHAR CARRINHO */

    const cartEl = $("#cart");

    const backdrop = $("#backdrop");


    function openCart() {

        cartEl.classList.add("open");

        cartEl.setAttribute("aria-hidden", "false");

        backdrop.hidden = false;

        $("#closeCart").focus();

    }


    function closeCart() {

        cartEl.classList.remove("open");

        cartEl.setAttribute("aria-hidden", "true");

        backdrop.hidden = true;

    }


    $("#openCart").addEventListener("click", openCart);

    $("#closeCart").addEventListener("click", closeCart);

    backdrop.addEventListener("click", closeCart);

    addEventListener("keydown", e => {

        if (e.key === "Escape") closeCart();

    });


    /* CARROSSEL DE DEPOIMENTOS */

    const track = $("#track");

    const dots = $("#dots");


    track.innerHTML = TESTIMONIALS.map((t, i) => `

        <figure class="slide glass">

            <div class="stars">

                ${"★".repeat(t.stars)}${"☆".repeat(5 - t.stars)}

            </div>

            <blockquote>
                “${t.text}”
            </blockquote>

            <figcaption>${t.name}</figcaption>

        </figure>

    `).join("");


    dots.innerHTML = TESTIMONIALS.map((_, i) => `

        <button
            class="dot"
            data-i="${i}"
            aria-label="Ir ao depoimento ${i + 1}"
        ></button>

    `).join("");


    let idx = 0;

    let timer;


    const go = i => {

        idx = (i + TESTIMONIALS.length) % TESTIMONIALS.length;

        track.style.transform = `translateX(-${idx * 100}%)`;

        $$(".dot", dots).forEach((d, j) => {

            d.classList.toggle("active", j === idx);

        });

    };


    const auto = () => {

        clearInterval(timer);

        if (!reduceMotion) {

            timer = setInterval(() => go(idx + 1), 6000);

        }

    };


    $("#prev").addEventListener("click", () => {

        go(idx - 1);

        auto();

    });


    $("#next").addEventListener("click", () => {

        go(idx + 1);

        auto();

    });


    dots.addEventListener("click", e => {

        const d = e.target.closest(".dot");

        if (d) {

            go(+d.dataset.i);

            auto();

        }

    });


    go(0);

    auto();


    /* EFEITOS ESPECIAIS */

    function bindFx(root = document) {

        if (!finePointer || reduceMotion) return;


        /* EFEITO 3D */

        $$(".tilt", root).forEach(el => {

            el.addEventListener("mousemove", e => {

                const r = el.getBoundingClientRect();

                const x = (e.clientX - r.left) / r.width - .5;

                const y = (e.clientY - r.top) / r.height - .5;

                el.style.transform = `
                    perspective(900px)
                    rotateY(${x * 10}deg)
                    rotateX(${-y * 10}deg)
                    translateY(-6px)
                `;

            });


            el.addEventListener("mouseleave", () => {

                el.style.transform = "";

            });

        });


        /* BOTÕES MAGNÉTICOS */

        $$(".magnetic", root).forEach(el => {

            el.addEventListener("mousemove", e => {

                const r = el.getBoundingClientRect();

                el.style.transform = `
                    translate(
                        ${(e.clientX - r.left - r.width / 2) * .25}px,
                        ${(e.clientY - r.top - r.height / 2) * .35}px
                    )
                `;

            });


            el.addEventListener("mouseleave", () => {

                el.style.transform = "";

            });

        });

    }


    /* ANIMAÇÃO AO ROLAR A PÁGINA */

    const io = new IntersectionObserver(es => {

        es.forEach(e => {

            if (e.isIntersecting) {

                e.target.classList.add("in");

                io.unobserve(e.target);

            }

        });

    }, {
        threshold: .15
    });


    $$(".reveal").forEach(el => io.observe(el));


    /* PARALLAX */

    const par = $$("[data-parallax]");

    if (!reduceMotion) {

        addEventListener("scroll", () => {

            requestAnimationFrame(() => {

                par.forEach(el => {

                    const r = el.parentElement.getBoundingClientRect();

                    el.style.transform = `
                        translate3d(
                            0,
                            ${-r.top * el.dataset.parallax}px,
                            0
                        )
                    `;

                });

            });

        }, {
            passive: true
        });

    }


    /* CURSOR PERSONALIZADO */

    if (finePointer && !reduceMotion) {

        document.body.classList.add("has-cursor");

        const c = $(".cursor");

        const d = $(".cursor-dot");

        let mx = 0, my = 0, cx = 0, cy = 0;


        addEventListener("mousemove", e => {

            mx = e.clientX;

            my = e.clientY;

            d.style.transform = `translate(${mx}px, ${my}px)`;

        });


        (function loop() {

            cx += (mx - cx) * .18;

            cy += (my - cy) * .18;

            c.style.transform = `translate(${cx}px, ${cy}px)`;

            requestAnimationFrame(loop);

        })();


        document.addEventListener("mouseover", e => {

            c.classList.toggle(
                "grow",
                !!e.target.closest("a, button, input, select")
            );

        });

    }


    /* INICIALIZAÇÃO */

    renderProducts();

    renderCart();

    bindFx();

})();