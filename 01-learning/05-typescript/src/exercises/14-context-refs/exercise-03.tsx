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

// Hook para filtrar el valor del carrito y lanzar un error si se usa fuera del Provider.
// El resultado que sale de aquí nunca será null.
function useCarrito(): ValorCarrito {
  const valor = useContext(CarritoContext);
  if (valor === null) throw new Error("useCarrito debe usarse dentro de <CarritoContext>");
  return valor;
}

// Componente TSX que pinta un botón para agregar un producto al carrito usando el hook useCarrito para acceder a la función agregar del contexto.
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
 * Del useState: guardaba una copia congelada de items.length, porque useState solo lee su valor inicial en el primer render, cuando el carrito está vacío (0).
 * Lo arreglé quitando el useState y cambiando cantidad por items.length, que llega nuevo de useCarrito en cada render.
 */

// ContadorCarrito es un componente que muestra la cantidad de items en el carrito usando el hook useCarrito para acceder al contexto del carrito.
export function ContadorCarrito() {
  // Usamos el hook useCarrito para obtener el valor del carrito desde el contexto.
  const { items } = useCarrito();
  // Renderizamos un párrafo que muestra la cantidad de items en el carrito.
  return <p>Carrito: {items.length}</p>;
}

// Componente TSX encargado de manejar el estado del carrito y proporcionar el contexto a sus hijos.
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

// Type que define el molde de ValorComparador. Un objeto que recibe un array de modelos (string) de bicicletas
// Una funciión comparar que recibe un modelo (string) y no devuelve nada (void).
type ValorComparador = {
  modelos: string[];
  comparar: (modelo: string) => void;
};

// Creamos un contexto para el comparador, inicializado en null para indicar que no hay comparador por defecto.
const ComparadorContext = createContext<ValorComparador | null>(null);

// Hook para filtrar el valor del comparador y lanzar un error si se usa fuera del Provider.
// El resultado que sale de aquí nunca será null.
function useComparador(): ValorComparador {
  const valor = useContext(ComparadorContext);
  if (valor === null) throw new Error("useComparador debe usarse dentro de <ComparadorProvider>");
  return valor;
}

// Componente que consume contexto y renderiza la cantidad de modelos que se están comparando. Utiliza el hook useComparador para acceder al contexto.
function BarraComparador() {
  const { modelos } = useComparador();
  return <p>Comparando: {modelos.length}</p>;
}

// Componente que renderiza un botón para comparar un modelo específico.
// Utiliza el hook useComparador para acceder a la función comparar del contexto.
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

// Componente encargado de manejar el estado de los modelos que se están comparando y proporcionar el contexto a sus hijos.
export function ComparadorProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de modelos como un array vacío de strings.
  const [modelos, setModelos] = useState<string[]>([]);

  // valor es una función que recibe como parámetro un modelo (string) y actualiza el estado de modelos agregando el nuevo modelo al array existente.
  const agregarModelo = (modelo: string) => {
    setModelos((antes) => {
      return [...antes, modelo];
    });
  };

  return <ComparadorContext value={{ modelos, comparar: agregarModelo }}>{children}</ComparadorContext>;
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

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ESCALERA — tu drill 3, pieza a pieza (refuerzo)
 *
 * El 3 tiene tres piezas, una por peldaño: el componente que recibe children y lo
 * pinta, sin contexto (3a) · dónde lo pinta un Provider (3b) · quien lo usa y pone
 * algo entre sus etiquetas, con la forma de tu Sport Mindset (3c). Al terminar,
 * vuelve a tu 3 y contesta su ¿Por qué?.
 *
 * 🧠 ANALOGÍA — el Provider propio es una casa con el router dentro. Lo que pones
 * entre sus etiquetas son las habitaciones que le entregas (children), y {children}
 * es dónde las construye. Dentro de las paredes hay wifi; en el patio, no.
 *
 * ⚠️ TRAMPA — una etiqueta cerrada en sí misma, <X />, no lleva nada dentro. Lo que
 * escribes al lado de ella no está entre sus etiquetas, y no es su children.
 *
 * 📌 ReactNode, el tipo de children, ya está importado arriba.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 3a) MarcoDeOfertas — en PaginaDeOfertas enseña el título «Ofertas» y, debajo, lo
 * que va entre sus etiquetas: «Casco con 20% de descuento». Ahora solo sale el
 * título. PaginaDeOfertas ya está bien.
 * ¿Por qué? En el starter, ¿qué props recibe MarcoDeOfertas, y qué pasa con lo que
 * va entre sus etiquetas?
 * Con el starter no hay props, sólo con componentes estáticos, y no se renderiza lo que va entre sus etiquetas porque no se pasa como children.
 */

// Componente TSX encargado de recibir una etiqueta HTML como children y renderizarla dentro de un marco de ofertas.
function MarcoDeOfertas({ children }: { children: ReactNode }) {
  return (
    <section>
      <h2>Ofertas</h2>
      {children}
    </section>
  );
}

