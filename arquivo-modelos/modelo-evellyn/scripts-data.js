/* CONFIGURAÇÕES */

const CONFIG = {
    whatsapp: "5511999999999",

    deliveryFee: 7.9,

    freeDeliveryFrom: 120,

    coupons: {
        BRASA10: {
            type: "percent",
            value: 10
        },

        PRIMEIRA15: {
            type: "percent",
            value: 15
        },

        FRETEGRATIS: {
            type: "delivery"
        }
    }
};


/* CATEGORIAS */

const CATEGORIES = [
    { id: "all", label: "Todos" },
    { id: "trad", label: "Pizzas tradicionais" },
    { id: "esp", label: "Pizzas especiais" },
    { id: "burger", label: "Hambúrgueres" },
    { id: "combo", label: "Combos" },
    { id: "porcao", label: "Porções" },
    { id: "bebida", label: "Bebidas" },
    { id: "doce", label: "Sobremesas" }
];


/* IMAGENS */

const IMG = {
    trad: "img/pizza-trad.jpg",
    esp: "img/pizza-esp.jpg",
    burger: "img/burger.jpg",
    combo: "img/combo.jpg",
    porcao: "img/porcao.jpg",
    bebida: "img/bebida.jpg",
    doce: "img/sobremesa.jpg"
};


/* PRODUTOS */

const PRODUCTS = [

    {
        id: 1,
        cat: "trad",
        name: "Margherita",
        desc: "Molho de tomate italiano, mozzarella de búfala e manjericão fresco.",
        price: 54.9
    },

    {
        id: 2,
        cat: "trad",
        name: "Calabresa",
        desc: "Calabresa artesanal, cebola roxa, azeitonas e orégano.",
        price: 52.9
    },

    {
        id: 3,
        cat: "trad",
        name: "Quatro Queijos",
        desc: "Mozzarella, gorgonzola, parmesão e provolone defumado.",
        price: 59.9
    },

    {
        id: 4,
        cat: "trad",
        name: "Portuguesa",
        desc: "Presunto, ovos, cebola, ervilha, azeitona e mozzarella.",
        price: 56.9
    },

    {
        id: 5,
        cat: "esp",
        name: "Burrata & Parma",
        desc: "Burrata cremosa, presunto de Parma, rúcula e mel trufado.",
        price: 79.9,
        tag: "Chef"
    },

    {
        id: 6,
        cat: "esp",
        name: "Pepperoni Fire",
        desc: "Pepperoni crocante, mozzarella, pimenta calabresa e hot honey.",
        price: 72.9,
        tag: "Picante"
    },

    {
        id: 7,
        cat: "esp",
        name: "Costela na Brasa",
        desc: "Costela desfiada 12h, catupiry e cebola caramelizada.",
        price: 76.9
    },

    {
        id: 8,
        cat: "burger",
        name: "Brasa Smash",
        desc: "Dois smash 90g, cheddar duplo, cebola na chapa e pão brioche.",
        price: 34.9,
        tag: "Mais pedido"
    },

    {
        id: 9,
        cat: "burger",
        name: "Bacon Lover",
        desc: "Blend 180g, bacon crocante, cheddar e maionese defumada.",
        price: 39.9
    },

    {
        id: 10,
        cat: "burger",
        name: "Trufado",
        desc: "Blend 180g, queijo brie, cogumelos e maionese trufada.",
        price: 44.9
    },

    {
        id: 11,
        cat: "combo",
        name: "Combo Brasa",
        desc: "Brasa Smash + fritas média + refrigerante lata.",
        price: 46.9
    },

    {
        id: 12,
        cat: "combo",
        name: "Combo Família",
        desc: "2 pizzas grandes tradicionais + refrigerante 2L.",
        price: 119.9,
        tag: "Economia"
    },

    {
        id: 13,
        cat: "porcao",
        name: "Fritas Rústicas",
        desc: "Batatas com casca, alecrim e parmesão. Serve 2.",
        price: 24.9
    },

    {
        id: 14,
        cat: "porcao",
        name: "Onion Rings",
        desc: "Anéis de cebola empanados com molho barbecue.",
        price: 27.9
    },

    {
        id: 15,
        cat: "porcao",
        name: "Frango Crocante",
        desc: "Tiras de frango empanadas com molho da casa.",
        price: 32.9
    },

    {
        id: 16,
        cat: "bebida",
        name: "Refrigerante Lata",
        desc: "Coca-Cola, Guaraná ou Fanta – 350ml.",
        price: 6.9
    },

    {
        id: 17,
        cat: "bebida",
        name: "Suco Natural",
        desc: "Laranja, limão ou maracujá – 500ml.",
        price: 11.9
    },

    {
        id: 18,
        cat: "bebida",
        name: "Soda Italiana",
        desc: "Laranja sanguínea ou frutas vermelhas – 400ml.",
        price: 13.9
    },

    {
        id: 19,
        cat: "doce",
        name: "Pizza de Nutella",
        desc: "Nutella, morangos frescos e açúcar de confeiteiro.",
        price: 49.9
    },

    {
        id: 20,
        cat: "doce",
        name: "Petit Gâteau",
        desc: "Bolinho de chocolate com sorvete de creme.",
        price: 22.9
    }

].map(p => ({
    ...p,
    img: IMG[p.cat]
}));


/* PROMOÇÕES */

const PROMOS = [

    {
        id: 101,
        name: "Terça da Pizza",
        desc: "Qualquer pizza especial com 25% off.",
        img: IMG.esp,
        price: 59.9,
        old: 79.9,
        off: "-25%"
    },

    {
        id: 102,
        name: "Dupla Smash",
        desc: "2 Brasa Smash + 2 fritas + 2 refris.",
        img: IMG.combo,
        price: 79.9,
        old: 99.6,
        off: "-20%"
    },

    {
        id: 103,
        name: "Doce Final",
        desc: "Pizza de Nutella + 2 sodas italianas.",
        img: IMG.doce,
        price: 64.9,
        old: 77.7,
        off: "-16%"
    }

];


/* DEPOIMENTOS */

const TESTIMONIALS = [

    {
        name: "Mariana Costa",
        text: "A Burrata & Parma é simplesmente a melhor pizza que já comi em São Paulo. Chegou quentinha!",
        stars: 5
    },

    {
        name: "Rafael Mendes",
        text: "O Brasa Smash virou ritual de sexta aqui em casa. Ponto da carne perfeito.",
        stars: 5
    },

    {
        name: "Juliana Alves",
        text: "Pedido pelo WhatsApp super rápido, entrega antes do previsto. Recomendo demais.",
        stars: 5
    },

    {
        name: "Carlos Eduardo",
        text: "Massa leve, borda crocante e muito recheio. Preço justo pela qualidade.",
        stars: 4
    }

];