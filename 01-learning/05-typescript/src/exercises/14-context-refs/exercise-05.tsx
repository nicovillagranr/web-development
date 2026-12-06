import { useEffect, useRef, useState } from "react";

/* =============================================================================
 * EJERCICIO 05 — el ref como caja: un valor que sobrevive sin repintar · bloque 14
 *
 * 📌 RECORDATORIO — de la 12: useRef también guarda nodos del DOM, y su .current
 * vale null hasta que el nodo existe. Aquí la caja no guarda un nodo: guarda lo que
 * tú le pongas.
 *
 * 🎯 OBJETIVOS
 * · Tipar la caja con lo que va a guardar.
 * · Guardar entre renders lo que no se pinta: un id de temporizador, la última función.
 * · Distinguir lo que va en un ref de lo que va en un useState.
 *
 * 🟢 CONTEXTO — Tu WizardModal de Smart-Cooler guarda en handleNextRef la última
 * versión de handleNext, para que el Enter la llame sin volver a registrar el
 * listener (WizardModal.jsx, l.23, 49-51 y 67). En JavaScript, useRef(null) basta;
 * en TypeScript, la caja necesita saber qué va a guardar.
 *
 * 🗺️ MAPA
 * TEORÍA 1 · la caja que sobrevive a los renders → drills 1–3
 * TEORÍA 2 · la caja con la última función → drill 4
 * ARMARLO TÚ → drill 5
 *
 * ▸ 5 drills en orden. Prohibidos el tipo any, as, el ! de «confía en mí» (x!) y
 * los eslint-disable.
 * pnpm test:run src/exercises/14-context-refs/exercise-05.test.tsx
 * pnpm typecheck · pnpm lint
 *
 * Los starters están rotos a propósito, y uno pasa el test con el fallo dentro:
 * ejecuta los tres comandos. Contesta cada ¿Por qué? en la línea libre de debajo.
 * Pistas: exercise-05.pistas.md. Drills 1–5: banco, pestaña 14.
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 1 — la caja que sobrevive a los renders
 *
 * DEFINICIÓN
 * useRef da una caja con un solo cajón, .current, que React guarda entre renders.
 * Cambiar lo que hay dentro no repinta. Una variable con let, en cambio, nace de
 * nuevo en cada render, y lo que guardaste en ella se pierde.
 *
 * SINTAXIS
 * const espera = useRef<number | null>(null); // lo que puede guardar, y con qué empieza
 * espera.current = window.setTimeout(avisar, 500); // guardar: no repinta
 * if (espera.current !== null) window.clearTimeout(espera.current); // leer
 *
 * 🧠 ANALOGÍA — la taquilla del gimnasio: lo que dejas sigue ahí la próxima vez que
 * vuelves, y meter o sacar algo no le avisa a nadie. El let es el bolsillo del
 * pantalón: en cada render, ropa limpia.
 *
 * 🗣️ LAS PIEZAS
 * useRef<T>(inicial) → la caja; T es lo que puede guardar.
 * .current           → el cajón: se lee y se cambia sin repintar.
 * useState           → lo que se pinta: cambiarlo sí repinta.
 *
 * ⚠️ TRAMPA — pintar ref.current: cambiarlo no le avisa a React, así que la pantalla
 * se queda con lo de antes.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 1) EnvioSinRepetir — manda el texto con enviar, pero no dos veces seguidas el
 * mismo: ultimo guarda el último que se mandó. Al ejecutar ya funciona.
 * ¿Por qué? En el starter, ¿qué puede guardar la caja que crea useRef(null)?
 *
 */
export function EnvioSinRepetir({ enviar }: { enviar: (texto: string) => void }) {
  const [texto, setTexto] = useState("");
  const ultimo = useRef(null);

  function alEnviar() {
    if (texto === ultimo.current) return;
    ultimo.current = texto;
    enviar(texto);
  }

  return (
    <div>
      <input aria-label="Mensaje" value={texto} onChange={(evento) => setTexto(evento.target.value)} />
      <button type="button" onClick={alEnviar}>
        Enviar
      </button>
    </div>
  );
}

/* 2) BuscadorConEspera — busca medio segundo después de la última tecla, y una sola
 * vez aunque escribas rápido: cada tecla cancela la espera anterior. Ahora busca una
 * vez por cada tecla.
 * ¿Por qué? En el starter, cuando llega la segunda tecla, ¿qué hay en espera?
 *
 */
