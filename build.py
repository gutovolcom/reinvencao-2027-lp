"""Monta dist/index.html a partir de src/.

python build.py --sync-tokens   gera src/tokens.css e baixa as fontes (precisa de rede)
python build.py                 monta dist/index.html
"""
import base64
import re
import sys
import random
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REF, SRC, DIST = ROOT / "ref", ROOT / "src", ROOT / "dist"
PORTAL = "https://granberry-dev.grancursosonline.com.br/assets/"

FONTS = {  # (família, peso): arquivo no portal
    ("Margem", 400): "Margem-Regular-bOObEru_.woff2",
    ("Margem", 500): "Margem-Medium-DVLiqWqu.woff2",
    ("Margem", 700): "Margem-Bold-DBbPu4Ac.woff2",
    ("Margem", 900): "Margem-Black-B3fD6SDi.woff2",
    ("Montserrat", 400): "Montserrat-Regular-BdMzRefO.ttf",
    ("Montserrat", 600): "Montserrat-SemiBold-C0-6BeuA.ttf",
    ("Montserrat", 700): "Montserrat-Bold-D4JCkd3k.ttf",
}

# Sombras: o pacote não publica .elevation-level_*; recriadas em grayscale (ver ledger).
ELEVATION = """
.elevation-level_two{box-shadow:0 1px 3px rgba(0,0,0,.08),0 4px 12px rgba(0,0,0,.06)}
.elevation-level_three{box-shadow:0 2px 6px rgba(0,0,0,.08),0 10px 28px rgba(0,0,0,.10)}
.elevation-level_four{box-shadow:0 6px 16px rgba(0,0,0,.12),0 18px 44px rgba(0,0,0,.14)}
"""


def sync_tokens() -> None:
    design = (REF / "DESIGN.md").read_text(encoding="utf-8")
    sec = design[design.index("## Valores resolvidos"):]
    resolved = re.search(r"```css\n(.*?)```", sec, flags=re.S).group(1)

    portal = (REF / "granberry-portal.css").read_text(encoding="utf-8")
    typo_vars = sorted(set(re.findall(r"(--semantic-typography-[A-Za-z-]+):([^;}]+)", portal)))
    typo_vars = dict(typo_vars)
    classes = re.findall(r"\.typography-theme_engine-[a-z_0-9-]+\{[^}]*\}", portal)

    out = ["/*tokens*/", resolved.strip(), ":root{"]
    out += [f"  {k}:{v};" for k, v in typo_vars.items()]
    out += ["}", ELEVATION.strip(), "/*/tokens*/"]
    out += sorted(set(classes))
    (SRC / "tokens.css").write_text("\n".join(out) + "\n", encoding="utf-8")

    (SRC / "fonts").mkdir(exist_ok=True)
    for name in FONTS.values():
        dest = SRC / "fonts" / name
        if not dest.exists():
            req = urllib.request.Request(PORTAL + name, headers={"User-Agent": "Mozilla/5.0"})
            dest.write_bytes(urllib.request.urlopen(req, timeout=30).read())
        if name.endswith(".ttf"):
            subset_to_woff2(dest)
    print(f"tokens.css: {len(typo_vars)} vars, {len(classes)} classes; fontes ok")


def subset_to_woff2(ttf: Path) -> Path:
    """Latin básico + Latin-1 + pontuação comum, em woff2 (Montserrat vem do portal em ttf)."""
    from fontTools import subset
    out = ttf.with_suffix(".woff2")
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    font = subset.load_font(str(ttf), opts)
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x20AC])
    sub.subset(font)
    subset.save_font(font, str(out), opts)
    return out


def font_faces() -> str:
    rules = []
    for (family, weight), name in FONTS.items():
        path = SRC / "fonts" / name
        if path.suffix == ".ttf":
            path = path.with_suffix(".woff2")
            name = path.name
        data = base64.b64encode(path.read_bytes()).decode()
        fmt, mime = ("woff2", "font/woff2") if name.endswith("woff2") else ("truetype", "font/ttf")
        rules.append(
            f"@font-face{{font-family:{family};font-weight:{weight};font-style:normal;"
            f"font-display:swap;src:url(data:{mime};base64,{data}) format(\"{fmt}\")}}"
        )
    return "\n".join(rules)


def load_icons() -> dict[str, str]:
    text = (REF / "ICONES.md").read_text(encoding="utf-8")
    return {m.group(1): m.group(2) for m in re.finditer(r"\*\*([a-z0-9-]+)\*\*\s*\n(<svg.*?</svg>)", text, flags=re.S)}


def load_logo() -> str:
    text = (REF / "DESIGN.md").read_text(encoding="utf-8")
    return re.search(r'(<span class="gran-logo".*?</span>)', text, flags=re.S).group(1)


