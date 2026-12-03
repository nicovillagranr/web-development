import { createContext, useContext } from "react";

/* =============================================================================
 * EJERCICIO 02 — el contexto que puede faltar: null y un hook que lanza · bloque 14
 *
 * 📌 RECORDATORIO — del 01: el Provider es el router de la casa y useContext es
 * conectarse. Quien se conecta sin un Provider encima recibe el valor por defecto
 * de createContext.
 *
 * 🎯 OBJETIVOS
 * · Crear un contexto sin valor por defecto: createContext<T | null>(null).
 * · Comprobar el null antes de usar lo que llega.
 * · Escribir el hook que lee el contexto y lanza un error si falta el Provider.
 *
 * 🟢 CONTEXTO — El contexto de Store Pulse arranca en null, y useDatasetState lanza
 * un error si una pantalla se monta fuera de DatasetProvider (datasetContext.ts,
 * l.19-31). Tu useCart de Sport Mindset es useContext(CartContext) a secas: si falta
 * el Provider, devuelve undefined, y el error que sale no dice que falta el Provider.
 *
 * 🗺️ MAPA
 * TEORÍA 1 · el contexto sin valor por defecto → drills 1–2
 * TEORÍA 2 · el hook que lanza → drills 3–4
 * ARMARLO TÚ → drill 5
 *
 * ▸ 5 drills en orden. Prohibidos el tipo any, as, el ! de «confía en mí» (x!) y
 * los eslint-disable.
 * pnpm test:run src/exercises/14-context-refs/exercise-02.test.tsx
 * pnpm typecheck · pnpm lint
 *
 * Los starters están rotos a propósito, y uno pasa el test con el fallo dentro:
 * ejecuta los tres comandos. Contesta cada ¿Por qué? en la línea libre de debajo.
 * Pistas: exercise-02.pistas.md. Drills 1–5: banco, pestaña 14.
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 1 — el contexto sin valor por defecto
 *
 * DEFINICIÓN
 * Hay contextos que no tienen un buen valor por defecto. Un carrito de mentira,
 * vacío y con una función agregar que no hace nada, solo esconde que falta el
 * Provider. Para esos, el valor por defecto es null, y el tipo lo dice: T | null.
 *
 * SINTAXIS
 * type Pedido = { numero: number };
 * const PedidoContext = createContext<Pedido | null>(null);
 *
 * const pedido = useContext(PedidoContext); // Pedido | null
 * if (pedido === null) return <p>Sin pedido</p>;
 * return <p>Pedido {pedido.numero}</p>;     // debajo del if, ya es Pedido
 *
 * 🧠 ANALOGÍA — en una casa sin router, el celular no te inventa una red: te dice
 * «sin red», y lo ves.
 *
 * 🗣️ LAS PIEZAS
 * T | null        → «un T, o nada». Nada es lo que lee quien no tiene Provider encima.
 * pedido === null → la comprobación que estrecha el tipo: debajo del if, ya es Pedido.
 *
 * ⚠️ TRAMPA — sin <T | null>, TypeScript saca el tipo de null: el contexto solo
 * acepta null, y ningún Provider le puede dar un valor de verdad.
 * ───────────────────────────────────────────────────────────────────────────── */

// ------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------

// El objeto usuario que representa la sesión iniciada. Si nadie entró, el contexto es null.
type Usuario = { nombre: string };

/* 1) UsuarioContext — el usuario con la sesión iniciada, o null si nadie entró.
 * EstadoDeSesion dice «Sesión iniciada» dentro del Provider de AppConSesion, y «Sin
 * sesión» fuera de él.
 * ¿Por qué? En el starter, ¿qué tipo saca TypeScript para el contexto?
 * Con el starter, el único type que puede inferir como contexto es null.
 */

// Llamamos a createContext con null como valor por defecto, y le decimos a TypeScript que el contexto puede ser de tipo Usuario o null.
// Esto permite que los componentes que consumen el contexto puedan manejar la ausencia de un usuario (null) de manera segura.
export const UsuarioContext = createContext<Usuario | null>(null);

// Componente TSX que consume el contexto de usuario y muestra el estado de la sesión con renderiza condicional.
export function EstadoDeSesion() {
  // Se consume el contexto de usuario usando useContext.
  const usuario = useContext(UsuarioContext);
  // Renderizado condicional: si usuario es null, muestra "Sin sesión"; de lo contrario, muestra "Sesión iniciada".
  return <p>{usuario === null ? "Sin sesión" : "Sesión iniciada"}</p>;
}

