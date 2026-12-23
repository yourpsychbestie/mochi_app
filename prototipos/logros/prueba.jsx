// Página de prueba del álbum (solo con el servidor de desarrollo; no entra en la app publicada). No usa cuenta ni internet.
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts";
import Album from "../../src/components/Album";
import { entregarPremio, pegar } from "../../src/logic/album";

const datos = { cuentas: { mensajes: 25, acuerdos: 1, gracias: 3, momentos: 1, preguntas: 12, racha: 8 },
  lessonsDone: { couples_communication: { owner: true }, four_horsemen: { owner: true, partner: true }, repair_attempts: { owner: true }, cognitive_restructuring: { partner: true } } };
function Prueba() {
  const [album, setAlbum] = useState({ pegadas: { cafecito: 1, fuego: 2, mirada: 1, trato: 1, gracias: 1, semana: 1 }, premios: {} });
  const [garden, setGarden] = useState({});
  return <div style={{ maxWidth: 480, margin: "0 auto" }}><Album album={album} datos={datos} garden={garden} vistasIniciales={{ cafecito: 1, fuego: 2, mirada: 1, trato: 1 }}
    onPegar={(id, n) => setAlbum(a => pegar(a, id, n))} onVolver={() => location.reload()}
    onPremio={async id => { const r = entregarPremio({ album, garden }, id); setGarden(g => (r.item ? { ...g, [r.item]: true } : g)); setAlbum(a => ({ ...a, premios: { ...a.premios, [id]: true } })); return true; }} /></div>;
}
createRoot(document.getElementById("raiz")).render(<Prueba />);
