// Fotos de Momentos: el teléfono las reduce a unos 50 KB antes de subirlas.
// Al volver a dibujarlas se pierden los datos ocultos (ubicación, modelo del teléfono).

export const FOTO_MAX_BYTES = 50 * 1024;

// De mejor a menor calidad: se usa el primero que quepa en FOTO_MAX_BYTES
export const INTENTOS_FOTO = [
  { lado: 640, calidad: 0.75 },
  { lado: 640, calidad: 0.6 },
  { lado: 560, calidad: 0.55 },
  { lado: 480, calidad: 0.5 },
  { lado: 400, calidad: 0.4 },
  { lado: 320, calidad: 0.35 },
];

const JPEG = "data:image/jpeg;base64,";

export const medidasFoto = (w, h, lado) => {
  const escala = Math.min(1, lado / Math.max(w, h));
  return { w: Math.max(1, Math.round(w * escala)), h: Math.max(1, Math.round(h * escala)) };
};

export const pesoDataUrl = (url) => {
  const b64 = url.slice(url.indexOf(",") + 1);
  const relleno = b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0;
  return (b64.length * 3) / 4 - relleno;
};

export const comprimirHastaCaber = (dibujar) => {
  for (const intento of INTENTOS_FOTO) {
    const url = dibujar(intento);
    if (!url.startsWith(JPEG)) throw new Error("foto-no-legible");
    if (pesoDataUrl(url) <= FOTO_MAX_BYTES) return url;
  }
  throw new Error("foto-muy-pesada");
};

// Recibe el archivo que eligió la persona y devuelve la foto ligera (data URL)
export const reducirFoto = async (archivo) => {
  const src = URL.createObjectURL(archivo);
  try {
    const img = await new Promise((ok, mal) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => mal(new Error("foto-no-legible"));
      i.src = src;
    });
    const canvas = document.createElement("canvas");
    return comprimirHastaCaber(({ lado, calidad }) => {
      const { w, h } = medidasFoto(img.naturalWidth, img.naturalHeight, lado);
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; // los PNG transparentes saldrían en negro
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      return canvas.toDataURL("image/jpeg", calidad);
    });
  } finally {
    URL.revokeObjectURL(src);
  }
};