// El montaje final del componente recibe la prop del Usuario y la pasa al Provider de UsuarioContext, que envuelve a EstadoDeSesion.
export function AppConSesion({ usuario }: { usuario: Usuario }) {
  return (
    <UsuarioContext value={usuario}>
      <EstadoDeSesion />
    </UsuarioContext>
  );
}

// ------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------

// El molde del carrito de la compra. Si el carrito tiene productos, es un array de strings
type Carrito = { items: string[] };

// Creamos CarritoContext con un valor por defecto de null, indicando que el carrito puede estar vacío o no existir.
export const CarritoContext = createContext<Carrito | null>(null);

/* 2) IconoCarrito — el número del icono del carrito, en la cabecera. También sale
 * en páginas sin carrito, como el login: ahí, fuera de cualquier Provider, dice «0».
 * Ahora revienta fuera del Provider.
 * ¿Por qué? En el starter, fuera del Provider, ¿qué vale carrito?
 * Fuera del Provider, el valor de carrito es null, ya que ese es el valor por defecto que le dimos a CarritoContext. Por eso, cuando intentamos acceder a carrito.items.length, TypeScript nos advierte que carrito podría ser null y no tiene la propiedad items.
 */

// Componente TSX que consume el contexto de carrito y muestra el número de productos en el carrito.
export function IconoCarrito() {
  const carrito = useContext(CarritoContext);
  // Renderizado condicional: si carrito es null, muestra 0; de lo contrario, muestra la cantidad de items en el carrito.
  return <span>{carrito ? carrito.items.length : 0}</span>;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA 2 — el hook que lanza
 *
 * DEFINICIÓN
 * Si un componente no puede funcionar sin el contexto, comprobar el null en cada uno
 * es repetirse. Se comprueba una vez, en un hook: lee el contexto, lanza un error si
 * llega null y devuelve el valor ya sin null. El error dice qué falta y dónde.
 *
 * SINTAXIS
 * function usePedido(): Pedido {
 *   const pedido = useContext(PedidoContext);
 *   if (pedido === null) {
 *     throw new Error("usePedido debe usarse dentro de <PedidoContext>");
 *   }
 *   return pedido; // Pedido, sin null
 * }
 *
 * 🧠 ANALOGÍA — el aviso del celular, «No estás conectado a ninguna red». Mejor que
 * una página en blanco que no dice por qué.
 *
 * 🗣️ LAS PIEZAS
 * throw new Error(…) → corta el render, y el mensaje sale en la consola y en el test.
 * : Pedido           → lo que promete el hook: quien lo llama nunca recibe null.
 *
 * ⚠️ TRAMPA — sin la guardia, el null viaja hasta el primer componente que lo usa. El
 * error sale ahí, y no dice que falta el Provider.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 3) useCarrito — lo que usan ResumenCarrito y el Catalogo del 4 para leer el
 * carrito. Si falta el Provider, lanza un error con el mensaje «useCarrito debe
 * usarse dentro de <CarritoContext>». Ahora devuelve el null tal cual, como tu useCart.
 * ¿Por qué? En el starter, fuera del Provider, ¿dónde revienta ResumenCarrito, y qué
 * dice el error?
 * ResumenCarrito revienta porque intenta acceder a carrito.items.length cuando carrito es null.
 * El error que sale indica que no se puede leer la propiedad 'items' de null, lo que nos dice que falta el Provider de CarritoContext.
 */

// La función useCarrito no sólo consume el contexto y lo retorna, sino que también evalúa si el valor es null. Si lo es, lanza un error indicando que useCarrito debe usarse dentro de <CarritoContext>. Esto asegura que cualquier componente que llame a useCarrito siempre recibirá un Carrito válido y no tendrá que manejar el caso de null.
export function useCarrito() {
  const carrito = useContext(CarritoContext);
  if (carrito === null) {
    throw new Error("useCarrito debe usarse dentro de <CarritoContext>");
  }
  return carrito; // Carrito, sin null
}

export function ResumenCarrito() {
  const carrito = useCarrito();
  return <p>{carrito ? carrito.items.length : 0} productos</p>;
}

