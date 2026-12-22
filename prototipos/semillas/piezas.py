# Hoja de piezas nuevas para la cocina de la Semilla 13 (para aprobar antes de usarlas).
import base64, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
u = lambda p, m="font/woff2": f"data:{m};base64," + base64.b64encode((R / p).read_bytes()).decode()
L = 'stroke="#3e3c3e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'
def svg(w, h, d, alto=120): return f'<svg viewBox="0 0 {w} {h}" height="{alto}" style="overflow:visible">{d}</svg>'
def taza(a, b, lleno=False):
    v = '<g fill="none" stroke="#b08a6c" stroke-width="4" stroke-linecap="round"><path d="M22 -6c-5-6 5-9 0-16"/><path d="M39 -6c-5-6 5-9 0-16"/></g>' if lleno else ""
    return svg(78, 70, f'<path d="M56 22h5c14 0 14 25 0 25h-5" fill="none" stroke="#3e3c3e" stroke-width="10.6"/><path d="M55 22h6c14 0 14 25 0 25h-6" fill="none" stroke="{a}" stroke-width="5"/><path d="M4 9C4 1 58 1 58 9V50C58 60 50 65 42 65H20C12 65 4 60 4 50Z" fill="{a}" stroke="#3e3c3e" stroke-width="2.6"/><ellipse cx="31" cy="10" rx="24" ry="4.6" fill="{"#a8704c" if lleno else b}"/>{v}', 92)
def frasco(c, dentro, etiqueta=""):
    return svg(84, 112, f'<path d="M16 24C6 30 4 38 4 48V92C4 103 10 108 20 108H64C74 108 80 103 80 92V48C80 38 78 30 68 24Z" fill="#eef7fb" {L}/><path d="M7 52C20 47 30 56 42 52C54 48 66 55 77 51V91C77 101 72 105 64 105H20C12 105 7 101 7 91Z" fill="{c}"/>{dentro}<path d="M14 42V78" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><rect x="11" y="5" width="62" height="19" rx="7" fill="#e5b878" {L}/>{etiqueta}')
bolitas = lambda c: "".join(f'<circle cx="{x}" cy="{y}" r="6.5" fill="{c}"/>' for x, y in [(26,66),(44,70),(62,64),(34,84),(54,88),(68,80),(22,94)])
eti = f'<rect x="20" y="54" width="44" height="32" rx="6" fill="#fffaf0" {L}/><path d="M29 65H55M29 75H47" stroke="#e8608c" stroke-width="4" stroke-linecap="round"/>'
camara = svg(124, 100, f'<path d="M86 48L114 32C117 31 119 32 119 35V79C119 82 117 83 114 82L86 66Z" fill="#bfacd9" {L}/><circle cx="32" cy="20" r="15" fill="#d5c7e8" {L}/><circle cx="66" cy="18" r="17" fill="#d5c7e8" {L}/><circle cx="32" cy="20" r="4.5" fill="#3e3c3e"/><circle cx="66" cy="18" r="4.5" fill="#3e3c3e"/><rect x="6" y="34" width="82" height="58" rx="14" fill="#d5c7e8" {L}/><circle cx="42" cy="63" r="17" fill="#fffaf0" {L}/><circle cx="42" cy="63" r="8.5" fill="#9fd0f0" {L}/><circle cx="74" cy="48" r="5" fill="#e8608c"/>')
def receta(llena):
    c, d = ("#7cb274", "") if llena else ("#cdbfa6", ' stroke-dasharray="1 9"')
    filas = "".join(f'<circle cx="24" cy="{y}" r="4.5" fill="{c}"/><path d="M36 {y}H{x}" stroke="#8a7a9e" stroke-width="5" stroke-linecap="round"{d}/>' for y, x in [(48, 78), (66, 70), (84, 76)])
    return svg(100, 108, f'<rect x="6" y="10" width="88" height="94" rx="11" fill="#fffaf0" {L}/><path d="M6 32H94" {L}/><path d="M17 11.5H83C89 11.5 92.500 15 92.500 21V30.500H7.500V21C7.500 15 11 11.500 17 11.500Z" fill="#b5cfae"/><path d="M30 21H70" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>{filas}')
hojita = svg(110, 112, f'<g transform="rotate(-3 55 56)"><rect x="8" y="8" width="94" height="98" rx="11" fill="#fffaf0" {L}/><path d="M20 24H62" stroke="#3f2f5a" stroke-width="6.500" stroke-linecap="round"/><path d="M19 47l4 4 8-9" stroke="#4f8a5b" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="66" r="5.500" fill="#e8608c"/><circle cx="25" cy="86" r="5" fill="none" stroke="#cdbfa6" stroke-width="3"/><path d="M42 47H88M42 66H82" stroke="#8a7a9e" stroke-width="5" stroke-linecap="round"/><path d="M42 86H78" stroke="#ded3c0" stroke-width="5" stroke-linecap="round"/></g>')
nota = svg(104, 110, f'<g transform="rotate(3 52 58)"><path d="M10 16H94V82L74 104H10Z" fill="#fbe9a6" {L}/><path d="M94 82H80C76 82 74 84 74 88V104Z" fill="#efd57e" {L}/><path d="M24 48H78M24 64H68" stroke="#a8873a" stroke-width="5" stroke-linecap="round"/></g><path d="M52 30C40 21 38 15 42 10C46 6 51 8 52 12C53 8 58 6 62 10C66 15 64 21 52 30Z" fill="#e8608c" {L}/>')
P = [("Taza", taza("#d5c7e8", "#bfacd9")), ("Taza servida", taza("#f7b9a4", "#ea9c84", True)), ("Cámara", camara),
     ("Frasco", frasco("#f9cdd6", bolitas("#f2a9ba"))), ("Frasco con etiqueta", frasco("#bcdcf0", "", eti)), ("Mi mensaje", hojita),
     ("Receta completa", receta(True)), ("Receta con huecos", receta(False)), ("Nota del refri", nota)]
f = "".join(f"@font-face{{font-family:'Baloo 2';font-weight:800;src:url({u('prototipos/fuentes/baloo-2-latin-800-normal.woff2')})}}")
(R / "prototipos/semilla13-piezas.html").write_text(f"""<!DOCTYPE html><html lang="es"><meta charset="utf-8"><style>{f}*{{box-sizing:border-box;margin:0}}body{{background:#f8ecc6;font:800 19px 'Baloo 2';color:#3f2f5a;padding:26px;display:grid;grid-template-columns:repeat(3,1fr);gap:26px 14px;width:640px}}
div{{height:178px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px}}</style>{"".join(f"<div>{s}{n}</div>" for n, s in P)}</html>""")
