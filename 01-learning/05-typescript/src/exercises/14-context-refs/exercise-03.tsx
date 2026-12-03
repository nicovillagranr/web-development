import { createContext, useContext, useState, type ReactNode } from "react";

/* =============================================================================
 * EJERCICIO 03 — un value con estado y funciones, y el Provider propio · bloque 14
 *
 * 📌 RECORDATORIO — del 02: el contexto arranca en null, y su hook lanza un error si
 * falta el Provider. De la 09: children es lo que va entre las etiquetas de un
 * componente.
 *
 * 🎯 OBJETIVOS
 * · Tipar un value que lleva estado y funciones.
 * · Leer el estado del contexto directo, sin copiarlo a un useState propio.
 * · Sacar el estado y el Provider a un componente propio que pinta children.
 *
 * 🟢 CONTEXTO — Tu CartProvider de Sport Mindset guarda el carrito con useState y
 * reparte en un solo value el carrito y tres funciones: agregarProducto,
 * reducirCantidad y eliminarProducto (CartContext.jsx, l.4-41). Quien lo usa solo
 * envuelve con <CartProvider>.
 *
 * 🗺️ MAPA
 * TEORÍA 1 · el value con estado y funciones → drills 1–2
 * TEORÍA 2 · el Provider propio con children → drills 3–4
 * ARMARLO TÚ → drill 5
 *
 * ▸ 5 drills en orden. Prohibidos el tipo any, as, el ! de «confía en mí» (x!) y
 * los eslint-disable.
 * pnpm test:run src/exercises/14-context-refs/exercise-03.test.tsx
 * pnpm typecheck · pnpm lint
 *
 * Los starters están rotos a propósito, y uno pasa el test con el fallo dentro:
 * ejecuta los tres comandos. Contesta cada ¿Por qué? en la línea libre de debajo.
 * Pistas: exercise-03.pistas.md. Drills 1–5: banco, pestaña 14.
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 1 — el value con estado y funciones
 *
 * DEFINICIÓN
 * El value puede llevar el estado y las funciones que lo cambian. Quien lo lee pinta
 * el estado y llama a las funciones. El estado vive en un solo sitio, el componente
 * del useState, y todos los que leen el contexto ven el mismo.
 *
 * SINTAXIS
 * type ValorNotas = {
 *   notas: string[];
 *   anotar: (nota: string) => void; // recibe la nota y no devuelve nada
 * };
 *
 * const [notas, setNotas] = useState<string[]>([]);
 * const valor: ValorNotas = {
 *   notas,
 *   anotar: (nota) => setNotas((antes) => [...antes, nota]),
 * };
 *
 * 🧠 ANALOGÍA — el control remoto de la tele de la casa: todos ven la misma tele, y
 * si uno cambia el canal, cambia para todos.
 *
 * 🗣️ LAS PIEZAS
 * (nota: string) => void → el tipo de una función: qué recibe y qué devuelve.
 * void                   → no devuelve nada que haya que usar.
 *
 * ⚠️ TRAMPA — copiar el estado del contexto a un useState propio congela la copia:
 * useState solo usa su valor inicial en el primer render.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 1) ValorCarrito — el value del carrito: los productos y la función que agrega uno.
 * BotonAgregar llama a agregar con su producto.
 * ¿Por qué? En el starter, según su tipo, ¿qué recibe agregar?
 * El problema que había es que en la definición del type ValorCarrito la función agregar no recibía parámetro y retornaba void.
 * Para que no choque con BotonAgregar se le tuvo que agregar el parámetro producto de tipo string a la función agregar en el type ValorCarrito.
 */

// ValorCarrito es un objeto que contiene un array de items (productos) y una función agregar que recibe un producto (string) y no devuelve nada (void).
type ValorCarrito = {
  items: string[];
  agregar: (producto: string) => void;
};

// Creamos un contexto para el carrito, inicializado en null para indicar que no hay carrito por defecto.
// CarritoContext también acepta el type ValorCarrito, el objeto de arriba
export const CarritoContext = createContext<ValorCarrito | null>(null);

// hook para filtrar el valor del carrito y lanzar un error si se usa fuera del Provider
function useCarrito(): ValorCarrito {
  const valor = useContext(CarritoContext);
  if (valor === null) throw new Error("useCarrito debe usarse dentro de <CarritoContext>");
  return valor;
}

export function BotonAgregar({ producto }: { producto: string }) {
  const { agregar } = useCarrito();
  return (
    <button type="button" onClick={() => agregar(producto)}>
      Agregar {producto}
    </button>
  );
}

/* 2) ContadorCarrito — el número de la cabecera de Tienda: «Carrito: 0», y al pulsar
 * «Agregar Casco», «Carrito: 1». Ahora se queda en 0. Tienda ya está bien.
 * ¿Por qué? En el starter, ¿de dónde saca ContadorCarrito el número que pinta?
 *
 */
export function ContadorCarrito() {
  const { items } = useCarrito();
  const [cantidad] = useState(items.length);
  return <p>Carrito: {cantidad}</p>;
}