export function BuscadorConEspera({ buscar }: { buscar: (texto: string) => void }) {
  const [texto, setTexto] = useState("");
  let espera: number | null = null;

  function alEscribir(nuevo: string) {
    setTexto(nuevo);
    if (espera !== null) window.clearTimeout(espera);
    espera = window.setTimeout(() => buscar(nuevo), 500);
  }

  return <input aria-label="Buscar" value={texto} onChange={(evento) => alEscribir(evento.target.value)} />;
}

/* 3) ContadorDeAperturas — «Aperturas: 0», y cada vez que pulsas «Abrir puerta», sube
 * uno. Ahora se queda en 0, aunque la caja sí cuenta.
 * ¿Por qué? En el starter, ¿qué hace React cuando cambia aperturas.current?
 *
 */
export function ContadorDeAperturas() {
  const aperturas = useRef(0);

  return (
    <div>
      <p>Aperturas: {aperturas.current}</p>
      <button
        type="button"
        onClick={() => {
          aperturas.current += 1;
        }}
      >
        Abrir puerta
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 2 — la caja con la última función
 *
 * DEFINICIÓN
 * Un listener que se registra una sola vez, con [], se queda con las funciones del
 * primer render, y con el estado de ese render. Si después de cada render guardas la
 * función nueva en un ref, y el listener llama a la del ref, siempre llama a la última.
 *
 * SINTAXIS
 * const avisarRef = useRef(avisar); // su tipo sale de avisar
 * useEffect(() => {
 *   avisarRef.current = avisar; // sin deps: corre después de cada render
 * });
 * useEffect(() => {
 *   const alPulsar = () => avisarRef.current();
 *   window.addEventListener("keydown", alPulsar);
 *   return () => window.removeEventListener("keydown", alPulsar);
 * }, []);
 *
 * 🧠 ANALOGÍA — el cartel de «Llame a recepción» se pega una vez, y quien contesta
 * cambia con cada turno. El listener es el cartel; avisarRef.current, quien contesta.
 *
 * 🗣️ LAS PIEZAS
 * useRef(avisar)     → la caja empieza con la función del primer render.
 * useEffect sin deps → corre después de cada render.
 *
 * ⚠️ TRAMPA — meter la función en las deps también la pone al día, pero quita y
 * vuelve a poner el listener en cada render: es lo que tu WizardModal evita.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 4) AsistenteDeAlta — el paso 1 de tu WizardModal: escribes el nombre del producto,
 * y Enter pasa al paso 2, pero solo si el nombre no está vacío. El listener del
 * Enter se registra una sola vez. Ahora, aunque escribas, Enter no avanza.
 * ¿Por qué? En el starter, ¿qué nombre ve avanzar cuando la llama el listener?
 *
 */
export function AsistenteDeAlta() {
  const [paso, setPaso] = useState(1);
  const [nombre, setNombre] = useState("");

  function avanzar() {
    if (nombre.trim() === "") return;
    setPaso(2);
  }

  useEffect(() => {
    const alPulsar = (evento: KeyboardEvent) => {
      if (evento.key === "Enter") avanzar();
    };
    window.addEventListener("keydown", alPulsar);
    return () => window.removeEventListener("keydown", alPulsar);
  }, []);

  return (
    <div>
      <p>Paso {paso}</p>
      <input
        aria-label="Nombre del producto"
        value={nombre}
        onChange={(evento) => setNombre(evento.target.value)}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ARMARLO TÚ — la alarma de la puerta de tu nevera
 * ───────────────────────────────────────────────────────────────────────────── */

/* 5) PuertaAbierta — arranca en «Abierta: 0 s». «Abrir» cuenta un segundo cada
 * segundo: «Abierta: 1 s», «Abierta: 2 s»… Pulsarlo con la puerta ya abierta no
 * cambia nada. «Cerrar» para la cuenta y la deja en el último número. Si el
 * componente desaparece con la puerta abierta, la cuenta también para.
 * ¿Por qué? Con tu arreglo, ¿qué guardas en un ref y qué en un useState, y por qué
 * cada cosa en su sitio?
 *
 */
export function PuertaAbierta() {
  return (
    <div>
      <p>Abierta: 0 s</p>
      <button type="button">Abrir</button>
      <button type="button">Cerrar</button>
    </div>
  );
}
