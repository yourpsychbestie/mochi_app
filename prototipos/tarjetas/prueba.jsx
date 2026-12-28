import React from "react";
import { createRoot } from "react-dom/client";
import "../../src/fonts.js";
import LessonCardWizard from "../../src/components/LessonCardWizard";
import * as datos from "../../src/content/lecciones";
const id = new URLSearchParams(location.search).get("l") || "de_escalation";
const lesson = Object.values(datos).flat().find((l) => l && l.id === id);
createRoot(document.getElementById("raiz")).render(<div style={{ position: "fixed", left: 0, right: 0, bottom: 0, height: "92%", background: "#f3ecfb", borderRadius: "22px 22px 0 0", overflow: "hidden" }}><LessonCardWizard lesson={lesson} onComplete={() => {}} onClose={() => {}} /></div>);