/* 4) TiendaConCarrito — la cabecera dice «2 productos» y el catálogo lista el casco
 * y las luces. Ahora la página entera se cae. Usa tu useCarrito del 3.
 * ¿Por qué? En el starter, ¿qué dice el error, y adónde te manda a mirar?
 * Salta el error definido en useCarrito, indicando que debe usarse dentro de <CarritoContext>.
 * Esto nos dice que ResumenCarrito está intentando usar useCarrito sin un Provider de CarritoContext envolviéndolo.
 * Para la solución no hubo que escribir nada nuevo, solo envolver ResumenCarrito y Catalogo dentro del Provider de CarritoContext en TiendaConCarrito.
 */

// Catálogo consume el contexto de carrito usando el hook useCarrito.
// Si el carrito es null, useCarrito lanzará un error indicando que debe usarse dentro de <CarritoContext>.
// Esto asegura que Catalogo siempre tenga acceso a un carrito válido.
function Catalogo() {
  const carrito = useCarrito();
  return (
    <ul>
      {carrito.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Componente principal que representa la tienda con carrito. Proporciona un carrito de ejemplo al contexto y renderiza el resumen del carrito y el catálogo.
export function TiendaConCarrito() {
  const carrito: Carrito = { items: ["Casco", "Luces"] };

  // El problema que veo aquí a simple vista es que el Context no está rodeando a ResumenCarrito, lo que significa que cuando ResumenCarrito intenta usar useCarrito, no tiene un Provider encima y por lo tanto lanza un error.
  // Para solucionarlo, debemos envolver tanto ResumenCarrito como Catalogo dentro del CarritoContext.Provider.
  return (
    <>
      <CarritoContext value={carrito}>
        <header>
          <ResumenCarrito />
        </header>
        <Catalogo />
      </CarritoContext>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ARMARLO TÚ — de tu useCart al de Store Pulse
 *
 * FavoritosContext y useFavoritos están escritos como tu CartContext y tu useCart:
 * sin tipo, sin null y sin guardia.
 * ───────────────────────────────────────────────────────────────────────────── */

type Favoritos = { ids: number[] };

/* 5) useFavoritos — ListaDeFavoritos dice cuántos productos guardaste, «3
 * favoritos». FavoritosContext arranca en null, y useFavoritos devuelve Favoritos o
 * lanza «useFavoritos debe usarse dentro de <FavoritosContext>».
 * PaginaDeFavoritos y ListaDeFavoritos ya están bien.
 * ¿Por qué? En el starter, fuera del Provider, ¿qué devuelve useFavoritos?
 * Con el starter, createContext() devuelve undefined, y useFavoritos devuelve undefined, lo que provoca un error cuando ListaDeFavoritos intenta acceder a favoritos.ids.length. El error indica que favoritos es undefined, lo que nos dice que falta el Provider de FavoritosContext.
 */

// Creamos un contexto para guardar los favoritos, inicializado en null para indicar que no hay favoritos por defecto.
// Pero no sólo acepta tipos null FavoritosContext, sino que también acepta el molde de Favoritos, que es un objeto con un array de ids de productos favoritos.
export const FavoritosContext = createContext<Favoritos | null>(null);

// useFavoritos es un hook que permite a los componentes acceder al contexto de favoritos.
// Si el contexto es null, lanza un error indicando que debe usarse dentro de <FavoritosContext>.
// Esto asegura que cualquier componente que llame a useFavoritos siempre recibirá un Favoritos válido y no tendrá que manejar el caso de null.
export function useFavoritos() {
  const favoritos = useContext(FavoritosContext);
  if (favoritos === null) {
    throw new Error("useFavoritos debe usarse dentro de <FavoritosContext>");
  }
  return favoritos; // Favoritos, sin null
}

// Componente TSX que muestra la cantidad de productos favoritos usando el hook useFavoritos.
export function ListaDeFavoritos() {
  const favoritos = useFavoritos();
  return <p>{favoritos ? favoritos.ids.length : 0} favoritos</p>;
}

// Componente de montaje final, que recibe un array de ids de productos favoritos y los pasa al Provider de FavoritosContext, envolviendo a ListaDeFavoritos.
export function PaginaDeFavoritos({ ids }: { ids: number[] }) {
  const favoritos: Favoritos = { ids };

  return (
    <FavoritosContext value={favoritos}>
      <ListaDeFavoritos />
    </FavoritosContext>
  );
}
