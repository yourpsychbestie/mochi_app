import React from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts.js";
import Pica from "../../src/components/Pica";
const n = new URLSearchParams(location.search).get("n")?.split(",") || ["Ana", "Dani"];
createRoot(document.getElementById("raiz")).render(<Pica nombres={n} onBack={() => { window.salio = true; }} onTerminar={() => { window.termino = (window.termino || 0) + 1; }}/>);
