import { createContext, useContext, useState, type ReactNode } from "react";

/* =============================================================================
 * RAMPA DEL 04 — el Provider propio, pieza a pieza · bloque 14
 *
 * 📌 RECORDATORIO — del drill 5 del 03: un Provider propio guarda la lista con
 * useState, la cambia con una función que arma la lista nueva desde la de antes,
 * reparte las dos cosas en el value y pinta {children} dentro del contexto.
 *
 * 🎯 OBJETIVOS
 * · Arreglar cada pieza de un Provider propio por separado, con el resto ya escrito.
 * · Reconocer por el síntoma qué pieza falla.
 * · Llegar a los drills 1–3 del 04 sabiendo armarlas todas juntas.
 *
 * 🟢 CONTEXTO — Tu CartProvider de Sport Mindset tiene estas mismas piezas
 * (CartContext.jsx, l.2, 5, 8 y 37-39), y tu useCart lo lee (useCart.js, l.4). Aquí
 * cada peldaño trae el Provider casi entero, con una sola pieza rota.
 *
 * 🗺️ MAPA
 * BLOQUE A · el Provider por dentro → peldaños 1–6
 * BLOQUE B · el contexto y su hook → peldaños 7–8
 * BLOQUE C · dónde va el Provider y quién lo lee → peldaños 9–10
 *
 * ▸ 10 peldaños en orden. Prohibidos el tipo any, as, el ! de «confía en mí» (x!) y
 * los eslint-disable.
 * pnpm test:run src/exercises/14-context-refs/exercise-04-rampa.test.tsx
 * pnpm typecheck · pnpm lint
 *
 * Los starters están rotos a propósito, y dos pasan el test con el fallo dentro:
 * ejecuta los tres comandos. Contesta cada ¿Por qué? en la línea libre de debajo.
 * Pistas: exercise-04-rampa.pistas.md. Peldaños 1–10: banco, pestaña 14.
 * ============================================================================= */

// Objeto ValorMarcadas: Sólo acepta un array de strings y una función que recibe un string y no devuelve nada.
type ValorMarcadas = {
  marcadas: string[];
  alternar: (opcion: string) => void;
};

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ BLOQUE A — el Provider por dentro
 *
 * 🗣️ LAS PIEZAS
 * useState    → guarda la lista entre renders; su setter la cambia y repinta.
 * alternar    → arma la lista nueva a partir de la de antes, sin tocarla.
 * value       → lo que recibe todo el que lee el contexto.
 * {children}  → lo que escribes entre las etiquetas del Provider.
 *
 * 🧠 ANALOGÍA — el Provider es el router de la casa: useState es lo que guarda, el
 * value es la señal que emite, {children} son las habitaciones que cubre, y useTallas
 * es conectarse.
 * ───────────────────────────────────────────────────────────────────────────── */

/* Los peldaños 1–6 comparten este contexto, su hook y quien lo lee: todo esto ya está
 * bien. Cada peldaño tiene su propio Provider, que se usa así:
 * <CascoProvider><SelectorDeTallas /></CascoProvider>
 * Con el Provider bien, el resumen empieza en «Tallas: ninguna», y cada botón marca su
 * talla o la desmarca si ya estaba. */

// TallasContext: Se inicia en null, y sólo acepta el objeto ValorMarcadas.
const TallasContext = createContext<ValorMarcadas | null>(null);

// Función useTallas: Llama a useContext con TallasContext.
// Si el valor es null, lanza un error.
// Si el valor existe, lo devuelve.
function useTallas(): ValorMarcadas {
  const valor = useContext(TallasContext);
  if (valor === null) {
    throw new Error("useTallas debe usarse dentro de un Provider de tallas");
  }
  return valor;
}

// Como ya sabemos que el objeto existe, lo podemos desestructurar y usar sus propiedades.
// Función que devuelve un párrafo con las tallas marcadas, o «ninguna» si no hay ninguna.
function ResumenDeTallas() {
  const { marcadas } = useTallas();
  return <p>Tallas: {marcadas.length === 0 ? "ninguna" : marcadas.join(", ")}</p>;
}

// Botón que recibe una talla, y la marca o desmarca al pulsarlo.
function BotonDeTalla({ talla }: { talla: string }) {
  const { marcadas, alternar } = useTallas();
  return (
    <button type="button" aria-pressed={marcadas.includes(talla)} onClick={() => alternar(talla)}>
      {talla}
    </button>
  );
}