// Componente TSX que utiliza el MarcoDeOfertas para mostrar una oferta específica. Renderiza un párrafo con la oferta dentro del marco.
export function PaginaDeOfertas() {
  return (
    <MarcoDeOfertas>
      <p>Casco con 20% de descuento</p>
    </MarcoDeOfertas>
  );
}

/* La sesión del 3b: el nombre de quien entró. Su contexto, su hook y Saludo ya
 * están bien. */
type Sesion = { nombre: string };

// El contexto de la sesión se inicializa en null para indicar que no hay sesión por defecto.
// Este contexto sólo acepta el tipo Sesion, que es un objeto con un nombre (string).
const SesionContext = createContext<Sesion | null>(null);

// Función de filtrado que obtiene la sesión del contexto y lanza un error si se usa fuera del Provider.
function useSesion(): Sesion {
  const sesion = useContext(SesionContext);
  if (sesion === null) {
    throw new Error("useSesion debe usarse dentro de <SesionContext>");
  }
  return sesion;
}

// Componente TSX que utiliza el hook useSesion para obtener el nombre de la sesión y renderizar un saludo personalizado.
function Saludo() {
  const { nombre } = useSesion();
  return <p>Hola, {nombre}</p>;
}

/* 3b) SesionProvider — reparte la sesión a lo que envuelve. En PaginaDeCuenta,
 * Saludo tiene que decir «Hola, Nico». Ahora la página se cae con el error de
 * useSesion. PaginaDeCuenta ya está bien.
 * ¿Por qué? En el starter, SesionProvider sí pinta sus children. ¿Dónde: entre las
 * etiquetas de SesionContext, o al lado?
 * El contexto no envolvía al children, por lo tanto no cumplía el objetivo principal de envolver y pasar el contexto a sus hijos.
 * Se solucionó poniendo la etiqueta de cierre de SesionContext debajo de children, para que children quede envuelto por el Provider.
 */

// Qué hace este componente?
// SesionProvider es un componente que recibe un nombre y children como props.
// Crea un valor de sesión con el nombre proporcionado y lo pasa al contexto SesionContext.Provider, envolviendo a los children para que puedan acceder a la sesión.
function SesionProvider({ nombre, children }: { nombre: string; children: ReactNode }) {
  return <SesionContext.Provider value={{ nombre }}>{children}</SesionContext.Provider>;
}

// Componente TSX que utiliza el SesionProvider para envolver el componente Saludo, pasando un nombre específico como prop.
// Renderiza un saludo personalizado dentro del contexto de sesión.
export function PaginaDeCuenta() {
  return (
    <SesionProvider nombre="Nico">
      <Saludo />
    </SesionProvider>
  );
}

/* 💡 Es la forma de tu Sport Mindset, con tus nombres: CartProvider es tu
 * CartProvider (CartContext.jsx, l.4-41), HeaderCart lee el carrito como el tuyo
 * (HeaderCart.jsx, l.8), DetailsProduct agrega como el tuyo (DetailsProduct.jsx,
 * l.14), y AppSportMindset es tu App (App.jsx, l.29-55), que envuelve el Header y
 * las rutas con <CartProvider>. */

// Objeto que acepta sólo el tipo ValorCart, que es un objeto con un array de strings (carrito) y una función agregarProducto que recibe un string y no devuelve nada (void).
type ValorCart = {
  carrito: string[];
  agregarProducto: (producto: string) => void;
};

// CartContext se inicializa en null para indicar que no hay carrito por defecto. Este contexto sólo acepta el tipo ValorCart.
const CartContext = createContext<ValorCart | null>(null);

// Hook para filtrar el valor del carrito y lanzar un error si se usa fuera del Provider. El resultado que sale de aquí nunca será null.
function useCart(): ValorCart {
  const valor = useContext(CartContext);
  if (valor === null) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return valor;
}

// Componente que maneja el estado del carrito y proporciona el contexto a sus hijos.
// Recibe children como prop y los renderiza dentro del CartContext.Provider.
function CartProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial del carrito como un array vacío de strings.
  const [carrito, setCarrito] = useState<string[]>([]);
  // Función que agrega un producto al carrito actualizando el estado con el nuevo producto.
  const agregarProducto = (producto: string) => setCarrito((anterior) => [...anterior, producto]);
  // Renderizamos el CartContext.Provider pasando el valor del carrito y la función agregarProducto, envolviendo a los children para que puedan acceder al contexto.
  return <CartContext value={{ carrito, agregarProducto }}>{children}</CartContext>;
}

// Componente que utiliza el hook useCart para obtener el carrito del contexto y renderizar la cantidad de productos en el carrito.
function HeaderCart() {
  const { carrito } = useCart();
  return <p>Carrito: {carrito.length}</p>;
}

function DetailsProduct({ producto }: { producto: string }) {
  const { agregarProducto } = useCart();
  return (
    <button type="button" onClick={() => agregarProducto(producto)}>
      Agregar {producto}
    </button>
  );
}

