"""Genera todos los íconos de Mochi a partir del logo aprobado.

Uso, desde la raíz del proyecto:  python3 prototipos/logo/generar_iconos.py
Requiere Pillow. El original editable está en Canva (DAHeZl3_sEM).
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw

RAIZ = Path(__file__).resolve().parents[2]
AQUI = RAIZ / "prototipos/logo"
RES = RAIZ / "android/app/src/main/res"
ARRIBA, ABAJO, LINEA = "#E6DBFA", "#A78BDD", "#4D230D"

base = Image.open(AQUI / "icono-mochi-1024.png").convert("RGB")


def chico(img, n):
    return img.resize((n, n), Image.LANCZOS)


def recorte(img, radio):
    """Esquinas redondeadas; radio 0.5 = círculo."""
    n = img.width
    m = Image.new("L", (n * 4, n * 4), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, n * 4 - 1, n * 4 - 1), n * 4 * radio, fill=255)
    out = img.convert("RGBA")
    out.putalpha(m.resize((n, n), Image.LANCZOS))
    return out


def arranque(w, h):
    """Pantalla de arranque: los pandas del logo centrados, sirve en cualquier forma."""
    lado = round(max(w, h) * 1080 / 2732)
    x, y = (w - lado) // 2, round((h - lado) / 2 - max(w, h) * 40 / 2732)
    linea, grosor = y + lado * 0.742, max(1, lado * 0.005)
    img = Image.new("RGB", (w, h), ARRIBA)
    d = ImageDraw.Draw(img)
    d.rectangle((0, linea, w, h), fill=ABAJO)
    d.rectangle((0, linea - grosor, w, linea + grosor), fill=LINEA)
    img.paste(chico(base, lado), (x, y))
    return img


def con_aire(escala, n=1728):
    """Logo más chico, con el fondo y el borde alargados hasta las orillas.

    Android y los íconos "maskable" recortan las orillas con distintas formas.
    """
    lado = round(n * escala)
    x = (n - lado) // 2
    y = (n - lado) // 2
    linea = y + lado * 0.742
    grosor = lado * 0.005
    fondo = Image.new("RGB", (n, n), ARRIBA)
    d = ImageDraw.Draw(fondo)
    d.rectangle((0, linea, n, n), fill=ABAJO)
    d.rectangle((0, linea - grosor, n, linea + grosor), fill=LINEA)
    fondo.paste(chico(base, lado), (x, y))
    return fondo


# iPhone y iPad: cuadrado y sin transparencia; iOS redondea solo.
ios = RAIZ / "ios/App/App/Assets.xcassets/AppIcon.appiconset"
for i in json.loads((ios / "Contents.json").read_text())["images"]:
    n = round(float(i["size"].split("x")[0]) * int(i["scale"][0]))
    chico(base, n).save(ios / i["filename"])

# Android: íconos clásicos, redondos y adaptables (108dp, se ven los 72dp del centro).
adaptable = con_aire(72 / 108 * 0.92)
for carpeta, k in {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}.items():
    d = RES / f"mipmap-{carpeta}"
    n = round(48 * k)
    recorte(chico(base, n), 0.2).save(d / "ic_launcher.png")
    recorte(chico(con_aire(0.92), n), 0.5).save(d / "ic_launcher_round.png")
    chico(adaptable, round(108 * k)).save(d / "ic_launcher_foreground.png")

# Android: pantalla de arranque, respetando el tamaño de cada archivo.
for f in sorted(RES.glob("drawable*/splash.png")):
    w, h = Image.open(f).size
    # Se dibuja en grande y se reduce, para que la línea quede pareja.
    arranque(w * 4, h * 4).resize((w, h), Image.LANCZOS).save(f)

# Google Play y web.
chico(base, 512).save(RAIZ / "google-play-assets/app-icon-512.png")
pub = RAIZ / "public"
chico(base, 180).save(pub / "apple-touch-icon.png")
for n in (192, 512):
    recorte(chico(base, n), 0.22).save(pub / f"icon-{n}.png")
chico(con_aire(0.8), 512).save(pub / "icon-maskable-512.png")