// Componente de montaje que pinta el resumen y los tres botones de talla. La talla se le pasa al botón como prop, y el resumen la lee del contexto.
export function SelectorDeTallas() {
  return (
    <div>
      <ResumenDeTallas />
      <BotonDeTalla talla="S" />
      <BotonDeTalla talla="M" />
      <BotonDeTalla talla="L" />
    </div>
  );
}

/* 1) CascoProvider — la ficha del casco reparte las tallas marcadas a lo que envuelve.
 * Ahora la ficha revienta con el error de useTallas.
 * ¿Por qué? En el starter, SelectorDeTallas está escrito entre las etiquetas de
 * CascoProvider. ¿Por qué useTallas no encuentra ningún Provider?
 * El Provider no es capáz de brindar el contexto al children porque se cierra en sí mismo, no está envolviendo a los children. El return debería ser:
 * return (
 *   <TallasContext.Provider value={{ marcadas, alternar }}>
 *     {children}
 *   </TallasContext.Provider>
 * );
 */

// Función que recibe como prop una etiqueta HTML como children, y la pinta dentro de un TallasContext.Provider con el valor del estado y la función alternar.
export function CascoProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de marcadas como un array vacío de strings.
  const [marcadas, setMarcadas] = useState<string[]>([]);

  // Función que recibe una talla y la marca o desmarca según si ya estaba marcada o no.
  const alternar = (talla: string) =>
    setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));

  // Retornamos el Provider con el valor del estado y la función alternar, y pintamos los children dentro de él.
  return (
    <>
      <TallasContext value={{ marcadas, alternar }}>{children}</TallasContext>
    </>
  );
}

/* 2) JerseyProvider — la ficha del jersey, con una línea que pinta el propio Provider.
 * Ahora pulsas una talla: esa línea cuenta, pero el resumen sigue en «Tallas: ninguna».
 * ¿Por qué? En el starter, la lista del useState sí cambia. ¿Por qué no les llega a
 * ResumenDeTallas ni a los botones?
 * Con el starter, value recibía marcadas: []. Esto hacía que el contexto siempre tuviera un array vacío, y no se actualizaba al cambiar el estado.
 */

// Función que recibe como prop una etiqueta HTML como children, y la pinta dentro de un TallasContext.Provider con el valor del estado y la función alternar.
// Además, pinta un párrafo con el número de tallas marcadas.
export function JerseyProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de marcadas como un array vacío de strings.
  const [marcadas, setMarcadas] = useState<string[]>([]);

  // Paso a paso de alternar:
  // 1. Recibe una talla como string.
  // 2. Llama a setMarcadas con una función que recibe el estado anterior.
  // 3. Si la talla ya estaba marcada, devuelve un nuevo array sin esa talla.
  // 4. Si la talla no estaba marcada, devuelve un nuevo array con esa talla añadida.
  const alternar = (talla: string) =>
    setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));

  // Retornamos el Provider con el valor del estado y la función alternar, y pintamos los children dentro de él.
  return (
    <TallasContext value={{ marcadas, alternar }}>
      <p>En el Provider: {marcadas.length}</p>
      {children}
    </TallasContext>
  );
}

/* 3) GuantesProvider — la ficha de los guantes. Ahora pulsas una talla y no cambia
 * nada.
 * ¿Por qué? En el starter, alternar sí cambia marcadas. ¿Por qué React no repinta?
 * Porque no había manejo de estado con useState, y React no sabe que tiene que repintar. El estado debe ser manejado con useState para que React sepa cuándo repintar.
 */
export function GuantesProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de marcadas como un array vacío de strings.
  const [marcadas, setMarcadas] = useState<string[]>([]);

  const alternar = (talla: string) => {
    setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));
  };

  return <TallasContext value={{ marcadas, alternar }}>{children}</TallasContext>;
}

/* 4) CulotteProvider — la ficha del culotte. Su useState arranca como el de tu
 * CartProvider (CartContext.jsx, l.5).
 * ¿Por qué? En el starter, ¿qué cree TypeScript que cabe en la lista?
 * Con el starter, TypeScript cree que en la lista no cabe nada (never[]), porque useState([]) no le dice qué va a guardar. Por eso hay que tipar el estado como string[] para que TypeScript sepa que sólo puede contener strings.
 */
export function CulotteProvider({ children }: { children: ReactNode }) {
  const [marcadas, setMarcadas] = useState<string[]>([]);

  const alternar = (talla: string) => {
    setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));
  };

  return <TallasContext value={{ marcadas, alternar }}>{children}</TallasContext>;
}