def icon_svg(icons: dict[str, str], name: str) -> str:
    if name not in icons:
        return "{{icon:" + name + "}}"  # check.py reprova
    svg = icons[name]
    return svg.replace("<svg ", '<svg class="icon" aria-hidden="true" focusable="false" ', 1)


G18 = ["bbbbbbbbrrrrbbbbbb", "bbbbbrrrrrrrrrbbbb", "bbbbrrrrrrrrrrrrbb", "bbbrrrrrrrrrrrrrrb", "bbrrrrrbbbbbbrrrrb",
       "bbrrrrbbbbbbbbrrrb", "bbrrrbbbbbbbbbbrrb", "bbbbbbbbbbbbbbbbbb", "bnnnbbbbbnnnnnnnnb", "bnnnbbbbbnnnnnnnnb",
       "bnnnnbbbbnnnnnnnnb", "bnnnnbbbbbbbbbnnnb", "bbnnnbbbbbbbbbnnnb", "bbnnnnnbbbbbbnnnnb", "bbbnnnnnnbbnnnnnnb",
       "bbbbnnnnnnnnnnnnnb", "bbbbbnnnnnnnnbnnnb", "bbbbbbbnnnnbbbbbbb"]  # o G da Gran, da LP original

HERO_MEDIA = """<figure class="hero__media"><img src="img/kv.webp" width="1600" height="1504" fetchpriority="high"
      alt="Pessoa caminhando em direção a um G luminoso da Gran, cercado de conquistas: casa própria, plano de saúde, estabilidade financeira, educação dos filhos e viagens em família."></figure>"""


def mosaic_html(people: list[dict]) -> str:
    rng = random.Random(27112026)
    order = people[:]
    rng.shuffle(order)
    cells, k = [], 0
    for y, row in enumerate(G18):
        for x, kind in enumerate(row):
            p = order[k % len(order)]
            k += 1
            d = round(((x - 8.5) ** 2 + (y - 8.5) ** 2) ** 0.5 * 2)  # distância do centro: ordem de entrada
            cells.append(f'<li class="m-cell m-{kind}" tabindex="0" style="--x:{p["x"]};--y:{p["y"]};--d:{d}" '
                         f'data-n="{p["n"]} · {p["c"]}"><span class="visually-hidden">{p["n"]}, {p["c"]}</span></li>')
    return f"""<section class="section aprov" aria-labelledby="aprov-title"
  data-note-antes="Um mosaico de quadrados em que o perfil de cada pessoa só aparecia ao passar o mouse."
  data-note-agora="As fotos de quem foi aprovado formam o G da Gran e acendem conforme a rolagem. Um toque mostra nome e concurso."
  data-note-porque="A prova social vira a própria marca: quem visita vê o G feito de gente que já passou.">
  <div class="wrap">
    <div class="section-head reveal">
      <span class="eyebrow typography-theme_engine-heading-title_1">Quem já se reinventou</span>
      <h2 id="aprov-title" class="title typography-theme_engine-hierarchy-headline_1">Eles mudaram de vida. A próxima história pode ser a sua!</h2>
      <p class="typography-theme_engine-content-body_large">O Gran está em 97,4% dos municípios brasileiros e aprova em todas as carreiras públicas, da prefeitura à magistratura.</p>
    </div>
    <ul class="mosaic" aria-label="Pessoas aprovadas com o Gran">{''.join(cells)}</ul>
    <p class="mosaic__hint typography-theme_engine-content-body_small">{{{{icon:tap}}}}Cada quadrado é uma pessoa aprovada. Passe o mouse ou toque para conhecer.</p>
  </div>
</section>"""


H3D_LABEL = ("Uma pessoa caminha até um G de luz, rodeado por Plano de Saúde, Estabilidade Financeira, "
             "Casa Própria, Educação dos Filhos, Segurança e Viagens em Família.")


