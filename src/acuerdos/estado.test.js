import { describe, it, expect } from "vitest";
import { estadoAcuerdo, firmar, aceptar, mitades } from "./estado";

const T0 = "2026-12-10T10:00:00.000Z";
const T1 = "2026-12-10T11:00:00.000Z";

describe("estadoAcuerdo", () => {
  it("vacío cuando nadie escribió", () => {
    expect(estadoAcuerdo({}, "owner").tipo).toBe("vacio");
    expect(estadoAcuerdo(undefined, "owner").tipo).toBe("vacio");
  });

  it("si solo mi pareja escribió, me toca responder con su respuesta como propuesta", () => {
    const e = { partner: "Uno o dos días a la semana está bien" };
    expect(estadoAcuerdo(e, "owner")).toMatchObject({ tipo: "responder", modo: "respuesta", texto: e.partner });
    expect(estadoAcuerdo(e, "partner")).toMatchObject({ tipo: "esperando" });
  });

  it("si los dos escribieron lo mismo, están listos para firmar", () => {
    const e = { owner: "Un día  a la semana", partner: "un día a la semana " };
    expect(estadoAcuerdo(e, "owner").tipo).toBe("listo_firmar");
  });

  it("si escribieron distinto, a los dos les toca responder", () => {
    const e = { owner: "A", partner: "B" };
    expect(estadoAcuerdo(e, "owner")).toMatchObject({ tipo: "responder", texto: "B", mio: "A" });
    expect(estadoAcuerdo(e, "partner")).toMatchObject({ tipo: "responder", texto: "A" });
  });

  it("propuesta pendiente: responde quien no la envió", () => {
    const e = { owner: "A", partner: "B", status: "pending", proposalText: "C", proposalBy: "owner" };
    expect(estadoAcuerdo(e, "owner").tipo).toBe("esperando");
    expect(estadoAcuerdo(e, "partner")).toMatchObject({ tipo: "responder", texto: "C", modo: "propuesta" });
  });

  it("en persona", () => {
    expect(estadoAcuerdo({ owner: "A", partner: "B", enPersona: { by: "owner" } }, "partner").tipo).toBe("en_persona");
  });

  it("aprobados de antes siguen firmados", () => {
    expect(estadoAcuerdo({ status: "approved", approvedText: "X" }, "owner")).toMatchObject({ tipo: "firmado", texto: "X" });
  });
});

describe("firma de los dos", () => {
  it("aceptar deja el acuerdo listo para firmar para ambos, sin firmas", () => {
    const doc = aceptar({ partner: "X" }, "owner", "X", T0);
    expect(doc.owner).toBe("X");
    expect(estadoAcuerdo(doc, "owner").tipo).toBe("listo_firmar");
    expect(estadoAcuerdo(doc, "partner").tipo).toBe("listo_firmar");
  });

  it("con una sola firma no se cierra; con la segunda sí", () => {
    const listo = aceptar({ partner: "X" }, "owner", "X", T0);
    const uno = firmar(listo, "owner", "X", T0);
    expect(uno.cerrado).toBe(false);
    expect(estadoAcuerdo(uno.doc, "owner").tipo).toBe("esperando_firma");
    expect(estadoAcuerdo(uno.doc, "partner").tipo).toBe("listo_firmar");

    const dos = firmar(uno.doc, "partner", "X", T1);
    expect(dos.cerrado).toBe(true);
    expect(dos.doc).toMatchObject({ status: "approved", approvedText: "X", approvedAt: T1 });
  });

  it("si el texto cambió, las firmas anteriores no cuentan", () => {
    const uno = firmar({ status: "firmar", textoFirmar: "X", firmas: { partner: T0 } }, "owner", "Y", T1);
    expect(uno.cerrado).toBe(false);
    expect(uno.doc.firmas).toEqual({ owner: T1 });
  });

  it("dos firmas guardadas a la vez cuentan como firmado", () => {
    const e = { status: "firmar", textoFirmar: "X", firmas: { owner: T0, partner: T0 } };
    expect(estadoAcuerdo(e, "owner")).toMatchObject({ tipo: "firmado", falta_cerrar: true });
  });

  it("las mitades del mochi siguen las firmas", () => {
    const e = { status: "firmar", textoFirmar: "X", firmas: { owner: T0 } };
    expect(mitades(e, estadoAcuerdo(e, "owner"), "owner")).toEqual({ owner: true, partner: false });
  });
});