/* 5) CalcetinesProvider — la ficha de los calcetines. Ahora una talla se marca, pero
 * pulsarla otra vez la repite en el resumen en vez de quitarla.
 * ¿Por qué? En el starter, ¿qué mira alternar antes de armar la lista nueva?
 * Con el starter sólo mira si la talla está en la lista, pero no la quita si ya estaba.
 * Por eso se repite en el resumen.
 * Hay que filtrar la lista para quitar la talla si ya estaba marcada.
 */
export function CalcetinesProvider({ children }: { children: ReactNode }) {
  const [marcadas, setMarcadas] = useState<string[]>([]);

  const alternar = (talla: string) => {
    setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));
  };

  return <TallasContext value={{ marcadas, alternar }}>{children}</TallasContext>;
}

/* 6) ZapatillasProvider — la ficha de las zapatillas. Ahora pulsas una talla que no
 * estaba y el resumen no cambia.
 * ¿Por qué? En el starter, cuando la talla no estaba, ¿qué lista recibe setMarcadas?
 * Con el starter, cuando la talla no estaba, push la metía en la lista, pero setMarcadas recibía la misma lista.
 * React no se enteraba del cambio, por eso el resumen no cambiaba.
 * Hay que devolver un nuevo array con la talla añadida.
 */

// Función que recibe como prop una etiqueta HTML como children, y la pinta dentro de un TallasContext.Provider con el valor del estado y la función alternar.
export function ZapatillasProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de marcadas como un array vacío de strings.
  const [marcadas, setMarcadas] = useState<string[]>([]);

  // Paso a paso de alternar:
  // 1. Recibe una talla como string.
  // 2. Llama a setMarcadas con una función que recibe el estado anterior.
  // 3. Si la talla ya estaba marcada, devuelve un nuevo array sin esa talla.
  // 4. Si la talla no estaba marcada, devuelve un nuevo array con esa talla añadida.
  // const alternar = (talla: string) => {
  // setMarcadas((antes) => {
  // if (antes.includes(talla)) {
  // return antes.filter((t) => t !== talla);
  // }
  // return [...antes, talla];
  // });
  // };

  // Starter:
  const alternar = (talla: string) => {
    setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));
  };

  return <TallasContext value={{ marcadas, alternar }}>{children}</TallasContext>;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ BLOQUE B — el contexto y su hook
 *
 * Aquí los Providers ya están bien. Lo que falla es el molde del contexto o el hook
 * que lo lee.
 * ───────────────────────────────────────────────────────────────────────────── */

// type ValorMarcadas = { marcadas: string[]; alternar: (opcion: string) => void };

/* 7) ColoresContext — el filtro de colores del catálogo. Su Provider, su hook y quien
 * lo lee ya están bien.
 * ¿Por qué? En el starter, ¿qué es lo único que TypeScript deja guardar en
 * ColoresContext?
 * El único valor que dejaba guardar TypeScript en ColoresContext era null, porque no estaba tipado. Por eso el hook no podía leer el valor del contexto y lanzaba un error.
 */

// Iniciamos el contexto de ColoresContext con null, y sólo acepta el objeto ValorMarcadas.
const ColoresContext = createContext<ValorMarcadas | null>(null);

// Función useColores: Llama a useContext con ColoresContext.
// Si el valor es null, lanza un error.
// Si el valor existe, lo devuelve.
function useColores(): ValorMarcadas {
  const valor = useContext(ColoresContext);
  if (valor === null) throw new Error("useColores debe usarse dentro de <ColoresProvider>");
  return valor;
}

// Función que recibe como prop una etiqueta HTML como children, y la pinta dentro de un ColoresContext.Provider con el valor del estado y la función alternar.
function ColoresProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de marcadas como un array vacío de strings.
  const [marcadas, setMarcadas] = useState<string[]>([]);

  // Paso a paso de alternar:
  // 1. Recibe un color como string.
  // 2. Llama a setMarcadas con una función que recibe el estado anterior.
  // 3. Si el color ya estaba marcado, devuelve un nuevo array sin ese color.
  // 4. Si el color no estaba marcado, devuelve un nuevo array con ese color añadido.
  const alternar = (color: string) =>
    setMarcadas((antes) => (antes.includes(color) ? antes.filter((c) => c !== color) : [...antes, color]));

  return <ColoresContext value={{ marcadas, alternar }}>{children}</ColoresContext>;
}