/* 3c) AppSportMindset — la cabecera dice «Carrito: 0», y al pulsar «Agregar Casco»,
 * «Carrito: 1». Ahora la página se cae con el error de useCart. CartProvider,
 * HeaderCart y DetailsProduct ya están bien.
 * ¿Por qué? En el starter, ¿qué hay entre las etiquetas de CartProvider?
 *  * En el starter, <CartProvider /> se cerraba en sí mismo, así que entre sus etiquetas no había nada: la cabecera y el main quedaban al lado, fuera del Provider, sin contexto.
 * Con el arreglo, CartProvider los rodea y todos reciben su data como corresponde.
 */
export function AppSportMindset() {
  return (
    <CartProvider>
      <header>
        <HeaderCart />
      </header>
      <main>
        <DetailsProduct producto="Casco" />
        <DetailsProduct producto="Luces" />
      </main>
    </CartProvider>
  );
}

/* 4) TiendaPartida — la barra de la cabecera cuenta lo que comparas con los botones
 * de abajo: al pulsar «Comparar Ruta», dice «Comparando: 1». Ahora se queda en 0.
 * Usa tu ComparadorProvider del 3.
 * ¿Por qué? En el starter, ¿cuántas listas de modelos hay?
 * Con el starer ComparadorProvider está envolviendo Header y Main, por lo tanto hay dos listas de modelos distintas, una para cada componente. Al pulsar un botón, solo se actualiza la lista del componente que lo contiene, y la barra no ve el cambio.
 * Ahora ComparadorProvider envuelve a ambos, y todos ven la misma lista de modelos.
 */
export function TiendaPartida() {
  return (
    <>
      <ComparadorProvider>
        <header>
          <BarraComparador />
        </header>
        <main>
          <BotonComparar modelo="Ruta" />
          <BotonComparar modelo="Montaña" />
        </main>
      </ComparadorProvider>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ARMARLO TÚ — tu CartProvider, en pequeño
 * ───────────────────────────────────────────────────────────────────────────── */

// Objeto tipo molde que contiene un array de ids (números) y una función alternar que recibe un id (número) y no devuelve nada (void).
type ValorFavoritos = {
  ids: number[];
  alternar: (id: number) => void;
};

// Creamos un contexto para los favoritos, inicializado en null para indicar que no hay favoritos por defecto. Este contexto sólo acepta el tipo ValorFavoritos.
const FavoritosContext = createContext<ValorFavoritos | null>(null);

// Función que recibe el valor del contexto de favoritos y lanza un error si se usa fuera del Provider. El resultado que sale de aquí nunca será null.
function useFavoritos(): ValorFavoritos {
  // Esta línea qué hace?
  // Esta línea obtiene el valor del contexto de favoritos usando el hook useContext.
  // Si el valor es null, significa que el hook se está usando fuera del FavoritosProvider, y se lanza un error. Si no es null, se devuelve el valor del contexto.
  const valor = useContext(FavoritosContext);
  if (valor === null) {
    throw new Error("useFavoritos debe usarse dentro de <FavoritosProvider>");
  }
  return valor;
}

/* 5) FavoritosProvider — guarda los ids de tus favoritos, sin ninguno al empezar, y
 * reparte ids y alternar: alternar(id) añade el id si no está y lo quita si está.
 * Pinta lo que envuelve. ContadorFavoritos, BotonFavorito y PaginaDeFavoritos ya
 * están bien.
 * ¿Por qué? Con tu arreglo, ¿dónde vive la lista de ids, y cómo le llega a
 * BotonFavorito?
 * El starter no recibía children, así que no los podía pintar. Y el return, <ComparadorContext value={valor} />, se cerraba en sí mismo: no envolvía a nadie, y el estado no le llegaba a ningún hijo.
 * La lógica de valor estaba bien: el arreglo solo necesitaba tocar la primera línea y el return.
 */

// Función que recibe su children como prop y maneja el estado de los ids de favoritos, proporcionando el contexto a sus hijos.
export function FavoritosProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de ids como un array vacío de números.
  const [ids, setIds] = useState<number[]>([]);

  // Qué hace esta función paso a paso:
  // 1. Recibe un id (número) como parámetro.
  // 2. Llama a setIds para actualizar el estado de ids.
  // 3. Dentro de setIds, se obtiene el estado anterior (prevIds).
  // 4. Se verifica si prevIds incluye el id recibido.
  //    - Si lo incluye, se filtra el array para eliminar ese id y se devuelve el nuevo array.
  //    - Si no lo incluye, se crea un nuevo array agregando el id al final del array anterior y se devuelve.
  const alternar = (id: number) => {
    setIds((prevIds) => {
      if (prevIds.includes(id)) {
        return prevIds.filter((itemId) => itemId !== id);
      } else {
        return [...prevIds, id];
      }
    });
  };

  return <FavoritosContext.Provider value={{ ids, alternar }}>{children}</FavoritosContext.Provider>;
}

// Componente que utiliza el hook useFavoritos para obtener los ids de favoritos del contexto y renderizar la cantidad de favoritos.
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
