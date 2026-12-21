import React, { useMemo, useRef, useState } from "react";
import AdviceCard from "./components/AdviceCard";
import { MINI_IPIP, ECR_RS, IPIP_VIA, STRENGTHS, BIGFIVE_LABELS, ESCALA_ME_DESCRIBE, ESCALA_ACUERDO, disponible } from "./content/tests";
import { calcularBigFive, calcularApego, calcularFortalezas } from "./logic/tests";

const SCALE_COLORS = ["#f3ecff", "#eee2ff", "#e6d7ff", "#dccbff", "#d2bfff"];
const SCALE_OPTIONS = [
  { id: "1", label: "Casi nunca", color: "#f3ecff" },
  { id: "2", label: "A veces", color: "#eee2ff" },
  { id: "3", label: "Seguido", color: "#e6d7ff" },
  { id: "4", label: "Casi siempre", color: "#dccbff" },
  { id: "5", label: "Siempre", color: "#d2bfff" },
];

// ─── PERSONALITY TESTS DATA ───────────────────────────────────────────

const LOVE_STYLES_QUESTIONS = [
  // Eros (pasión romántica)
  { text: "Siento que mi pareja y yo nos conectamos desde el primer momento.", style: "eros" },
  { text: "Para mí el amor incluye mucha intensidad emocional y física.", style: "eros" },
  { text: "Me gusta que la relación tenga magia y química constante.", style: "eros" },
  { text: "Cuando elijo pareja, me guío mucho por la atracción y la conexión inmediata.", style: "eros" },
  // Ludus (juego)
  { text: "Prefiero mantener cierta libertad incluso en una relación.", style: "ludus" },
  { text: "Me cuesta planear a largo plazo en el amor.", style: "ludus" },
  { text: "A veces disfruto el coqueteo y la incertidumbre.", style: "ludus" },
  { text: "Me incomoda sentirme atrapado/a en la relación.", style: "ludus" },
  // Storge (amistad)
  { text: "Para mí lo mejor de la relación es la amistad profunda.", style: "storge" },
  { text: "Quiero que mi pareja sea también mi mejor amigo/a.", style: "storge" },
  { text: "El amor crece con el tiempo y la confianza.", style: "storge" },
  { text: "Valoro más la compañía constante que los gestos dramáticos.", style: "storge" },
  // Pragma (práctico)
  { text: "Busco en una pareja que encaje bien en mi proyecto de vida.", style: "pragma" },
  { text: "Pienso en metas, valores y estilo de vida antes de enamorarme.", style: "pragma" },
  { text: "Me gusta que la relación sea estable y predecible.", style: "pragma" },
  { text: "La lógica y la compatibilidad práctica son importantes para mí.", style: "pragma" },
  // Mania (obsesivo)
  { text: "Cuando estoy enamorado/a, pienso en la persona todo el tiempo.", style: "mania" },
  { text: "Necesito mucha seguridad de que mi pareja siente lo mismo.", style: "mania" },
  { text: "El amor me hace sentir altos y bajos muy intensos.", style: "mania" },
  { text: "Me cuesta calmarme si siento distancia emocional.", style: "mania" },
  // Agape (desinteresado)
  { text: "Amo sin esperar nada a cambio.", style: "agape" },
  { text: "El bienestar de mi pareja me importa tanto como el mío.", style: "agape" },
  { text: "Me gusta cuidar y apoyar, aunque no sea correspondido al instante.", style: "agape" },
  { text: "Creo que el amor verdadero es dar, no solo recibir.", style: "agape" },
];

// Aventurero u hogareño — preguntas propias, inspiradas en la investigación sobre búsqueda de sensaciones (Zuckerman)
const ADVENTURE_QUESTIONS = [
  { text: "Me encantaría explorar lugares a los que nunca he ido.", key: "direct" },
  { text: "Me gusta probar comidas que no conozco.", key: "direct" },
  { text: "Me aburro si hacemos lo mismo cada fin de semana.", key: "direct" },
  { text: "Prefiero un plan improvisado a uno muy organizado.", key: "direct" },
  { text: "Me animaría a algo emocionante, como una tirolesa o escalar.", key: "direct" },
  { text: "La adrenalina me hace sentir vivo/a.", key: "direct" },
  { text: "Disfruto conocer gente nueva en fiestas o eventos.", key: "direct" },
  { text: "Mi fin de semana ideal es en casa, tranquilo.", key: "reverse" },
];

