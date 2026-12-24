import React, { useEffect } from "react";
import { REGALOS } from "../content/regalos";
import { cuartoDeRegalo } from "../logic/regalos";
import { avanceCuarto, textoAbre } from "../logic/casa";
import { Boton, Capa, CSS, Titulo, confeti, vibrar } from "./Album";

// Lo que llega al terminar una lección. `regalos` = [{ leccion, bambu }]; bambu > 0 = ya lo tenían y va su valor.
// Con uno se ve grande y con su frase; con varios (lecciones de antes) salen juntos.
export default function Regalo({ regalos, avance, onVer, onCerrar }) {
  useEffect(() => {
    vibrar([60, 60, 140]);
    const t = setTimeout(() => confeti(window.innerWidth / 2, window.innerHeight * 0.4, 46, 230), 350);
    return () => clearTimeout(t);
  }, []);
  const uno = regalos.length === 1 ? { ...REGALOS[regalos[0].leccion], ...regalos[0] } : null;
  const nuevos = regalos.filter(r => !r.bambu);
  const bambu = regalos.reduce((t, r) => t + r.bambu, 0);
  const cuarto = nuevos.length ? cuartoDeRegalo(nuevos[0].leccion) : null;
  const cerrado = uno && cuarto && !avanceCuarto(cuarto, avance).abierto;
  return (
    <div className="alb">
      <style>{CSS}</style>
      <Capa etiqueta="Les llegó un regalo" onCerrar={onCerrar} encima>
        <Titulo grande>{uno ? "¡Les llegó un regalo!" : `¡Les llegaron ${regalos.length} regalos!`}</Titulo>
        {uno ? (
          <div style={{ flex: 1, minHeight: 0, display: "grid", placeItems: "center", padding: "10px 0" }}>
            <img src={uno.img} alt="" className="alb-borde-g" style={{ width: 230, height: 230, maxHeight: "100%", objectFit: "contain", animation: "albSale 0.75s cubic-bezier(.2,1.5,.4,1)" }} />
          </div>
        ) : (
          <div style={{ flex: 1, minHeight: 0, overflowY: "auto", margin: "14px 0", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", alignContent: "safe center", gap: "14px 8px" }}>
            {regalos.map(r => (
              <div key={r.leccion} style={{ fontWeight: 800, fontSize: "0.88rem", lineHeight: 1.15 }}>
                <img src={REGALOS[r.leccion].img} alt="" className="alb-borde" style={{ display: "block", width: 72, height: 72, objectFit: "contain", margin: "0 auto 6px" }} />
                {REGALOS[r.leccion].nombre}
              </div>
            ))}
          </div>
        )}
        <div style={{ fontWeight: 800, fontSize: "1.1rem", lineHeight: 1.35, marginBottom: 16 }}>
          {uno && <div style={{ fontFamily: "'Baloo 2',sans-serif", fontSize: "1.7rem", lineHeight: 1.1, marginBottom: 6 }}>{uno.nombre}</div>}
          {uno ? uno.frase : "Por las lecciones que ya terminaron."}
          {bambu > 0 && <div style={{ marginTop: 8 }}>{uno ? `Ya lo tenían, así que les llegan ${bambu} de bambú.` : `Algunos ya los tenían: por esos les llegan ${bambu} de bambú.`}</div>}
          {cerrado && <div style={{ marginTop: 8 }}>Los espera en este cuarto: {cuarto.nombre}. {textoAbre(cuarto.abre)} para abrirlo.</div>}
        </div>
        {nuevos.length > 0 && !cerrado
          ? <Boton onClick={() => onVer(cuarto?.id || null)}>{cuarto ? "Ver en la casita" : "Ver en el jardín"}</Boton>
          : <Boton onClick={onCerrar}>¡Qué bonito!</Boton>}
      </Capa>
    </div>
  );
}