// Función que devuelve un párrafo con los colores marcados, o «ninguno» si no hay ninguno.
function ResumenDeColores() {
  const { marcadas } = useColores();
  return <p>Colores: {marcadas.length === 0 ? "ninguno" : marcadas.join(", ")}</p>;
}

function BotonDeColor({ color }: { color: string }) {
  const { marcadas, alternar } = useColores();
  return (
    <button type="button" aria-pressed={marcadas.includes(color)} onClick={() => alternar(color)}>
      {color}
    </button>
  );
}

export function FiltroDeColores() {
  return (
    <ColoresProvider>
      <ResumenDeColores />
      <BotonDeColor color="Negro" />
      <BotonDeColor color="Rojo" />
    </ColoresProvider>
  );
}

/* 8) useFavoritos — tu FavoritosProvider del 03, con modelos de bici. Fuera de un
 * Provider, useFavoritos tiene que lanzar «useFavoritos debe usarse dentro de
 * <FavoritosProvider>». Ahora es tu useCart de Sport Mindset (useCart.js, l.4).
 * ¿Por qué? En el starter, ¿qué devuelve useFavoritos cuando no hay ningún Provider
 * encima?
 * El hook sacaba el valor, pero dejaba pasar null. Fuera del Provider, ContadorDeFavoritos reventaba con «Cannot destructure property 'marcadas'», que no dice qué falta.
 */
const FavoritosContext = createContext<ValorMarcadas | null>(null);

function useFavoritos(): ValorMarcadas {
  const valor = useContext(FavoritosContext);
  if (valor === null) {
    throw new Error("useFavoritos debe usarse dentro de <FavoritosProvider>");
  }
  return valor;
}

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [marcadas, setMarcadas] = useState<string[]>([]);

  const alternar = (modelo: string) =>
    setMarcadas((antes) => (antes.includes(modelo) ? antes.filter((m) => m !== modelo) : [...antes, modelo]));

  return <FavoritosContext value={{ marcadas, alternar }}>{children}</FavoritosContext>;
}

export function ContadorDeFavoritos() {
  const { marcadas } = useFavoritos();
  return <p>Favoritos: {marcadas.length}</p>;
}

export function BotonFavorito({ modelo }: { modelo: string }) {
  const { marcadas, alternar } = useFavoritos();
  return (
    <button type="button" onClick={() => alternar(modelo)}>
      {marcadas.includes(modelo) ? `Quitar ${modelo}` : `Guardar ${modelo}`}
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ BLOQUE C — dónde va el Provider y quién lo lee
 *
 * Los dos usan el FavoritosProvider, el contador y los botones del 8. Lo que falla
 * está fuera del Provider.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 9) TiendaConFavoritos — la cabecera cuenta los favoritos que guardas en el catálogo.
 * Ahora el botón pasa a «Quitar Ruta», pero la cabecera se queda en «Favoritos: 0».
 * ¿Por qué? En el starter, ¿de dónde saca su lista ContadorDeFavoritos, y de dónde
 * los botones?
 * El problema es que ContadorDeFavoritos y los botones están en Providers distintos.
 * ContadorDeFavoritos está en un Provider que no comparte estado con los botones, por eso no se actualiza al cambiar la lista de favoritos.
 */
export function TiendaConFavoritos() {
  return (
    <div>
      <FavoritosProvider>
        <header>
          <ContadorDeFavoritos />
        </header>
        <main>
          <BotonFavorito modelo="Ruta" />
          <BotonFavorito modelo="Gravel" />
        </main>
      </FavoritosProvider>
    </div>
  );
}

/* 10) MenuDeFavoritos — el menú dice cuántos favoritos llevas. Ahora se queda en
 * «Favoritos: 0», aunque los botones de al lado sí cambian.
 * ¿Por qué? En el starter, cuando cambia la lista del Provider, ¿qué pasa con
 * cuantos?
 * El problema es que cuantos se inicializa con el valor de marcadas.length en el primer render, y no se actualiza cuando marcadas cambia.
 * Por eso el menú no refleja los cambios en la lista de favoritos. Para solucionarlo, hay que eliminar el useState y usar directamente marcadas.length en el render.
 */
function MenuDeFavoritos() {
  const { marcadas } = useFavoritos();
  const cuantos = marcadas.length;
  return <p>Favoritos: {cuantos}</p>;
}

export function PaginaDeFavoritos() {
  return (
    <FavoritosProvider>
      <MenuDeFavoritos />
      <BotonFavorito modelo="Ruta" />
      <BotonFavorito modelo="Gravel" />
    </FavoritosProvider>
  );
}