const ADVENTURE_PROFILES = {
  aventura: { label: "Team aventura", desc: "La novedad te recarga. Te late improvisar, explorar y probar cosas." },
  mixto: { label: "Mitad y mitad", desc: "Te gusta una aventura de vez en cuando, pero también tu sillón." },
  hogar: { label: "Team casa", desc: "Tu lugar feliz es lo conocido: casa, rituales y planes tranquilos." },
};

const ADVENTURE_DATES = {
  "aventura-aventura": ["Elijan un pueblo cercano al azar y vayan sin plan", "Prueben juntos una actividad que les dé un poquito de miedo", "Una noche: cada quien sorprende con un lugar nuevo"],
  "hogar-hogar": ["Noche de cocina: una receta que nunca han hecho", "Fuerte de cobijas y maratón de su saga favorita", "Armen un rompecabezas mientras platican"],
  mixto: ["Alternen: un plan nuevo y luego uno en casa", "Picnic en un parque que no conozcan", "Clase en línea de algo nuevo, desde el sillón"],
};

const LOVE_STYLE_LABELS = {
  eros: "Eros (pasión)",
  ludus: "Ludus (juego/libertad)",
  storge: "Storge (amistad)",
  pragma: "Pragma (práctico)",
  mania: "Mania (intenso)",
  agape: "Agape (entrega)",
};

const ATTACHMENT_STYLES = [
  {
    key: "secure",
    label: "Seguro",
    emoji: "🌿",
    desc: "Te sientes a gusto con la cercanía y también con la independencia. Confías en que la relación está bien.",
  },
  {
    key: "anxious",
    label: "Ansioso",
    emoji: "🌧️",
    desc: "Buscas mucha cercanía y seguridad. A veces la distancia se siente como abandono.",
  },
  {
    key: "avoidant",
    label: "Evitativo",
    emoji: "🛡️",
    desc: "Valoras tu autonomía. Cuando hay mucha cercanía, a veces sientes que te expones.",
  },
  {
    key: "fearful",
    label: "Temeroso",
    emoji: "🌊",
    desc: "Deseas cercanía pero también te da miedo. A veces sientes que te jalan las dos necesidades.",
  },
];

const TODOS_LOS_QUIZZES = [
  {
    id: "bigfive",
    title: "Tu personalidad",
    emoji: "🌊",
    subtitle: "Tus 5 grandes rasgos",
    type: "scale",
    // catKey nuevo: las respuestas de la versión anterior (preguntas propias) no se mezclan
    catKey: "quizMiniIPIP",
    scale: ESCALA_ME_DESCRIBE,
    questions: MINI_IPIP,
    disclaimer: "Mini-IPIP (Donnellan y colegas, 2006), un test validado de dominio público. ¿Qué tanto te describe cada frase?",
  },
  {
    id: "lovestyles",
    catKey: "quizLoveStyles",
    title: "Estilos de amor",
    emoji: "💖",
    subtitle: "Cómo das y recibes cariño",
    type: "scale",
    questions: LOVE_STYLES_QUESTIONS,
  },
  {
    id: "attachment",
    catKey: "quizECRRS",
    title: "Apego en pareja",
    emoji: "🫂",
    subtitle: "Cómo vives la cercanía",
    type: "scale",
    scale: ESCALA_ACUERDO,
    questions: ECR_RS,
    disclaimer: "ECR-RS (Fraley y colegas, 2011). Mide dos cosas: cuánto te preocupa la relación y cuánto te cuesta la cercanía. No es un diagnóstico.",
  },
  {
    id: "adventure",
    catKey: "quizAdventure",
    title: "Aventurero u hogareño",
    emoji: "🧭",
    subtitle: "Cuánta novedad te hace feliz",
    type: "scale",
    questions: ADVENTURE_QUESTIONS,
    disclaimer: "Preguntas de Mochi inspiradas en la investigación sobre búsqueda de sensaciones (Zuckerman). Es para jugar y conocerse, no un instrumento clínico.",
  },
  {
    id: "strengths",
    catKey: "quizIPIPVIA",
    title: "Fortalezas de carácter",
    emoji: "🛡️",
    subtitle: "Lo mejor de ti",
    type: "scale",
    scale: ESCALA_ME_DESCRIBE,
    questions: IPIP_VIA,
    disclaimer: "Versión corta de Mochi del IPIP-VIA, de dominio público (modelo de Peterson y Seligman). ¿Qué tanto te describe cada frase?",
  },
];

