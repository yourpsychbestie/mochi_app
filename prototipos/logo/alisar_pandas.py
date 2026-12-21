"""Quita la textura de acuarela de los pandas asomados: mismo dibujo, colores lisos."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

AQUI = Path(__file__).resolve().parent
K = 4  # se trabaja en grande y se reduce al final para que las orillas queden suaves
src = Image.open(AQUI / "pandas-asomados-sin-corazon.png").convert("RGBA")
g = src.resize((src.width * K, src.height * K), Image.BICUBIC)
A = np.asarray(g).astype(float)
R, B, alfa = A[..., 0], A[..., 2], A[..., 3]
L = A[..., :3].mean(-1)
S = R - B

COLOR = {0: (255, 255, 255), 1: (77, 35, 13), 2: (112, 110, 113), 3: (252, 184, 140), 4: (30, 16, 10)}
clase = np.zeros(L.shape, int)
clase[(L < 222) & (S < 32)] = 2
clase[(S >= 18) & (L >= 150)] = 3
clase[(S >= 32) & (L < 150)] = 1
clase[L < 26] = 4

# Las orillas mezcladas forman hilitos de color falso: solo quedan manchas con cuerpo.
fijo = np.zeros(L.shape, bool)
grosor = {0: 7, 1: 7, 2: 21, 3: 25, 4: 13}
for c, r in grosor.items():
    m = (clase == c) & (alfa > 128)
    yy, xx = np.ogrid[-(r // 2):r // 2 + 1, -(r // 2):r // 2 + 1]
    disco = yy**2 + xx**2 <= (r / 2) ** 2
    m = nd.binary_opening(m, disco)
    fijo |= m
idx = nd.distance_transform_edt(~fijo, return_distances=False, return_indices=True)
clase = clase[idx[0], idx[1]]

# Orillas parejas: gana el color dominante alrededor.
peso = np.stack([nd.gaussian_filter((clase == c).astype(float), 8) for c in COLOR])
clase = peso.argmax(0)
out = np.zeros(A.shape, np.uint8)
for c, rgb in COLOR.items():
    out[clase == c, :3] = rgb
out[..., 3] = np.where(nd.gaussian_filter((alfa > 128).astype(float), 5, mode="constant") > 0.5, 255, 0)
Image.fromarray(out).resize((src.width * 2, src.height * 2), Image.BOX).save(AQUI / "pandas-asomados-liso.png")
