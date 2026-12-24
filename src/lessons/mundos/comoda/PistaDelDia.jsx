// La misión de cada noche: la misma cómoda para guardar una pista. Lo que ya está en su libreta no se vuelve a ofrecer.
import React, { useState } from "react";
import { PrimaryButton } from "../../ui";
import { BotonTexto } from "../../componentes/base";
import { ideaDelDia } from "../../../logic/jacaranda";
import { hoyClave, pantallaDelDia, pistasGuardadas } from "../../../logic/comoda";
import Escenario from "./Escenario";
import Cajones from "./Cajones";

export default function PistaDelDia({ config, reto, libreta, onGuardar, onCerrar }) {
  const [p] = useState(() => pantallaDelDia(config.reto.pista, libreta, ideaDelDia(reto, hoyClave())));
  const [respuestas, setRespuestas] = useState({});
  const props = { p, respuestas, setResp: x => setRespuestas(r => ({ ...r, ...x })) };
  const pistas = pistasGuardadas(p, respuestas).map(x => x.label);
  return (
    <Escenario onCerrar={onCerrar} etiqueta={config.portada.etiqueta} fondo={Cajones.fondo} barra={<Cajones.Barra {...props} />}
      boton={<><PrimaryButton onClick={() => onGuardar(pistas)} disabled={!pistas.length}>{p.boton}</PrimaryButton>{!pistas.length && <BotonTexto onClick={() => onGuardar([])}>{p.saltar}</BotonTexto>}</>}>
      <div style={{ minHeight: "100%", display: "flex", flexDirection: "column" }}><Cajones {...props} /></div>
    </Escenario>
  );
}