// Solo los que no esperan permiso de sus autores
export const QUIZZES = TODOS_LOS_QUIZZES.filter((q) => disponible(q.id));

function parseScale(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

const calculateBigFive = calcularBigFive;

function calculateLoveStyles(respuestas) {
  const sums = { eros: 0, ludus: 0, storge: 0, pragma: 0, mania: 0, agape: 0 };
  const counts = { eros: 0, ludus: 0, storge: 0, pragma: 0, mania: 0, agape: 0 };
  QUIZZES.find((q) => q.id === "lovestyles").questions.forEach((q, idx) => {
    const raw = parseScale(respuestas[idx]);
    if (raw == null) return;
    sums[q.style] += raw;
    counts[q.style] += 1;
  });
  const styles = Object.entries(sums)
    .map(([key, total]) => ({ key, score: counts[key] ? total / counts[key] : 0, total, count: counts[key] }))
    .sort((a, b) => b.score - a.score);
  const primary = styles[0]?.key;
  const secondary = styles[1]?.key;
  return { styles, primary, secondary };
}

const calculateAttachment = calcularApego;

function calculateAdventure(respuestas) {
  let sum = 0;
  let count = 0;
  ADVENTURE_QUESTIONS.forEach((q, idx) => {
    const raw = parseScale(respuestas[idx]);
    if (raw == null) return;
    sum += q.key === "reverse" ? 6 - raw : raw;
    count += 1;
  });
  const score = count ? Math.round(((sum / count - 1) / 4) * 100) : 0;
  const profile = score >= 62 ? "aventura" : score <= 38 ? "hogar" : "mixto";
  return { score, profile };
}

const calculateStrengths = calcularFortalezas;

// Resultados de un test suelto (no depende de que se completen los demás)
function getSingleQuizResult(conoce, role, quizId) {
  const quiz = QUIZZES.find((q) => q.id === quizId);
  const answers = {};
  quiz.questions.forEach((_, idx) => {
    const raw = conoce?.[`${quiz.catKey}-${idx}`]?.[role];
    if (raw != null) answers[idx] = Number(raw);
  });
  if (Object.keys(answers).length < quiz.questions.length) return null;
  return quizId === "adventure" ? calculateAdventure(answers) : calculateStrengths(answers);
}

function adventureTip(me, them, otherName) {
  if (me.profile === them.profile && me.profile !== "mixto") {
    return me.profile === "aventura"
      ? "Los dos aman la novedad. Cuiden también los momentos tranquilos: ahí se dice lo importante."
      : "Los dos son de casa. Un toque nuevo de vez en cuando (aunque sea una receta) mantiene viva la chispa.";
  }
  if (me.profile !== them.profile && me.profile !== "mixto" && them.profile !== "mixto") {
    return `Tú y ${otherName} se complementan: quien es aventurero propone el plan y quien es hogareño elige el día y el ritmo.`;
  }
  return "Tienen un buen punto medio: alternen un plan nuevo con uno conocido.";
}

function datesFor(me, them) {
  if (me.profile === them.profile && me.profile !== "mixto") return ADVENTURE_DATES[`${me.profile}-${them.profile}`];
  return ADVENTURE_DATES.mixto;
}

function getQuizRoleAnswers(conoce, role) {
  const bigfive = {};
  const lovestyles = {};
  const attachment = {};

  QUIZZES.forEach((quiz) => {
    quiz.questions.forEach((_, idx) => {
      const key = `${quiz.catKey}-${idx}`;
      const raw = conoce?.[key]?.[role];
      if (raw == null) return;
      if (quiz.id === "bigfive") bigfive[idx] = Number(raw);
      if (quiz.id === "lovestyles") lovestyles[idx] = Number(raw);
      if (quiz.id === "attachment") attachment[idx] = Number(raw);
    });
  });

  return { bigfive, lovestyles, attachment };
}

function generateComparison(me, partner) {
  const tips = [];
  if (!me || !partner) return tips;

  // Big Five tips
  const bfMe = calculateBigFive(me.bigfive || {});
  const bfPartner = calculateBigFive(partner.bigfive || {});
  if (bfMe.N && bfPartner.N) {
    const diff = bfMe.N.score - bfPartner.N.score;
    if (Math.abs(diff) > 25) {
      tips.push(
        `Uno de ustedes vive el estrés más intenso que el otro. Acuerden una señal de "necesito pausa" para no sobrecargarse.`
      );
    }
  }
  if (bfMe.E && bfPartner.E) {
    const diff = bfMe.E.score - bfPartner.E.score;
    if (Math.abs(diff) > 25) {
      tips.push(
        `Tienen niveles de energía social distintos. Negocien cuántos planes compartidos al mes se sienten bien para ambos.`
      );
    }
  }

  // Love styles tips
  const lsMe = calculateLoveStyles(me.lovestyles || {});
  const lsPartner = calculateLoveStyles(partner.lovestyles || {});
  if (lsMe.primary && lsPartner.primary && lsMe.primary !== lsPartner.primary) {
    const myPrimary = LOVE_STYLE_LABELS[lsMe.primary].split(" (")[0];
    const theirPrimary = LOVE_STYLE_LABELS[lsPartner.primary].split(" (")[0];
    tips.push(
      `Tus estilos de amor principales son ${myPrimary} y ${theirPrimary}. Lo que a uno le dice "te quiero" puede no ser lo mismo para el otro: pregúntense "¿cómo sientes su amor hoy?".`
    );
  }

  // Attachment tips
  if (!disponible("attachment")) return tips.slice(0, 5);
  const atMe = calculateAttachment(me.attachment || {});
  const atPartner = calculateAttachment(partner.attachment || {});
  if (atMe.style === "secure" && atPartner.style !== "secure") {
    tips.push(
      `Uno tiene un apego más seguro. Esa calma puede ser un ancla para el otro: ofrezcan seguridad sin presionar.`
    );
  } else if (atMe.style !== "secure" && atPartner.style !== "secure") {
    tips.push(
      `Ambos tienen inquietudes en la cercanía. Acuerden pequeños rituales de conexión diarios para construir confianza poco a poco.`
    );
  }
  if ((atMe.style === "anxious" && atPartner.style === "avoidant") || (atMe.style === "avoidant" && atPartner.style === "anxious")) {
    tips.push(
      `Uno busca cercanía y el otro espacio: esto puede crear un ciclo de persecución-distancia. Pídanse lo que necesitan en lugar de exigirlo.`
    );
  }

  return tips.slice(0, 5);
}

export function getQuizResultsFromConoce(conoce, role) {
  const { bigfive, lovestyles, attachment } = getQuizRoleAnswers(conoce || {}, role);
  const bigfiveComplete = Object.keys(bigfive).length === MINI_IPIP.length;
  const lovestylesComplete = Object.keys(lovestyles).length === LOVE_STYLES_QUESTIONS.length;
  const conApego = disponible("attachment");
  const attachmentComplete = !conApego || Object.keys(attachment).length === ECR_RS.length;
  const complete = bigfiveComplete && lovestylesComplete && attachmentComplete;
  const progress = {
    answered: Object.keys(bigfive).length + Object.keys(lovestyles).length + (conApego ? Object.keys(attachment).length : 0),
    total: MINI_IPIP.length + LOVE_STYLES_QUESTIONS.length + (conApego ? ECR_RS.length : 0),
  };
  if (!complete) return { complete, progress };
  return {
    complete,
    progress,
    bigfive: calculateBigFive(bigfive),
    lovestyles: calculateLoveStyles(lovestyles),
    attachment: conApego ? calculateAttachment(attachment) : null,
  };
}

export function getCoupleComparison(conoce) {
  const owner = getQuizResultsFromConoce(conoce, "owner");
  const partner = getQuizResultsFromConoce(conoce, "partner");
  if (!owner.complete || !partner.complete) return null;
  const raw = getQuizRoleAnswers(conoce, "owner");
  const rawPartner = getQuizRoleAnswers(conoce, "partner");
  return {
    owner,
    partner,
    tips: generateComparison(raw, rawPartner),
  };
}

export default function Cuestionarios({ conoce, onSave, onQuizComplete, onReset, user, initialQuiz, onTestCompleto }) {
  const myRole = user?.isOwner !== false ? "owner" : "partner";
  const partnerRole = myRole === "owner" ? "partner" : "owner";
  const nameParts = String(user?.names || "").split("&").map((s) => s.trim()).filter(Boolean);
  const ownerName = nameParts[0] || "Panda A";
  const partnerName = nameParts[1] || nameParts[0] || "Panda B";
  const myName = myRole === "owner" ? ownerName : partnerName;
  const otherName = myRole === "owner" ? partnerName : ownerName;
  const [openQuiz, setOpenQuiz] = useState(initialQuiz || null);
  const [quizNoticeById, setQuizNoticeById] = useState({});
  const [showResults, setShowResults] = useState(false);
  const rewardedByQuizRef = useRef({});

  const progressByQuiz = useMemo(() => {
    const map = {};
    QUIZZES.forEach((quiz) => {
      let answered = 0;
      quiz.questions.forEach((_, idx) => {
        const key = `${quiz.catKey}-${idx}`;
        if (conoce?.[key]?.[myRole]) answered += 1;
      });
      map[quiz.id] = { answered, total: quiz.questions.length };
    });
    return map;
  }, [conoce, myRole]);

  const myResults = useMemo(() => getQuizResultsFromConoce(conoce || {}, myRole), [conoce, myRole]);
  const partnerResults = useMemo(() => getQuizResultsFromConoce(conoce || {}, partnerRole), [conoce, partnerRole]);
  const comparison = useMemo(() => getCoupleComparison(conoce || {}), [conoce]);

  const saveResponse = (quiz, idx, value, alreadyAnswered, answeredBefore) => {
    const key = `${quiz.catKey}-${idx}`;
    const isNewMine = !conoce?.[key]?.[myRole];
    onSave(quiz.catKey, idx, String(value), null, isNewMine);

    const nextAnswered = answeredBefore + (alreadyAnswered ? 0 : 1);
    const completedNow = answeredBefore < quiz.questions.length && nextAnswered === quiz.questions.length;
    if (completedNow && onTestCompleto) {
      // conoce todavía no trae la respuesta recién tocada: se arma aquí
      const respuestas = Object.fromEntries(quiz.questions.map((_, i) => [i, conoce?.[`${quiz.catKey}-${i}`]?.[myRole]]));
      respuestas[idx] = String(value);
      onTestCompleto(quiz.id, respuestas);
    }
    if (completedNow && !rewardedByQuizRef.current[quiz.id]) {
      rewardedByQuizRef.current[quiz.id] = true;
      setQuizNoticeById((prev) => ({ ...prev, [quiz.id]: `✅ ${quiz.title} completado. +15 bambú.` }));
      onQuizComplete?.(quiz.title);
    }
  };

  return (
    <div style={{ background: "#ffffff", borderRadius: 18, padding: 14, border: "1.5px solid rgba(63,47,99,0.16)", marginTop: 12 }}>
      <div style={{ fontFamily: "'Baloo 2',sans-serif", fontWeight: 800, fontSize: "1rem", color: "#3f2f63", marginBottom: 4 }}>
        {QUIZZES.length} tests para conocerse mejor
      </div>
      <div style={{ fontSize: "0.78rem", color: "#5f4d7f", marginBottom: 10, lineHeight: 1.55 }}>
        Respondan individualmente y luego comparen resultados. Mochi les sugiere consejos personalizados cuando ambos terminen.
      </div>

      {QUIZZES.map((quiz) => {
        const prog = progressByQuiz[quiz.id] || { answered: 0, total: quiz.questions.length };
        const isOpen = openQuiz === quiz.id;
        return (
          <div key={quiz.id} style={{ background: "#f3ecff", borderRadius: 14, padding: 12, border: "1px solid rgba(63,47,99,0.12)", marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, color: "#3f2f63", fontSize: "0.88rem" }}>
                  {quiz.emoji} {quiz.title}
                </div>
                <div style={{ color: "#5f4d7f", fontSize: "0.72rem" }}>{quiz.subtitle}</div>
                <div style={{ marginTop: 4, fontSize: "0.68rem", fontWeight: 800, color: "#6f56b8" }}>
                  {prog.answered} / {prog.total}
                </div>
              </div>
              <button
                onClick={() => setOpenQuiz(isOpen ? null : quiz.id)}
                style={{
                  border: "none",
                  background: "#6f56b8",
                  color: "#f8f3ff",
                  borderRadius: 10,
                  padding: "8px 10px",
                  fontSize: "0.74rem",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                {isOpen ? "Cerrar" : "Abrir"}
              </button>
            </div>

            {isOpen && (
              <div style={{ marginTop: 10 }}>
                {quiz.disclaimer && (
                  <div style={{ fontSize: "0.68rem", color: "#6b5a8a", background: "#f8f6ff", borderRadius: 8, padding: 8, marginBottom: 10, lineHeight: 1.5 }}>
                    ℹ️ {quiz.disclaimer}
                  </div>
                )}
                {quiz.questions.map((q, idx) => {
                  const key = `${quiz.catKey}-${idx}`;
                  const selected = conoce?.[key]?.[myRole];
                  const alreadyAnswered = !!selected;
                  const answeredBefore = prog.answered;
                  return (
                    <div key={idx} style={{ background: "#fff", borderRadius: 12, padding: 10, marginBottom: 8, border: "1px solid rgba(63,47,99,0.12)" }}>
                      <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#3f2f63", marginBottom: 8 }}>
                        {idx + 1}. {q.text}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                        {(quiz.scale || SCALE_OPTIONS).map((opt, oi) => (
                          <button
                            key={opt.id}
                            onClick={() => saveResponse(quiz, idx, opt.id, alreadyAnswered, answeredBefore)}
                            style={{
                              border: selected === opt.id ? "2px solid #6f56b8" : "1px solid rgba(63,47,99,0.15)",
                              background: opt.color || SCALE_COLORS[oi],
                              borderRadius: 9,
                              padding: "7px 8px",
                              fontSize: "0.72rem",
                              fontWeight: 800,
                              color: "#32264a",
                              cursor: "pointer",
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
                {prog.answered === prog.total && (
                  <div style={{ background: "#efe6ff", border: "1px solid rgba(111,86,184,0.28)", color: "#4b3b75", borderRadius: 10, padding: "8px 10px", fontSize: "0.74rem", fontWeight: 800, marginTop: 8 }}>
                    ✅ Ya completaste este cuestionario.
                  </div>
                )}
                {quizNoticeById[quiz.id] && (
                  <div style={{ background: "#f3ecff", border: "1px solid rgba(111,86,184,0.22)", color: "#4b3b75", borderRadius: 10, padding: "8px 10px", fontSize: "0.74rem", fontWeight: 800, marginTop: 8 }}>
                    {quizNoticeById[quiz.id]}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      <div style={{ background: "#f3ecff", borderRadius: 14, padding: 12, border: "1px solid rgba(63,47,99,0.12)", marginTop: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ fontWeight: 800, color: "#3f2f63", fontSize: "0.9rem" }}>📊 Resultados</div>
          {comparison && (
            <button
              onClick={() => setShowResults((s) => !s)}
              style={{ border: "none", background: "#6f56b8", color: "#f8f3ff", borderRadius: 8, padding: "5px 10px", fontSize: "0.7rem", fontWeight: 800, cursor: "pointer" }}
            >
              {showResults ? "Ocultar" : "Ver"}
            </button>
          )}
        </div>

        {[{ name: myName, results: myResults, who: "yo" }, { name: otherName, results: partnerResults, who: "pareja" }].map((p) => (
          <div key={p.who} style={{ background: "#fff", borderRadius: 11, padding: 10, border: "1px solid rgba(63,47,99,0.12)", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "#3f2f63" }}>🐼 {p.name}</div>
              <div style={{ fontSize: "0.7rem", fontWeight: 800, color: p.results.complete ? "#6f56b8" : "#5f4d7f" }}>
                {p.results.progress.answered}/{p.results.progress.total}
              </div>
            </div>

            {!p.results.complete ? (
              <div style={{ fontSize: "0.74rem", color: "#5f4d7f", lineHeight: 1.6 }}>
                Aún faltan respuestas para ver los resultados completos.
              </div>
            ) : showResults ? (
              <div style={{ fontSize: "0.74rem", color: "#32264a", lineHeight: 1.55 }}>
                <div style={{ marginBottom: 6 }}>
                  <strong>Personalidad:</strong>{" "}
                  {Object.entries(p.results.bigfive).map(([k, v]) => `${BIGFIVE_LABELS[k]} ${v.score}%`).join(" · ")}
                </div>
                <div style={{ marginBottom: 6 }}>
                  <strong>Amor:</strong>{" "}
                  {LOVE_STYLE_LABELS[p.results.lovestyles.primary]} y {LOVE_STYLE_LABELS[p.results.lovestyles.secondary]}
                </div>
                {p.results.attachment && (
                  <div>
                    <strong>Apego:</strong>{" "}
                    {ATTACHMENT_STYLES.find((s) => s.key === p.results.attachment.style)?.emoji}{" "}
                    {ATTACHMENT_STYLES.find((s) => s.key === p.results.attachment.style)?.label}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ fontSize: "0.74rem", color: "#5f4d7f", lineHeight: 1.6 }}>
                Resultados listos. Presiona "Ver" para descubrirlos juntos.
              </div>
            )}
          </div>
        ))}

        {comparison && showResults && <AdviceCard tips={comparison.tips} />}

        {/* Tests nuevos: cada uno muestra resultados por su cuenta */}
        {(() => {
          const myAdv = getSingleQuizResult(conoce, myRole, "adventure");
          const theirAdv = getSingleQuizResult(conoce, partnerRole, "adventure");
          const myStr = getSingleQuizResult(conoce, myRole, "strengths");
          const theirStr = getSingleQuizResult(conoce, partnerRole, "strengths");
          if (!myAdv && !myStr) return null;
          const chip = { display: "inline-block", background: "#efe6ff", color: "#4b3b75", borderRadius: 8, padding: "3px 8px", fontSize: "0.7rem", fontWeight: 800, margin: "0 4px 4px 0" };
          const card = { background: "#fff", borderRadius: 11, padding: 10, border: "1px solid rgba(63,47,99,0.12)", marginBottom: 8, fontSize: "0.74rem", color: "#32264a", lineHeight: 1.55 };
          const shared = myStr && theirStr ? myStr.top.filter((k) => theirStr.top.includes(k)) : [];
          return (
            <>
              {myAdv && (
                <div style={card}>
                  <div style={{ fontWeight: 800, color: "#3f2f63", fontSize: "0.82rem", marginBottom: 6 }}>Aventurero u hogareño</div>
                  {[{ name: myName, res: myAdv }, { name: otherName, res: theirAdv }].map((p) => (
                    <div key={p.name} style={{ marginBottom: 6 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
                        <span>{p.name}</span>
                        <span style={{ color: "#6f56b8" }}>{p.res ? ADVENTURE_PROFILES[p.res.profile].label : "Aún no lo hace"}</span>
                      </div>
                      {p.res && (
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.64rem", color: "#5f4d7f", fontWeight: 700 }}>
                          <span>Casa</span>
                          <div style={{ flex: 1, height: 6, borderRadius: 4, background: "#efe6ff", position: "relative" }}>
                            <div style={{ position: "absolute", left: `${p.res.score}%`, top: -3, width: 12, height: 12, marginLeft: -6, borderRadius: "50%", background: "#6f56b8", border: "2px solid #fff" }} />
                          </div>
                          <span>Aventura</span>
                        </div>
                      )}
                    </div>
                  ))}
                  <div style={{ color: "#5f4d7f" }}>{ADVENTURE_PROFILES[myAdv.profile].desc}</div>
                  {theirAdv && (
                    <div style={{ marginTop: 8, background: "#f8f6ff", borderRadius: 9, padding: 9 }}>
                      <div style={{ fontWeight: 800, marginBottom: 4 }}>{adventureTip(myAdv, theirAdv, otherName)}</div>
                      {datesFor(myAdv, theirAdv).map((d) => <div key={d}>· {d}</div>)}
                    </div>
                  )}
                </div>
              )}
              {myStr && (
                <div style={card}>
                  <div style={{ fontWeight: 800, color: "#3f2f63", fontSize: "0.82rem", marginBottom: 6 }}>Fortalezas de carácter</div>
                  {[{ name: myName, res: myStr }, { name: otherName, res: theirStr }].map((p) => (
                    <div key={p.name} style={{ marginBottom: 6 }}>
                      <div style={{ fontWeight: 800, marginBottom: 3 }}>{p.name}</div>
                      {p.res ? p.res.top.map((k) => <span key={k} style={chip}>{STRENGTHS[k].label}</span>) : <span style={{ color: "#5f4d7f" }}>Aún no lo hace</span>}
                    </div>
                  ))}
                  <div style={{ color: "#5f4d7f" }}>
                    Tu fortaleza principal: <strong>{STRENGTHS[myStr.top[0]].label}</strong>. {STRENGTHS[myStr.top[0]].desc}
                  </div>
                  {theirStr && (
                    <div style={{ marginTop: 8, background: "#f8f6ff", borderRadius: 9, padding: 9 }}>
                      {shared.length > 0
                        ? <div style={{ fontWeight: 800, marginBottom: 4 }}>Comparten {shared.map((k) => STRENGTHS[k].label).join(" y ")}: es parte de su base como pareja.</div>
                        : <div style={{ fontWeight: 800, marginBottom: 4 }}>Sus fortalezas son distintas: juntos cubren más terreno.</div>}
                      <div>Reto: esta semana dile a {otherName} “Vi tu {STRENGTHS[theirStr.top[0]].label.toLowerCase()} cuando…”.</div>
                    </div>
                  )}
                </div>
              )}
            </>
          );
        })()}

        <button
          onClick={() => {
            if (confirm("¿Quieren rehacer los tests? Se borrarán las respuestas actuales.")) {
              onReset?.();
            }
          }}
          style={{
            width: "100%",
            marginTop: 8,
            background: "#6f56b8",
            color: "#f8f3ff",
            border: "none",
            borderRadius: 10,
            padding: "10px 14px",
            fontSize: "0.8rem",
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          🔄 Rehacer tests
        </button>

        <div style={{ fontSize: "0.72rem", color: "#5f4d7f", marginTop: 8 }}>
          Estos tests son para auto-conocimiento. No sustituyen evaluación psicológica profesional.
        </div>
      </div>
    </div>
  );
}