export function Tienda() {
  const [items, setItems] = useState<string[]>([]);
  const valor: ValorCarrito = {
    items,
    agregar: (producto: string) => setItems((antes) => [...antes, producto]),
  };

  return (
    <CarritoContext value={valor}>
      <ContadorCarrito />
      <BotonAgregar producto="Casco" />
      <BotonAgregar producto="Luces" />
    </CarritoContext>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 2 — el Provider propio con children
 *
 * DEFINICIÓN
 * El estado, el value y el Provider se sacan a un componente propio, que recibe
 * children y los pinta dentro del Provider. Quien lo usa solo envuelve: no ve el
 * useState ni arma el value.
 *
 * SINTAXIS
 * function NotasProvider({ children }: { children: ReactNode }) {
 *   const [notas, setNotas] = useState<string[]>([]);
 *   const valor: ValorNotas = { notas, anotar: … };
 *   return <NotasContext value={valor}>{children}</NotasContext>;
 * }
 *
 * <NotasProvider>
 *   <Cabecera /> // los dos son children: lo que va entre las etiquetas
 *   <Libreta />
 * </NotasProvider>
 *
 * 🧠 ANALOGÍA — el router viene en su caja: lo enchufas y la casa tiene wifi, sin
 * saber cómo está armado por dentro.
 *
 * 🗣️ LAS PIEZAS
 * ReactNode  → el tipo de children: cualquier cosa que React sabe pintar.
 * {children} → dónde se pinta lo que vino entre las etiquetas.
 *
 * ⚠️ TRAMPA — cada <NotasProvider> que pintas tiene su propio useState: dos
 * Providers son dos listas de notas distintas, aunque se llamen igual.
 * ───────────────────────────────────────────────────────────────────────────── */

/* El comparador de bicis de los drills 3 y 4, con su hook. Ya está bien. */
type ValorComparador = {
  modelos: string[];
  comparar: (modelo: string) => void;
};

const ComparadorContext = createContext<ValorComparador | null>(null);

function useComparador(): ValorComparador {
  const valor = useContext(ComparadorContext);
  if (valor === null) throw new Error("useComparador debe usarse dentro de <ComparadorProvider>");
  return valor;
}

function BarraComparador() {
  const { modelos } = useComparador();
  return <p>Comparando: {modelos.length}</p>;
}

function BotonComparar({ modelo }: { modelo: string }) {
  const { comparar } = useComparador();
  return (
    <button type="button" onClick={() => comparar(modelo)}>
      Comparar {modelo}
    </button>
  );
}

/* 3) ComparadorProvider — guarda los modelos que comparas y los reparte con
 * comparar, como tu CartProvider. En TiendaDeBicis tiene que pintar la barra y los
 * dos botones que envuelve. Ahora la tienda sale en blanco.
 * ¿Por qué? En el starter, ¿dónde pinta ComparadorProvider lo que va entre sus
 * etiquetas?
 *
 */
export function ComparadorProvider() {
  const [modelos, setModelos] = useState<string[]>([]);
  const valor: ValorComparador = {
    modelos,
    comparar: (modelo) => setModelos((antes) => [...antes, modelo]),
  };

  return <ComparadorContext value={valor} />;
}

export function TiendaDeBicis() {
  return (
    <ComparadorProvider>
      <BarraComparador />
      <BotonComparar modelo="Ruta" />
      <BotonComparar modelo="Montaña" />
    </ComparadorProvider>
  );
}

/* 4) TiendaPartida — la barra de la cabecera cuenta lo que comparas con los botones
 * de abajo: al pulsar «Comparar Ruta», dice «Comparando: 1». Ahora se queda en 0.
 * Usa tu ComparadorProvider del 3.
 * ¿Por qué? En el starter, ¿cuántas listas de modelos hay?
 *
 */
export function TiendaPartida() {
  return (
    <>
      <header>
        <ComparadorProvider>
          <BarraComparador />
        </ComparadorProvider>
      </header>
      <main>
        <ComparadorProvider>
          <BotonComparar modelo="Ruta" />
          <BotonComparar modelo="Montaña" />
        </ComparadorProvider>
      </main>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ARMARLO TÚ — tu CartProvider, en pequeño
 * ───────────────────────────────────────────────────────────────────────────── */

/* Los favoritos del 5 y su hook. Ya están bien. */
type ValorFavoritos = {
  ids: number[];
  alternar: (id: number) => void;
};

const FavoritosContext = createContext<ValorFavoritos | null>(null);

function useFavoritos(): ValorFavoritos {
  const valor = useContext(FavoritosContext);
  if (valor === null) throw new Error("useFavoritos debe usarse dentro de <FavoritosProvider>");
  return valor;
}

/* 5) FavoritosProvider — guarda los ids de tus favoritos, sin ninguno al empezar, y
 * reparte ids y alternar: alternar(id) añade el id si no está y lo quita si está.
 * Pinta lo que envuelve. ContadorFavoritos, BotonFavorito y PaginaDeFavoritos ya
 * están bien.
 * ¿Por qué? Con tu arreglo, ¿dónde vive la lista de ids, y cómo le llega a
 * BotonFavorito?
 *
 */
export function FavoritosProvider({ children }: { children: ReactNode }) {
  return children;
}

function ContadorFavoritos() {
  const { ids } = useFavoritos();
  return <p>Favoritos: {ids.length}</p>;
}

function BotonFavorito({ id }: { id: number }) {
  const { ids, alternar } = useFavoritos();
  return (
    <button type="button" onClick={() => alternar(id)}>
      {ids.includes(id) ? `Quitar ${id}` : `Guardar ${id}`}
    </button>
  );
}

export function PaginaDeFavoritos() {
  return (
    <FavoritosProvider>
      <ContadorFavoritos />
      <BotonFavorito id={7} />
      <BotonFavorito id={12} />
    </FavoritosProvider>
  );
}
