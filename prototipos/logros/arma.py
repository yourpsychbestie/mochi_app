# Arma prototipos/logros-album.html con dibujos oficiales y fuentes adentro.
import base64, io, json, pathlib, re
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2]; L = R / "prototipos/logros"
src = (L / "album.src.html").read_text()
def img(p, w):
    a = Image.open(R / p).convert("RGBA"); a = a.crop(a.getchannel("A").point(lambda v: 255 * (v > 20)).getbbox())
    a.thumbnail((w, w)); f = io.BytesIO(); a.save(f, "WEBP", quality=88)
    return "data:image/webp;base64," + base64.b64encode(f.getvalue()).decode()
ids = set(re.findall(r'\["([\w-]+)","', src)); out = {}
for i in sorted(ids):
    p = next(q for q in (f"public/jardin/obj/{i}.webp", f"public/casa/obj/{i}.webp", f"public/gratitud/{i}.webp", f"public/casa/{i}.webp") if (R / q).exists())
    out[i] = img(p, 420)
out["asomados"] = img("public/raices/pandas-asomados.webp", 420)
out["fiesta"] = img("public/lessons/dbt/dbt_celebrando.png", 700)
f = "".join("@font-face{font-family:'%s';font-weight:800;src:url(data:font/woff2;base64,%s)}" % (n, base64.b64encode((R / "prototipos/fuentes" / x).read_bytes()).decode())
    for n, x in [("Baloo 2", "baloo-2-latin-800-normal.woff2"), ("Nunito", "nunito-latin-800-normal.woff2")])
(R / "prototipos/logros-album.html").write_text(src.replace("/*FUENTES*/", f).replace("/*IMG*/{}", json.dumps(out)))