def hero_3d(page: str) -> str:
    """Versão B: o texto fica à esquerda de uma cena 3D presa à rolagem; o formulário desce para o centro."""
    sec = re.search(r'(<section class="hero on-navy"[^>]*>)(.*?)\n</section>', page, flags=re.S)
    copy = re.search(r'<div class="hero__copy">.*?</p>\n    </div>', sec.group(2), flags=re.S).group(0)
    form = re.search(r'<div class="form-card[^"]*" data-form-card>.*?</form>.*?</div>\n    </div>', sec.group(2), flags=re.S).group(0)
    cta = ('<a class="btn hero__cta typography-theme_engine-action-strong-regular-large" href="#garanta">'
           'Garantir minha vaga{{icon:arrow-down}}</a>\n    </div>')
    copy = copy[: copy.rfind("</div>")] + cta
    opening = sec.group(1).replace('class="hero on-navy"', 'class="hero on-navy granberry-dark"')
    opening = re.sub(r'data-note-agora="[^"]*"', 'data-note-agora="A câmera acompanha a caminhada até o G conforme você rola a página. O formulário vem logo abaixo, no centro."', opening)
    inner = f"""
  <div class="h3d">
    <div class="h3d__copy"><div class="wrap">{copy}</div></div>
    <div class="h3d__track">
      <div class="h3d__stage" data-h3d-stage>
        <div class="h3d__art" data-cycles role="img" aria-label="{H3D_LABEL}"></div>
        <p class="h3d__cue typography-theme_engine-heading-title_3" aria-hidden="true">{{{{icon:arrow-down}}}}Role para caminhar</p>
      </div>
    </div>
  </div>
  <div class="wrap hero__form" id="garanta">{form}</div>"""
    return page[: sec.start()] + opening + inner + "\n</section>" + page[sec.end():]


def build_3d() -> None:
    """Publica no diretório da LP os quadros renderizados e o player local."""
    from shutil import copytree
    source = ROOT / "hero3d" / "cycles"
    for size in ("desktop", "mobile"):
        for frame in range(109):
            path = source / size / f"{frame:03d}.webp"
            if not path.is_file():
                raise FileNotFoundError(path)
    copytree(source, DIST / "cycles", dirs_exist_ok=True)


def build(variant: str = "a", people: list | None = None) -> Path:
    icons = load_icons()
    page = (SRC / "page.html").read_text(encoding="utf-8")
    css = "\n".join([font_faces(), (SRC / "tokens.css").read_text(encoding="utf-8"),
                     (SRC / "base.css").read_text(encoding="utf-8"),
                     (SRC / "motion.css").read_text(encoding="utf-8"),
                     (SRC / "variant-b.css").read_text(encoding="utf-8")])
    page = page.replace("{{css}}", css).replace("{{variant}}", f"v-{variant}")
    if variant == "b":  # títulos de seção grandes, como no editorial de referência
        page = re.sub(r'(<h2 id="[a-z-]+-title" class="[^"]*?)typography-theme_engine-hierarchy-headline_1', r"\1typography-theme_engine-display-display_2", page)
    cur = ' aria-current="page"'
    page = page.replace("{{cur-a}}", cur if variant == "a" else "").replace("{{cur-b}}", cur if variant == "b" else "")
    page = page.replace("{{js}}", (SRC / "app.js").read_text(encoding="utf-8"))
    page = page.replace("{{hero_media}}", "")
    page = page.replace("{{mosaic}}", mosaic_html(people) if variant == "b" and people else "")
    if variant == "b":
        page = page.replace('data-note-antes="Duas seções separadas: “Quem já se reinventou”, com um mosaico de quadrados, e “Por que o Gran”, com números e pilares."',
                            'data-note-antes="Números corridos em linha, com o mesmo peso do resto do texto."')
        page = page.replace('data-note-agora="Uma faixa só de prova: quatro números e três pilares."', 'data-note-agora="Quatro números grandes em cartões, como um placar, e os três pilares embaixo."')
        page = page.replace('data-note-porque="As duas diziam a mesma coisa, que o Gran aprova. Juntas, a página fica uma dobra mais curta e mais firme."', 'data-note-porque="Número é prova e precisa ser lido de relance, sem competir com o mosaico logo acima."')
    if variant == "b":
        media = """<link rel="preload" as="image" media="(max-width:1023px)" href="cycles/mobile/000.webp" fetchpriority="high">
<link rel="preload" as="image" media="(min-width:1024px)" href="cycles/desktop/000.webp" fetchpriority="high">
<script defer src="cycles/vendor/gsap.min.js"></script>
<script defer src="cycles/vendor/ScrollTrigger.min.js"></script>
<script defer src="cycles/player.js"></script>"""
        page = hero_3d(page).replace("</head>", media + "\n</head>")
        page = page.replace("Com os sócios do Gran, eles mostram", "Ao lado dos sócios Gabriel Granjeiro e Rodrigo Calado, eles mostram")
    page = page.replace("{{logo}}", load_logo())
    page = re.sub(r"\{\{icon:([a-z0-9-]+)\}\}", lambda m: icon_svg(icons, m.group(1)), page)
    DIST.mkdir(exist_ok=True)
    out = DIST / ("index.html" if variant == "a" else "versao-b.html")
    out.write_text(page, encoding="utf-8")
    print(f"{out} ({out.stat().st_size // 1024} KB)")
    return out


if __name__ == "__main__":
    if "--sync-tokens" in sys.argv:
        sync_tokens()
    else:
        from images import build_images
        people = build_images()
        build_3d()
        build("a")
        build("b", people)
