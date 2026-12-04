#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Gera imagens placeholder SVG para o site Forno & Brasa."""

import os

PASTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "img")

PLACEHOLDERS = {
    "hero.jpg": ("Forno & Brasa — forno a lenha", 1200, 700),
    "historia.jpg": ("Equipe do forno a lenha", 800, 600),
    "pizza-1.jpg": ("Pizza Forno Especial", 600, 400),
    "pizza-2.jpg": ("Pizza Margherita", 600, 400),
    "pizza-3.jpg": ("Pizza Quatro Queijos", 600, 400),
    "burger-1.jpg": ("Hambúrguer Brasa", 600, 400),
    "burger-2.jpg": ("Hambúrguer Bacon Cheddar", 600, 400),
    "burger-3.jpg": ("Hambúrguer Forno & Brasa", 600, 400),
    "acompanhamento-1.jpg": ("Batata Rústica", 600, 400),
    "acompanhamento-2.jpg": ("Cebola Onion Rings", 600, 400),
    "bebida-1.jpg": ("Refrigerante Lata", 600, 400),
    "bebida-2.jpg": ("Suco Natural", 600, 400),
    "depoimento-1.jpg": ("Marina Lopes", 400, 400),
    "depoimento-2.jpg": ("Ricardo Alves", 400, 400),
    "depoimento-3.jpg": ("Fernanda Melo", 400, 400),
    "mapa.jpg": ("Localização — Forno & Brasa", 800, 600),
}

COR_FUNDO = "#30251F"
COR_TEXTO = "#F3E9DC"
COR_DESTAQUE = "#A64B32"


def svg_placeholder(texto, largura, altura):
    linhas = texto.split(" · ") if " · " in texto else [texto]
    y_inicial = altura / 2 - len(linhas) * 14
    texto_svg = ""
    for i, linha in enumerate(linhas):
        texto_svg += (
            f'<text x="{largura/2}" y="{y_inicial + i * 28}" '
            f'font-family="Inter, sans-serif, serif" font-size="16" '
            f'fill="{COR_TEXTO}" text-anchor="middle" font-weight="600">{linha}</text>'
        )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{largura}" height="{altura}" viewBox="0 0 {largura} {altura}">
  <rect width="100%" height="100%" fill="{COR_FUNDO}" />
  <circle cx="{largura/2}" cy="{altura/2 - 40}" r="60" fill="none" stroke="{COR_DESTAQUE}" stroke-width="3" />
  <path d="M {largura/2 - 25} {altura/2 + 10} Q {largura/2} {altura/2 + 40} {largura/2 + 25} {altura/2 + 10}"
        fill="none" stroke="{COR_DESTAQUE}" stroke-width="3" />
  {texto_svg}
</svg>'''


def main():
    os.makedirs(PASTA, exist_ok=True)
    for nome, (texto, largura, altura) in PLACEHOLDERS.items():
        caminho = os.path.join(PASTA, nome)
        # Salva como .svg mas com extensão .jpg para funcionar no <img src="...jpg">
        # O navegador renderá o SVG pelo content-type se servido; localmente abre como imagem.
        with open(caminho, "w", encoding="utf-8") as f:
            f.write(svg_placeholder(texto, largura, altura))
        print(f"Criado: {caminho}")


if __name__ == "__main__":
    main()
