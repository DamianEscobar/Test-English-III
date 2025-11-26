import React, { useState } from "react";

import Particles from "./Particles";
// Retroalimentación de IA - Test
// Single-file React component (default export) ready to drop into a React + Tailwind project.
// - Usa TailwindCSS para estilos. Asegúrate de tener Tailwind configurado en tu proyecto antes de desplegar en Netlify.
// - Guarda este archivo como `App.jsx` o `RetroalimentacionIA.jsx` y usa como componente principal.

export default function RetroalimentacionIAApp() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);

  // --- COMPLETAR LA FRASE ---
  /*const completar = [
    { id: "c1", text: "a) El propósito de la IA es crear sistemas que se comporten de manera .......", answers: ["inteligente"] },
    { id: "c2", text: "b) Un sistema de IA intenta imitar el modo en que los seres humanos ....... y .......", answers: ["piensan y aprenden"] },
    { id: "c3", text: "c) La IA estudia como lograr que las ....... realicen tareas que, por el momento, son realizadas mejor por los seres humanos", answers: ["maquinas", "máquinas"] },
    { id: "c4", text: "d) La IA puede definirse como la rama de las ....... de la computacion", answers: ["ciencias"] },
    { id: "c5", text: "e) La IA busca que las máquinas realicen tareas que requieren ....... humana", answers: ["inteligencia"] },
    { id: "c6", text: "f) La IA es la parte de la ....... relacionada con el diseño de los sistemas de ordenadores inteligentes ", answers: ["informática","informatica"] },
    { id: "c7", text: "g) La IA combina el conocimiento de la computación y el", answers: ["razonamiento humano"] },
    { id: "c8", text: "h) Los Sistemas que exhiben características que asociamos con la ....... de la conducta humana son considerados inteligentes", answers: ["inteligencia"] },
    { id: "c9", text: "i) La IA está relacionada con la automatización del ....... inteligente", answers: ["comportamiento"] },
    { id: "c10", text: "j) La IA pertenece al campo de estudio de la .......", answers: ["computación","computacion"] },
  ];*/

  // estado de respuestas
  const [compRes, setCompRes] = useState(() => {
    const map = {};
    completar.forEach((q) => (map[q.id] = ""));
    return map;
  });

  function handleCompChange(id, value) {
    setCompRes((s) => ({ ...s, [id]: value }));
  }

  function isCompCorrect(q) {
    const val = (compRes[q.id] || "").trim().toLowerCase();
    return q.answers.some((a) => a.toLowerCase() === val);
  }

  // --- VERDADERO / FALSO ---
  /*const vf = [
    { id: "v1", text: "1. Un sistema inteligente es aquel que muestra características asociadas a la inteligencia humana", correct: "V" },
    { id: "v2", text: "2. La IA pretende reemplazar totalmente al ser humano en todas las actividades", correct: "F", justification: "La IA puede automatizar tareas, pero no busca ni puede (actualmente) reemplazar totalmente al ser humano en todas las actividades; además, existen límites éticos, técnicos y sociales." },
    { id: "v3", text: "3. Los sistemas inteligentes no buscan parecerse a la conducta humana", correct: "F", justification: "Muchos sistemas de IA sí buscan imitar características del comportamiento humano (por ejemplo en NLP o agentes conversacionales); la afirmación es demasiado absoluta y por eso es falsa." },
    { id: "v4", text: "4. La IA se relaciona con la automatización del comportamiento inteligente", correct: "V" },
    { id: "v5", text: "5. La IA forma parte de la informática aplicada al diseño de los sistemas inteligente", correct: "V" },
    { id: "v6", text: "6. La IA busca que las maquinas realicen tareas que actualmente los humanos hacen", correct: "V" },
    { id: "v7", text: "7. La IA solo se ocupa del diseño de hardware y no del comportamiento de los sistemas", correct: "F", justification: "La IA se ocupa mayormente del comportamiento y algoritmos del sistema (software); el hardware es importante pero no es el único foco." },
    { id: "v8", text: "8. La IA no tiene relación con la informática ni con las ciencias de la computación", correct: "F", justification: "La IA es una rama de la informática y está estrechamente ligada a las ciencias de la computación; la afirmación es incorrecta." },
    { id: "v9", text: "9. La IA estudia como las maquinas pueden realizar tareas que imitan el pensamiento humano", correct: "V" },
    { id: "v10", text: "10. La IA pretende reemplazar totalmente al ser humano en todas las actividades", correct: "F", justification: "Repetida: la intención no es reemplazo total sino asistencia, automatización y extensión de capacidades humanas." },
  ];*/

  const [vfRes, setVfRes] = useState(() => {
    const map = {};
    vf.forEach((q) => (map[q.id] = ""));
    return map;
  });

  function handleVfChange(id, val) {
    setVfRes((s) => ({ ...s, [id]: val }));
  }

  function isVfCorrect(q) {
    return vfRes[q.id] === q.correct;
  }

  // --- MULTIPLE CHOICE ---
  const mc = [
    { id: "m1", text: "1. ¿Qué papel cumplen los ingenieros en el desarrollo ético de la Inteligencia Artificial?", options: { a: "Diseñar programas sin considerar las consecuencias", b: "Crear sistemas seguros, responsables y beneficiosos para la sociedad", c: "Evitar el uso de IA en cualquier campo", d: "Aumentar el control de las personas a través de la tecnología" }, correct: "b" },
    { id: "m2", text: "2. ¿Qué relación existe entre la Ingeniería y la Inteligencia Artificial?", options: { a: "La Ingeniería desarrolla los sistemas y programas que hacen posible la IA", b: "No existe relación alguna", c: "La Ingeniería solo usa IA en la medicina", d: "La IA reemplaza el trabajo de los ingenieros" }, correct: "a" },
    { id: "m3", text: "3. ¿Cuál de los siguientes es un ejemplo actual de uso de la Inteligencia Artificial?", options: { a: "Calcular sumas en una calculadora", b: "Encender una lámpara manualmente", c: "Escribir a mano una carta", d: "Asistentes virtuales como Alexa o Siri" }, correct: "d" },
    { id: "m4", text: "4. ¿Cómo influye la Inteligencia Artificial en la vida diaria de las personas?", options: { a: "Reemplazando la educación tradicional", b: "Realizando tareas de forma automática y eficiente", c: "Eliminando completamente el trabajo humano", d: "Dificultando la toma de decisiones" }, correct: "b" },
    { id: "m5", text: "5. ¿Qué cambio social se ha producido por el uso masivo de la tecnología?", options: { a: "Desaparición de las redes sociales", b: "Mayor comunicación global y digitalización del trabajo", c: "Reducción de la productividad laboral", d: "Menor acceso a la información" }, correct: "b" },
    { id: "m6", text: "6. ¿Por qué es importante estudiar los efectos de las computadoras sobre la sociedad?", options: { a: "Para evitar la innovación", b: "Porque las computadoras no afectan a la sociedad", c: "Para comprender sus beneficios y prevenir sus riesgos", d: "Para controlar su uso y eliminar la tecnología" }, correct: "c" },
    { id: "m7", text: "7. ¿Cuál de los siguientes es un efecto positivo del uso de las computadoras en la sociedad moderna?", options: { a: "Aislamiento social", b: "Aumento del desempleo", c: "Mejora en la comunicación y acceso a la información", d: "Reducción del conocimiento humano" }, correct: "c" },
    { id: "m8", text: "8. ¿Cómo podría ser la relación entre humanos y máquinas inteligentes en el futuro?", options: { a: "De completa dependencia del ser humano hacia la máquina", b: "De rechazo y prohibición total", c: "Sin ningún tipo de interacción", d: "De cooperación y asistencia mutua" }, correct: "d" },
    { id: "m9", text: "9. ¿Cuál es un riesgo del uso excesivo de la Inteligencia Artificial?", options: { a: "Mayor igualdad social", b: "Aumento de la creatividad humana", c: "Reducción del consumo energético", d: "Dependencia tecnológica y pérdida de empleos" }, correct: "d" },
    { id: "m10", text: "10. ¿Cómo contribuyen las computadoras al avance educativo y científico?", options: { a: "Aumentando el tiempo de estudio innecesario", b: "Facilitando la investigación y el aprendizaje virtual", c: "Eliminando el trabajo en grupo", d: "Limitando el acceso a la información" }, correct: "b" },
  ];

  const [mcRes, setMcRes] = useState(() => {
    const map = {};
    mc.forEach((q) => (map[q.id] = ""));
    return map;
  });

  function handleMcChange(id, val) {
    setMcRes((s) => ({ ...s, [id]: val }));
  }

  function isMcCorrect(q) {
    return mcRes[q.id] === q.correct;
  }

  // --- APLICANDO IA (textareas) ---
  const aplicando = [
    { id: "t1", label: "Transporte - 1. Explica como la IA puede ayudar a planificar rutas, detectar tráfico y reducir consumo" },
    { id: "t2", label: "Transporte - 2. Menciona dos ventajas y dos riesgos del uso de la IA en este sistema" },
    { id: "t3", label: "Transporte - 3. ¿Qué tipo de datos necesitaría el sistema?" },
    { id: "c1", label: "Cámaras inteligentes - 1. ¿De qué manera la IA ayuda a mejorar la seguridad ciudadana?" },
    { id: "c2", label: "Cámaras inteligentes - 2. ¿Qué tipo de datos necesita analizar el sistema para funcionar de manera eficaz y ética?" },
  ];

  const [apRes, setApRes] = useState(() => {
    const map = {};
    aplicando.forEach((q) => (map[q.id] = ""));
    return map;
  });

  function handleApChange(id, val) {
    setApRes((s) => ({ ...s, [id]: val }));
  }

  // UI helpers
  function startIfValid() {
    if (name.trim().length === 0) return alert("Por favor ingresa tu Nombre (campo obligatorio)");
    setStarted(true);
  }

  // simple stats
  function totalCorrect() {
    const compCorrect = completar.filter(isCompCorrect).length;
    const vfCorrect = vf.filter((q) => isVfCorrect(q)).length;
    const mcCorrect = mc.filter((q) => isMcCorrect(q)).length;
    return { compCorrect, vfCorrect, mcCorrect };
  }

  // --- RENDER ---
  return (
    <div className="min-h-screen flex items-center justify-center font-sans relative">
      {/* Partículas animadas */}
      <Particles />

      {/* BACKGROUND ART - azul/púrpura difuso estilo red neuronal */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-700 to-pink-900 opacity-80"></div>
         {/* soft glowing blobs */}
          <div style={{ filter: "blur(80px)", opacity: 0.55 }} className="absolute left-[-10%] top-0 w-[60vw] h-[60vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#2dd4bf] to-[#6366f1] mix-blend-screen" />
          <div style={{ filter: "blur(120px)", opacity: 0.45 }} className="absolute right-[-15%] bottom-0 w-[70vw] h-[70vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#7c3aed] to-[#0ea5e9] mix-blend-screen" />
          {/* subtle matrix-like lines to suggest neural net */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#baa2ffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#g1)" />
        </svg>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      </div>

      <div className="relative w-full max-w-5xl mx-4 p-6 rounded-2xl shadow-2xl bg-white/5 border border-white/10 backdrop-blur-md">
        {!started ? (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Bienvenido — Retroalimentación de IA</h1>
            <p className="text-white">Ingresa tu nombre para continuar al test.</p>
            <div className="flex gap-4 items-center">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-black placeholder-white/60 w-72"
              />
              <button onClick={startIfValid} className="px-5 py-3 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-lg text-white font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 active:scale-95">Continuar</button>
            </div>
            <p className="text-sm text-white">Te deseo buena suerte.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Retroalimentación de English - Test</h2>
                <p className="text-white/80">Usuario: <span className="font-medium">{name}</span></p>
              </div>
              <div className="flex gap-2 items-center">
                
              </div>
            </div>

            {/* Secciones */}
            {/*--<section className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="font-semibold text-white mb-3">I) Completar la frase</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {completar.map((q) => {
                  const correct = isCompCorrect(q);
                  return (
                    <div key={q.id} className="p-3 rounded-md bg-white/6">
                      <div className="text-white/90 mb-2">{q.text}</div>
                      <input
                        value={compRes[q.id]}
                        onChange={(e) => handleCompChange(q.id, e.target.value)}
                        className={`w-full px-3 py-2 rounded-md bg-white/5 border ${
                          compRes[q.id] ? (correct ? "border-emerald-400" : "border-rose-400") : "border-white/20"
                        } text-black`}
                        placeholder="Escribe la palabra correcta"
                      />
                      {compRes[q.id] && (
                        <div className="mt-2 text-sm">
                          {correct ? <span className="bg-green-100 text-green-800 font-semibold px-3 py-1.5 rounded-lg border border-green-200 flex items-center gap-1">✅ Correcto</span> : <span className="bg-red-100 text-red-800 font-semibold px-3 py-1.5 rounded-lg border border-red-200 flex items-center gap-1">❌ Incorrecto</span>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>*/}

            {/* <section className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="font-semibold text-white mb-3">II) Verdadero / Falso</h3>
              <div className="space-y-3">
                {vf.map((q) => {
                  const answered = vfRes[q.id];
                  const correct = isVfCorrect(q);
                  const isFalseStatement = q.correct === "F";
                  return (
                    <div key={q.id} className="p-3 rounded-md bg-white/6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="text-white/90">{q.text}</div>
                        <div className="flex gap-2">
                          <button className={`px-3 py-1 rounded ${answered === "V" ? "bg-white/10" : "bg-transparent"} border border-white/20 text-white/90`} onClick={() => handleVfChange(q.id, "V")}>V</button>
                          <button className={`px-3 py-1 rounded ${answered === "F" ? "bg-white/10" : "bg-transparent"} border border-white/20 text-white/90`} onClick={() => handleVfChange(q.id, "F")}>F</button>
                        </div>
                      </div>

                      {answered && (
                        <div className="mt-2 text-sm">
                          {correct ? (
                            <span className="bg-green-100 text-green-800 font-semibold px-3 py-1.5 rounded-lg border border-green-200 flex items-center gap-1">✅ Correcto</span>
                          ) : (
                            <span className="bg-red-100 text-red-800 font-semibold px-3 py-1.5 rounded-lg border border-red-200 flex items-center gap-1">❌ Incorrecto</span>
                          )}
                        </div>
                      )}

                      {// Mostrar justificación SOLO si la afirmación es FALSA y el usuario respondió correctamente (es decir eligió F) 
                      }
                      {isFalseStatement && correct && q.justification && (
                        <details open className="mt-3 bg-white/6 p-3 rounded">
                          <summary className="cursor-pointer text-sm font-medium text-white/90">Justificación (ver)</summary>
                          <div className="mt-2 text-sm text-white/80">{q.justification}</div>
                        </details>
                      )}
                    </div>
                  );
                })}
              </div>
            </section> */}

            <section className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="font-semibold text-white mb-3">III) Marca la respuesta correcta</h3>
              <div className="space-y-3">
                {mc.map((q) => {
                  const correct = isMcCorrect(q);
                  return (
                    <div key={q.id} className="p-3 rounded-md bg-white/6">
                      <div className="text-white/90 mb-2">{q.text}</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {Object.entries(q.options).map(([key, opt]) => (
                          <label key={key} className={`p-2 rounded border border-white/10 cursor-pointer flex items-center gap-3 ${mcRes[q.id] === key ? "bg-white/10" : "bg-transparent"}`}>
                            <input type="radio" name={q.id} checked={mcRes[q.id] === key} onChange={() => handleMcChange(q.id, key)} className="accent-cyan-400" />
                            <div className="text-white/90">{key}) {opt}</div>
                          </label>
                        ))}
                      </div>
                      {mcRes[q.id] && (
                        <div className="mt-2 text-sm">{correct ? <span className="bg-green-100 text-green-800 font-semibold px-3 py-1.5 rounded-lg border border-green-200 flex items-center gap-1">✅ Correcto</span> : <span className="bg-red-100 text-red-800 font-semibold px-3 py-1.5 rounded-lg border border-red-200 flex items-center gap-1">❌ Incorrecto</span>}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* <section className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="font-semibold text-white mb-3">Aplicando IA en la vida cotidiana (respuestas abiertas)</h3>
              <div className="space-y-3">
                {aplicando.map((q) => (
                  <div key={q.id} className="p-3 rounded-md bg-white/6">
                    <div className="text-white/90 mb-2">{q.label}</div>
                    <textarea value={apRes[q.id]} onChange={(e) => handleApChange(q.id, e.target.value)} rows={4} className="w-full p-3 rounded-md bg-white/5 border border-white/20 text-black" placeholder="Escribe tu respuesta aquí..." />
                  </div>
                ))}
                <p className="text-sm text-white/70">En esta sección no hay evaluación automática.</p>
              </div>
            </section> */}

            <div className="flex gap-3 justify-between items-center">
              <div className="text-white/80">
                <strong>Correctos:</strong> {totalCorrect().compCorrect} completar • {totalCorrect().vfCorrect} V/F • {totalCorrect().mcCorrect} múltiple
              </div>
              <div className="flex gap-2">
                <button onClick={() => window.location.reload()} className="px-4 py-2 rounded bg-white/6 text-white">Reiniciar</button>
                <button
                  onClick={() => {
                    // simple export: descargar respuestas como JSON
                    const payload = { name, completar: compRes, vf: vfRes, multiple: mcRes, aplicando: apRes };
                    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `${name || "respuestas"}_retroalimentacion_ia.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-4 py-2 rounded bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-medium"
                >
                  Descargar respuestas (JSON)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
