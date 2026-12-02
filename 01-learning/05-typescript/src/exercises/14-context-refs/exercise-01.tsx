import { createContext, useContext, useState } from "react";

/* =============================================================================
 * EJERCICIO 01 — el contexto: crear, proveer y leer · bloque 14
 *
 * 📌 RECORDATORIO — de la 09: un componente recibe sus datos por props. Pasar una
 * prop por componentes que no la usan, solo para que llegue a uno de más abajo, se
 * llama prop drilling: pasarla de mano en mano.
 *
 * 🎯 OBJETIVOS
 * · Crear un contexto y darle su tipo con createContext<T>.
 * · Proveer un valor con <Contexto value> y leerlo con useContext.
 * · Saber qué valor lee cada componente según dónde está el Provider.
 *
 * 🟢 CONTEXTO — Tu Store Pulse comparte el dataset con todas sus pantallas desde
 * <DatasetContext value={state}> (DatasetProvider.tsx, l.36), y tu Sport Mindset
 * comparte el carrito con <CartContext.Provider>. Los dos hacen lo mismo: que un
 * valor llegue lejos sin pasarlo de mano en mano.
 *
 * 🗺️ MAPA
 * TEORÍA 1 · crear el contexto y su tipo → drill 1
 * TEORÍA 2 · proveer y leer → drills 2–4
 * ARMARLO TÚ → drill 5
 * ESCALERA · tu drill 5, pieza a pieza → peldaños 5a–5c, debajo del 5
 *
 * ▸ 5 drills + 3 peldaños en orden. Prohibidos el tipo any, as, el ! de «confía en
 * mí» (x!) y los eslint-disable.
 * pnpm test:run src/exercises/14-context-refs/exercise-01.test.tsx
 * pnpm typecheck · pnpm lint
 *
 * Los starters están rotos a propósito, y uno pasa el test con el fallo dentro:
 * ejecuta los tres comandos. Contesta cada ¿Por qué? en la línea libre de debajo.
 * Pistas: exercise-01.pistas.md. Drills 1–5 y la escalera: banco, pestaña 14.
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 1 — crear el contexto y su tipo
 *
 * DEFINICIÓN
 * createContext crea un contexto: un canal por el que un valor llega a cualquier
 * componente de más abajo sin pasar por props. Recibe el valor por defecto, el que
 * lee quien no tenga un Provider encima. TypeScript saca el tipo del contexto de
 * ese valor, salvo que se lo digas tú entre <>.
 *
 * SINTAXIS
 * type Moneda = "CLP" | "USD";
 * const MonedaContext = createContext<Moneda>("CLP"); // fuera de los componentes
 *
 * Ejemplos:
 * createContext("CLP")         → Context<string>: vale cualquier texto
 * createContext<Moneda>("CLP") → Context<Moneda>: solo "CLP" o "USD"
 * createContext<Moneda>("EUR") → error: "EUR" no es una Moneda
 *
 * 🧠 ANALOGÍA — el contexto es una radio. El Provider es la emisora y useContext
 * es el receptor: cualquier receptor dentro del alcance de la emisora la sintoniza.
 * Sin emisora cerca, el receptor oye la señal de fábrica, el valor por defecto.
 *
 * 🗣️ LAS PIEZAS
 * createContext → crea el contexto. Va fuera de los componentes, una sola vez.
 * Context<T>    → el tipo de lo que devuelve: un contexto que lleva un T.
 *
 * ⚠️ TRAMPA — sin <T>, TypeScript ensancha el valor por defecto: de "CLP" saca
 * string, no Moneda. El contexto acepta cualquier texto, y quien lo lee recibe un
 * string.
 * ───────────────────────────────────────────────────────────────────────────── */

// Creamos el type tema que sólo va a manejar 2 tipos de string, claro y oscuro. Esto nos permite tener un control más estricto de los valores que puede tomar el tema.
type Tema = "claro" | "oscuro";

// Creamos un objeto FONDO que mapea cada tema a su color de fondo correspondiente. Usamos Record<Tema, string> para asegurarnos de que solo se puedan usar los valores definidos en el tipo Tema como claves.
const FONDO: Record<Tema, string> = { claro: "#ffffff", oscuro: "#1d1d1f" };

/* 1) TemaContext — el contexto del tema de la página: "claro" u "oscuro", y "claro"
 * si nadie lo provee. Fondo lo lee y pinta el color de ese tema.
 * ¿Por qué? En el starter, ¿qué tipo saca TypeScript para el tema que lee Fondo?
 * El error que tenía el starter era que TemaContext  no infería el tipo Tema, sino string. Por eso Fondo no podía usarlo como índice de FONDO.
 */

// Creamos el contexto TemaContext con un valor por defecto de "claro". Usamos createContext<Tema> para asegurarnos de que el contexto solo pueda tener los valores definidos en el tipo Tema.
export const TemaContext = createContext<Tema>("claro");

export function Fondo() {
  const tema = useContext(TemaContext);
  return (
    <div
      // data-tema es un atributo personalizado que podemos usar para aplicar estilos específicos según el tema.
      // Esto nos permite cambiar el estilo del componente sin necesidad de pasar props adicionales.
      data-tema={tema}
      style={{ background: FONDO[tema], color: tema === "claro" ? "#000000" : "#ffffff" }}
    >
      Tema {tema}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 2 — proveer y leer
 *
 * DEFINICIÓN
 * <MonedaContext value={…}> provee un valor a todo lo que va entre sus etiquetas,
 * por muy abajo que esté. useContext(MonedaContext) lo lee: sube por el árbol desde
 * el componente que lo llama y se queda con el Provider más cercano por encima. Si
 * no encuentra ninguno, devuelve el valor por defecto. Cuando el value cambia, React
 * vuelve a pintar a todos los que lo leen.
 *
 * SINTAXIS
 * function Precio() {
 *   const moneda = useContext(MonedaContext); // como todo hook, arriba del componente
 *   return <p>1.990 {moneda}</p>;
 * }
 *
 * <MonedaContext value="USD">
 *   <Carrito />  // el Precio que hay dentro de Carrito lee "USD"
 * </MonedaContext>
 * <Precio />     // fuera: lee "CLP", el valor por defecto
 *
 * 🧠 ANALOGÍA — la emisora solo llega a los receptores que están dentro de su
 * alcance. Un receptor que está fuera no la oye, aunque esté justo al lado.
 *
 * 🗣️ LAS PIEZAS
 * <MonedaContext value> → el Provider, en React 19. Antes se escribía
 *                         <MonedaContext.Provider value>, como en tu CartContext.
 * useContext            → el hook que lo lee.
 * value                 → lo que provee: el valor entero, de una vez.
 *
 * ⚠️ TRAMPA — el valor por defecto no rellena lo que le falte al value. Si el
 * contexto lleva un objeto, el Provider tiene que dar el objeto entero: lo que no
 * ponga, no está.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 2) AppConUsuario — la cabecera saluda a nombre y el menú dice de quién es la
 * cuenta. Los dos leen UsuarioContext. Ahora la cabecera saluda a «Invitado».
 * ¿Por qué? En el starter, ¿qué Provider encuentra Saludo al subir por el árbol?
 * Con el starter, Saludo no encuentra ningún Provider por encima, así que lee el valor por defecto del contexto, que es "Invitado". Por eso la cabecera saluda a «Invitado» en lugar de al nombre proporcionado.
 * Para proporcionar el nombre correcto, necesitamos envolver Saludo y MenuDeCuenta con el Provider de UsuarioContext y pasarle el valor del nombre como prop.
 */

// Creamos UsuarioContext con un valor por defecto de "Invitado". Esto permite que cualquier componente que use este contexto y no tenga un Provider por encima reciba "Invitado" como valor.
export const UsuarioContext = createContext("Invitado");

// Saludo es un componente TSX que usa el contexto UsuarioContext para obtener el nombre del usuario y mostrar un saludo personalizado. Nos evitamos las props.
function Saludo() {
  const nombre = useContext(UsuarioContext);
  return <p>Hola, {nombre}</p>;
}

function MenuDeCuenta() {
  const nombre = useContext(UsuarioContext);
  return <p>Cuenta de {nombre}</p>;
}

export function AppConUsuario({ nombre }: { nombre: string }) {
  return (
    <UsuarioContext value={nombre}>
      <header>
        <Saludo />
      </header>
      <aside>
        <MenuDeCuenta />
      </aside>
    </UsuarioContext>
  );
}

/* 3) AppDeAdmin — la insignia dice «Nico · admin». Ahora dice «Nico ·» y se queda
 * sin rol.
 * ¿Por qué? En el starter, ¿qué objeto lee Insignia?
 * Con el starter, SesionContext no estaba pasando el objeto completo con nombre y rol, sino solo el nombre. Por eso Insignia no podía acceder al rol y se quedaba vacío. Para solucionarlo, necesitamos asegurarnos de que el Provider de SesionContext pase un objeto completo con ambos campos.
 */

// Creamos el tipo Sesion que define la estructura del objeto que se usará en el contexto.
// Esto asegura que cualquier valor proporcionado al contexto tenga un nombre y un rol válido.
type Sesion = { nombre: string; rol: "admin" | "visita" };

// Creamos SesionContext con dos valores por defecto: nombre como "Invitado" y rol como "visita".
// Esto permite que cualquier componente que use este contexto y no tenga un Provider por encima reciba este objeto como valor.
export const SesionContext = createContext<Sesion>({ nombre: "Invitado", rol: "visita" });

// Componente TSX que usa el contexto SesionContext para obtener el nombre y el rol del usuario y mostrarlo en una insignia. Nos evitamos las props
function Insignia() {
  const { nombre, rol } = useContext(SesionContext);
  return (
    <p>
      {nombre} · {rol}
    </p>
  );
}

// Componente TSX que envuelve Insignia con el Provider de SesionContext y le pasa un objeto con nombre y rol. Esto permite que Insignia acceda a ambos valores desde el contexto.
export function AppDeAdmin() {
  return (
    <SesionContext value={{ nombre: "Nico", rol: "admin" }}>
      <Insignia />
    </SesionContext>
  );
}

/* 4) AppConTema — el botón cambia el tema entre claro y oscuro, y Fondo lo sigue.
 * Ahora el botón cambia su texto, pero Fondo se queda en claro.
 * ¿Por qué? En el starter, ¿qué value recibe el Provider después de pulsar?
 * Con el starter, el Provider le estaba dando un valor dijo. Esto hacía que Fondo no recibiera el valor actualizado del tema y se quedara en claro. Para solucionarlo, necesitamos asegurarnos de que el Provider de TemaContext reciba el valor actualizado del tema cada vez que se haga clic en el botón.
 */
export function AppConTema() {
  // Seteamos el estado inicial del tema como "claro".
  // El tipado de este useState asegura que solo se puedan usar los valores definidos en el tipo Tema: "claro" u "oscuro".
  const [tema, setTema] = useState<Tema>("claro");

  return (
    // Proveemos el valor del tema actual a todos los componentes hijos que estén dentro de TemaContext.
    <TemaContext value={tema}>
      <button type="button" onClick={() => setTema(tema === "claro" ? "oscuro" : "claro")}>
        Pasar a {tema === "claro" ? "oscuro" : "claro"}
      </button>
      <Fondo />
    </TemaContext>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ARMARLO TÚ — del idioma de mano en mano a un contexto
 *
 * Pagina recibe el idioma, y quien lo necesita es Enlace, dos niveles más abajo.
 * Entre los dos está Menu, que no lo usa. IdiomaContext ya está creado.
 * ───────────────────────────────────────────────────────────────────────────── */

// Creamos el tipo Idioma que define los idiomas disponibles: español ("es") e inglés ("en").
type Idioma = "es" | "en";

// INICIO es un objeto que mapea cada idioma a su correspondiente texto para el enlace de inicio. Usamos Record<Idioma, string> para asegurarnos de que solo se puedan usar los valores definidos en el tipo Idioma como claves.
const INICIO: Record<Idioma, string> = { es: "Inicio", en: "Home" };

/// Creamos IdiomaContext con un valor por defecto de "es" (español).
// Esto permite que cualquier componente que use este contexto y no tenga un Provider por encima reciba "es" como valor.
export const IdiomaContext = createContext<Idioma>("es");

/* 5) Pagina — el enlace del menú dice «Inicio» en español y «Home» en inglés,
 * según el idioma de Pagina. Ahora dice «Inicio» siempre.
 * Menu no recibe props, y Enlace tampoco.
 * ¿Por qué? Con tu arreglo, ¿qué componentes tocan el idioma, y cuál no se entera?
 * Los componentes que tocan el idioma son Pagina, que provee el valor del idioma a través del Provider de IdiomaContext, y Enlace, que lo lee usando useContext. Menu no se entera del idioma porque no tiene un Provider por encima y no está leyendo el contexto directamente. Por eso Enlace puede mostrar el texto correcto según el idioma proporcionado por Pagina.
 */
export function Enlace() {
  const idioma = useContext(IdiomaContext);
  return <a href="/">{INICIO[idioma]}</a>;
}

function Menu() {
  return (
    <ul>
      <li>
        <Enlace />
      </li>
    </ul>
  );
}

export function Pagina({ idioma }: { idioma: Idioma }) {
  return (
    <nav lang={idioma}>
      <IdiomaContext.Provider value={idioma}>
        <Menu />
      </IdiomaContext.Provider>
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ESCALERA — tu drill 5, pieza a pieza (refuerzo)
 *
 * El 5 tiene tres piezas, una por peldaño: el que lee (5a) · el de en medio (5b) ·
 * la cadena entera, con la forma de tu Smart-Cooler (5c). Al terminar, vuelve a
 * leer tu 5.
 *
 * 🧠 ANALOGÍA — la emisora llega a todas las casas de su alcance, pero solo la oye
 * quien enciende la radio. Estar dentro del alcance no basta.
 *
 * ⚠️ TRAMPA — estar dentro del Provider no le da el valor a nadie. Solo lo recibe
 * el componente que llama a useContext. Los de en medio no se enteran, y no les
 * hace falta.
 *
 * 📌 type Idioma = "es" | "en", e IdiomaContext es createContext<Idioma>("es"):
 * los dos están justo encima, en el 5.
 *
 */
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Creamos un objeto BIENVENIDA que mapea cada idioma a su correspondiente texto de bienvenida.
// Usamos Record<Idioma, string> para asegurarnos de que solo se puedan usar los valores definidos en el tipo Idioma como claves.
const BIENVENIDA: Record<Idioma, string> = { es: "Bienvenido", en: "Welcome" };

/* 5a) Bienvenida — Portada la pinta dentro de un Provider de IdiomaContext, y dice
 * «Bienvenido» en español y «Welcome» en inglés. Se quedó a medias al pasar de
 * props a contexto, y ahora dice «Bienvenido» siempre.
 * Bienvenida no recibe props. Portada ya está bien.
 * ¿Por qué? En el starter, Bienvenida está dentro de un Provider en inglés. ¿De
 * dónde saca su idioma?
 * Con el starter, Bienvenida era un componente reutilizable mal hecho, ya que es el ejemplo de ese tipo de componente que recibe prop para mostrar un mensaje.
 * Con mi arreglo Bienvenida consume el contexto IdiomaContext para obtener el idioma actual y mostrar el mensaje de bienvenida correspondiente.
 * Así el desarrollo de una App con muchos componentes así se vuelve más sencillo, ya que no hay que pasar props de mano en mano, y Bienvenida puede ser usado en cualquier parte de la App sin necesidad de recibir props.
 */

// Bienvenida es un componente TSX que usa el contexto IdiomaContext para obtener el idioma actual y mostrar un mensaje de bienvenida correspondiente.
// No recibe props, sino que depende del contexto para determinar qué mensaje mostrar.
export function Bienvenida() {
  const idioma = useContext(IdiomaContext);
  return <h2>{BIENVENIDA[idioma]}</h2>;
}

// Portada es un componente TSX que recibe el idioma como prop y lo provee a todos los componentes hijos a través del Provider de IdiomaContext.
export function Portada({ idioma }: { idioma: Idioma }) {
  return (
    <IdiomaContext value={idioma}>
      <main>
        <Bienvenida />
      </main>
    </IdiomaContext>
  );
}
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
/* Lo que dice el enlace de ayuda en cada idioma. Ya está bien. */
const AYUDA: Record<Idioma, string> = { es: "Ayuda", en: "Help" };

/* 5b) PaginaDeAyuda — el enlace de ayuda sale en el menú y en el pie: «Ayuda» en
 * español y «Help» en inglés. MenuDeAyuda lee el idioma solo para pasárselo a
 * EnlaceDeAyuda, y el enlace del pie, al que nadie se lo pasa, dice «Ayuda» siempre.
 * MenuDeAyuda y EnlaceDeAyuda no reciben props. PaginaDeAyuda ya está bien.
 * ¿Por qué? Con tu arreglo, ¿qué componentes tocan el idioma, y cuál no se entera?
 * El que no se entera es MenuDeAyuda porque no lo necesita
 *
 * Cuál es la estructura de todo el drill?
 * - PaginaDeAyuda pone el router: provee el idioma.
 * - EnlaceDeAyuda se conecta: lee el idioma con useContext.
 * - MenuDeAyuda ni pone router ni se conecta. Por eso no se entera, y como ya escribiste, no lo necesita.
 */

function EnlaceDeAyuda() {
  const idioma = useContext(IdiomaContext);
  return <a href="/ayuda">{AYUDA[idioma]}</a>;
}

function MenuDeAyuda() {
  return (
    <ul>
      <li>
        <EnlaceDeAyuda />
      </li>
    </ul>
  );
}

export function PaginaDeAyuda({ idioma }: { idioma: Idioma }) {
  return (
    <IdiomaContext value={idioma}>
      <nav>
        <MenuDeAyuda />
      </nav>
      <footer>
        <EnlaceDeAyuda />
      </footer>
    </IdiomaContext>
  );
}
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

/* 💡 Es la forma de tu Smart-Cooler: weather sale de Shell y baja por Screens,
 * Screen1, Header y Nav hasta CardWeather, y Screens también se lo da a TopBar. En
 * el 5c, Dispositivo hace de Shell, BarraDeEstado de TopBar, PantallaPrincipal de
 * Screen1, Cabecera de Header y TarjetaClima de CardWeather. */

// Type Clima define la estructura del objeto que representa el clima, con una temperatura numérica y un booleano que indica si es de día o de noche.
// Ejemplo: { temperatura: 24, esDeDia: true } representa un clima de 24 grados durante el día.
type Clima = { temperatura: number; esDeDia: boolean };

// Cuando no tenemos clima, usamos este objeto de relleno.
// Esto permite que los componentes que consumen el contexto tengan un valor por defecto y no se rompan si no hay un Provider por encima.
const SIN_CLIMA: Clima = { temperatura: 0, esDeDia: true };

// Creamos ClimaContext con un valor por defecto de SIN_CLIMA.
// Esto permite que cualquier componente que use este contexto y no tenga un Provider por encima reciba este objeto como valor.
export const ClimaContext = createContext<Clima>(SIN_CLIMA);

/* 5c) Dispositivo — recibe el clima, como tu Shell lo recibe de useWeather, y lo
 * enseña en la barra de estado («24°») y en la tarjeta («24 °C, de noche»). Ahora
 * va de mano en mano, PantallaPrincipal no lo recibe, y la tarjeta enseña el de
 * relleno. Cambia la cadena por ClimaContext. Solo Dispositivo recibe props.
 * ¿Por qué? Con tu arreglo, ¿cuántos componentes llaman a useContext, y qué tienen
 * en común?
 * Con mi arreglo, los que llaman a useContext son BarraDeEstado y TarjetaClima. ¿Por qué? Porque son los componentes más abajo del esquema posible, por lo tanto necesitan consumir y mostrar al usuario el valor del contexto. Dispositivo es el único que recibe props, y es el que provee el valor del contexto a través de ClimaContext.Provider. Por eso BarraDeEstado y TarjetaClima pueden acceder al clima actual sin necesidad de recibirlo como prop.
 */
function BarraDeEstado() {
  const clima = useContext(ClimaContext);
  return <p>{clima.temperatura}°</p>;
}

function TarjetaClima() {
  const clima = useContext(ClimaContext);
  return (
    <p>
      {clima.temperatura} °C, de {clima.esDeDia ? "día" : "noche"}
    </p>
  );
}

function Cabecera() {
  return (
    <header>
      <TarjetaClima />
    </header>
  );
}

export function PantallaPrincipal() {
  return (
    <main>
      <Cabecera />
    </main>
  );
}

export function Dispositivo({ clima }: { clima: Clima }) {
  return (
    <ClimaContext.Provider value={clima}>
      <section>
        <BarraDeEstado />
        <PantallaPrincipal />
      </section>
    </ClimaContext.Provider>
  );
}
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
