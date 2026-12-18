import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/* =============================================================================
 * EJERCICIO 04 — el Provider propio, otra vez, y la carga en el contexto · bloque 14
 *
 * 📌 RECORDATORIO — del 03: el Provider propio guarda el estado con useState,
 * reparte en un solo value el estado y sus funciones, y pinta {children} dentro del
 * contexto. Del 13: una carga pasa por cargando, listo o error.
 *
 * 🎯 OBJETIVOS
 * · Armar un Provider propio entero, con otros datos y cada vez con menos ayuda.
 * · Repartir el estado de una carga como unión discriminada.
 * · Preguntar la fase antes de leer los datos.
 *
 * 🟢 CONTEXTO — Tu DatasetProvider de Store Pulse pide los datos de la semana una
 * vez y reparte en qué punto va la carga: loading, error o ready (datasetContext.ts).
 * StorePage pregunta el status antes de tocar el dataset (StorePage.tsx, l.37-40).
 * Aquí el Provider recibe por prop la función que carga, cargar, en vez de llamar a
 * getDataSource(): así el test y el banco deciden qué responde.
 *
 * 🗺️ MAPA
 * REPASO · tu FavoritosProvider del 03, en otras formas → drills 1–3
 * TEORÍA · el estado de carga en el contexto → drills 4–5
 * ARMARLO TÚ → drill 6
 *
 * ▸ 6 drills en orden. Prohibidos el tipo any, as, el ! de «confía en mí» (x!) y
 * los eslint-disable.
 * pnpm test:run src/exercises/14-context-refs/exercise-04.test.tsx
 * pnpm typecheck · pnpm lint
 *
 * Los starters están rotos a propósito: ejecuta los tres comandos. Contesta cada
 * ¿Por qué? en la línea libre de debajo.
 * Pistas: exercise-04.pistas.md. Drills 1–6: banco, pestaña 14.
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ REPASO — tu FavoritosProvider del 03, en otras formas
 *
 * Los tres son tu drill 5 del 03 con otros datos, y cada uno con menos ayuda: el 1
 * te dice cómo cambia la lista, el 2 solo lo que se ve, y en el 3 escribes también
 * el contexto y el hook.
 *
 * ⚠️ TRAMPA — la lista nueva se arma a partir de la de antes, sin tocarla: push y
 * splice cambian la misma lista, y React no ve el cambio.
 * ───────────────────────────────────────────────────────────────────────────── */

// ValorFiltros es un objeto tipado que acepta sólo marcadas (Array de strings) y alternar (función que recibe un string y no devuelve nada).
type ValorFiltros = {
  marcadas: string[];
  alternar: (categoria: string) => void;
};

// FiltrosContext es un contexto que puede ser ValorFiltros o null, y empieza en null.
const FiltrosContext = createContext<ValorFiltros | null>(null);

// useFiltros es un hook que devuelve el valor del contexto FiltrosContext, y lanza un error si el valor es null.
function useFiltros(): ValorFiltros {
  const valor = useContext(FiltrosContext);
  if (valor === null) {
    throw new Error("useFiltros debe usarse dentro de <FiltrosProvider>");
  }
  return valor;
}

/* 1) FiltrosProvider — guarda las categorías marcadas del catálogo, sin ninguna al
 * empezar, y reparte marcadas y alternar: alternar(categoria) la añade si no está y
 * la quita si está. Pinta lo que envuelve.
 * ¿Por qué? BotonDeCategoria no recibe marcadas por props. Con tu arreglo, ¿cómo
 * sabe si su categoría está marcada?
 * Con mi arreglo, BotonDeCategoria sabe si su categoría está marcada porque usa el hook useFiltros para acceder al contexto FiltrosContext, que contiene la lista de categorías    marcadas. Al llamar a useFiltros, obtiene el valor actual del contexto, incluyendo la lista de categorías marcadas y la función alternar. Esto le permite determinar si su categoría específica está incluida en la lista de marcadas. Al pulsarlo solo llama a alternar: la lista la cambia FiltrosProvider.
 */

// Componente TSX que provee el contexto de filtros a sus hijos.
// Mantiene un estado de categorías marcadas y proporciona una función para alternar la inclusión de una categoría en esa lista.
export function FiltrosProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de marcadas como una lista vacía de strings.
  const [marcadas, setMarcadas] = useState<string[]>([]);

  // Alternar es una función que recibe una categoría y actualiza el estado de marcadas.
  const alternar = (categoria: string) => {
    // Usamos prevMarcadas para asegurarnos de trabajar con el estado más reciente y evitar problemas de concurrencia.
    setMarcadas((prevMarcadas) => {
      // Si la categoría ya estaba en esta lista, la eliminamos
      if (prevMarcadas.includes(categoria)) {
        return prevMarcadas.filter((c) => c !== categoria);
      } else {
        // Si la categoría no estaba en la lista, la añadimos.
        return [...prevMarcadas, categoria];
      }
    });
  };

  // Retornamos el Provider del contexto con el valor actual de marcadas y la función alternar, envolviendo a los hijos.
  return <FiltrosContext.Provider value={{ marcadas, alternar }}>{children}</FiltrosContext.Provider>;
}

// ResumenDeFiltros es un componente que muestra un resumen de las categorías marcadas.
function ResumenDeFiltros() {
  // Del objeto que devuelve useFiltros, extraemos la propiedad marcadas, que es un array de strings.
  const { marcadas } = useFiltros();
  // Renderizamos un párrafo que muestra las categorías marcadas o "ninguno" si no hay ninguna.
  return <p>Filtros: {marcadas.length === 0 ? "ninguno" : marcadas.join(", ")}</p>;
}

function BotonDeCategoria({ categoria }: { categoria: string }) {
  const { marcadas, alternar } = useFiltros();
  return (
    <button type="button" aria-pressed={marcadas.includes(categoria)} onClick={() => alternar(categoria)}>
      {categoria}
    </button>
  );
}

export function PaginaDeFiltros() {
  return (
    <FiltrosProvider>
      <ResumenDeFiltros />
      <BotonDeCategoria categoria="Ruta" />
      <BotonDeCategoria categoria="Montaña" />
      <BotonDeCategoria categoria="Urbana" />
    </FiltrosProvider>
  );
}

/* El carrito del 2. Su contexto, su hook y quien lo lee ya están bien. */
type ValorCarrito = {
  productos: string[];
  agregar: (producto: string) => void;
  quitar: (producto: string) => void;
  vaciar: () => void;
};

const CarritoContext = createContext<ValorCarrito | null>(null);

function useCarrito(): ValorCarrito {
  const valor = useContext(CarritoContext);
  if (valor === null) {
    throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
  }
  return valor;
}

/* 2) CarritoProvider — el carrito de tu Sport Mindset: empieza vacío, «Agregar» suma
 * el producto, «Quitar» lo saca y «Vaciar» los saca todos. Pinta lo que envuelve.
 * ¿Por qué? Con tu arreglo, ¿cuál de las tres funciones no necesita la lista de
 * antes, y por qué?
 * Con mi arreglo, la función vaciar no necesita la lista de antes porque simplemente establece el estado del carrito a una lista vacía. No depende de los productos previamente agregados, ya que su propósito es eliminar todos los productos del carrito sin importar cuáles estén presentes. En cambio, las funciones agregar y quitar sí necesitan conocer la lista actual de productos para poder añadir o eliminar un producto específico.
 */

// Carrito Provider es un componente que maneja el estado del carrito de compras.
// Comienza con una lista vacía de productos y proporciona funciones para agregar, quitar y vaciar productos del carrito.
export function CarritoProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial del carrito como una lista vacía de productos.
  const [productos, setProductos] = useState<string[]>([]);

  // La función agregar lo que hace es recibir un producto: string y actualizar el estado del carrito agregando ese producto a la lista de productos.
  const agregar = (producto: string) => {
    setProductos((prevProductos) => [...prevProductos, producto]);
  };

  // La función quitar lo que hace es recibir un producto: string y actualizar el estado del carrito eliminando ese producto de la lista de productos.
  const quitar = (producto: string) => {
    setProductos((prevProductos) => prevProductos.filter((p) => p !== producto));
  };

  // La función vaciar lo que hace es actualizar el estado del carrito estableciendo la lista de productos como una lista vacía.
  const vaciar = () => {
    setProductos([]);
  };

  return (
    <CarritoContext.Provider value={{ productos, agregar, quitar, vaciar }}>
      {children}
    </CarritoContext.Provider>
  );
}

function ResumenDelCarrito() {
  const { productos } = useCarrito();
  return <p>Carrito: {productos.length === 0 ? "vacío" : productos.join(", ")}</p>;
}

function FilaDeProducto({ producto }: { producto: string }) {
  const { agregar, quitar } = useCarrito();
  return (
    <div>
      <button type="button" onClick={() => agregar(producto)}>
        Agregar {producto}
      </button>
      <button type="button" onClick={() => quitar(producto)}>
        Quitar {producto}
      </button>
    </div>
  );
}

function BotonVaciar() {
  const { vaciar } = useCarrito();
  return (
    <button type="button" onClick={vaciar}>
      Vaciar
    </button>
  );
}

export function PaginaDelCarrito() {
  return (
    <CarritoProvider>
      <ResumenDelCarrito />
      <FilaDeProducto producto="Casco" />
      <FilaDeProducto producto="Luces" />
      <BotonVaciar />
    </CarritoProvider>
  );
}

// ValorComparador es un objeto tipado que acepta:
// · modelos: un array de strings
// · comparar: una función que recibe un string y no devuelve nada
// · limpiar: una función que no recibe nada y no devuelve nada
type ValorComparador = {
  modelos: string[];
  comparar: (modelo: string) => void;
  limpiar: () => void;
};

/* 3) ComparadorProvider — esta vez escribes también su contexto, que arranca en
 * null, y useComparador, que lanza «useComparador debe usarse dentro de
 * <ComparadorProvider>» si falta el Provider. Empieza sin modelos; comparar(modelo)
 * lo añade si no está, y limpiar() los quita todos. Ahora el hook devuelve una lista
 * fija y nada cambia.
 * ¿Por qué? ¿Por qué el contexto arranca en null, y no en una lista vacía?
 * Porque está a la espera de que el Provider lo inicialice con un valor real. Si arrancara en una lista vacía, los componentes que usan el contexto podrían asumir que ya hay un estado válido y no detectarían la ausencia del Provider. Al iniciar en null, se fuerza a los componentes a verificar si están dentro de un Provider antes de acceder al valor, evitando errores y asegurando que el estado compartido sea consistente.
 */

// ComparadorContext es un contexto que puede ser ValorComparador o null, y empieza en null.
const ComparadorContext = createContext<ValorComparador | null>(null);

// useComparador es un hook que permite filtrar el valor del contexto ComparadorContext y lanza un error si el valor es null.
// De esta forma el único valor que puede pasar a la siguiente etapa es un objeto con modelos, comparar y limpiar.
function useComparador(): ValorComparador {
  const valor = useContext(ComparadorContext);
  if (valor === null) {
    throw new Error("useComparador debe usarse dentro de <ComparadorProvider>");
  }
  return valor;
}

// Componente TSX que provee el contexto de comparador a sus hijos.
// Mantiene un estado de modelos y proporciona funciones para comparar y limpiar modelos.
export function ComparadorProvider({ children }: { children: ReactNode }) {
  // Seteamos el estado inicial de modelos como una lista vacía de strings.
  const [modelos, setModelos] = useState<string[]>([]);

  // Función que recibe el modelo y aplica lógica
  const comparar = (modelo: string) => {
    // Usamos prevModelos para asegurarnos de trabajar con el estado más reciente y evitar problemas de concurrencia.
    setModelos((prevModelos) => {
      // Si previamente estaba el modelo dentro de la lista, devolvemos la misma lista sin cambios.
      if (prevModelos.includes(modelo)) {
        return prevModelos;
        // Si no estaba, devolvemos una nueva lista con el modelo añadido.
      } else {
        return [...prevModelos, modelo];
      }
    });
  };

  // Función que toma la lista de modelos y la deja vacía
  const limpiar = () => {
    setModelos([]);
  };

  return (
    <ComparadorContext.Provider value={{ modelos, comparar, limpiar }}>{children}</ComparadorContext.Provider>
  );
}

export function BarraComparador() {
  const { modelos } = useComparador();
  return <p>Comparando: {modelos.length === 0 ? "nada" : modelos.join(", ")}</p>;
}

function BotonComparar({ modelo }: { modelo: string }) {
  const { comparar } = useComparador();
  return (
    <button type="button" onClick={() => comparar(modelo)}>
      Comparar {modelo}
    </button>
  );
}

function BotonLimpiar() {
  const { limpiar } = useComparador();
  return (
    <button type="button" onClick={limpiar}>
      Limpiar
    </button>
  );
}

export function TiendaConComparador() {
  return (
    <ComparadorProvider>
      <BarraComparador />
      <BotonComparar modelo="Ruta" />
      <BotonComparar modelo="Montaña" />
      <BotonLimpiar />
    </ComparadorProvider>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA — el estado de carga en el contexto
 *
 * DEFINICIÓN
 * El Provider pide los datos una vez, en un efecto, y reparte en qué fase va la
 * carga: cargando, error o listo, como unión discriminada. Todos los que leen el
 * contexto ven la misma fase, y cada uno la pregunta antes de tocar los datos.
 *
 * SINTAXIS
 * type EstadoNotas =
 *   | { fase: "cargando" }
 *   | { fase: "error"; mensaje: string }
 *   | { fase: "listo"; notas: string[] };
 *
 * const [estado, setEstado] = useState<EstadoNotas>({ fase: "cargando" });
 *
 * const carga = useNotas(); // en quien lee
 * if (carga.fase === "cargando") return <p>Cargando…</p>;
 * if (carga.fase === "error") return <p role="alert">{carga.mensaje}</p>;
 * return <p>Notas: {carga.notas.length}</p>; // aquí ya solo puede ser "listo"
 *
 * 🧠 ANALOGÍA — el seguimiento del pedido a domicilio del 13: toda la casa mira la
 * misma app, y nadie abre la bolsa mientras dice «en camino».
 *
 * 🗣️ LAS PIEZAS
 * fase                    → la etiqueta que dice cuál de las tres formas es.
 * if (carga.fase === …)   → estrecha: dentro, TypeScript sabe qué campos hay.
 * () => Promise<string[]> → una función que, cuando termina, trae la lista.
 *
 * ⚠️ TRAMPA — en el contexto, null ya tiene dueño: significa «no hay Provider». Si
 * el Provider reparte null, su hook cree que falta.
 * ───────────────────────────────────────────────────────────────────────────── */

// EstadoCatalogo es un tipo que representa el estado del catálogo, que puede estar en fase de "cargando", "error" con un mensaje, o "listo" con una lista de productos.
type EstadoCatalogo =
  { fase: "cargando" } | { fase: "error"; mensaje: string } | { fase: "listo"; productos: string[] };

// CatalogoContext es un contexto que puede ser EstadoCatalogo o null, y empieza en null para indicar que no hay Provider presente.
export const CatalogoContext = createContext<EstadoCatalogo | null>(null);

// useCatalogo es un hook que permite filtrar el valor del contexto CatalogoContext y lanza un error si el valor es null.
// De esta forma el único valor que puede pasar a la siguiente etapa es un objeto con fase y productos o mensaje.
function useCatalogo(): EstadoCatalogo {
  const catalogo = useContext(CatalogoContext);
  if (catalogo === null) {
    throw new Error("useCatalogo debe usarse dentro de <CatalogoProvider>");
  }
  return catalogo;
}

/* 4) EstanteDeProductos — pinta el catálogo según su fase: «Cargando…» mientras
 * carga, el mensaje en un role="alert" si falló, y la lista cuando está listo.
 * Ahora, mientras carga, se cae.
 * ¿Por qué? En el starter, ¿qué hay en catalogo.productos mientras carga?
 * Con el starter, catalogo.productos era undefined porque la fase estaba en "cargando" y no había productos disponibles. Leer catalogo.productos no falla: da undefined. Lo que revienta es llamar a .map sobre ese undefined. Esto provoca que el componente falle al renderizar, ya que no puede manejar correctamente el estado de carga.
 */

// Componente TSX que muestra el catálogo de productos según su fase de carga.
export function EstanteDeProductos() {
  const catalogo = useCatalogo();
  return (
    <>
      {catalogo.fase === "cargando" && <p>Cargando…</p>}
      {catalogo.fase === "error" && <p role="alert">{catalogo.mensaje}</p>}
      {catalogo.fase === "listo" && (
        <ul>
          {catalogo.productos.map((producto) => (
            <li key={producto}>{producto}</li>
          ))}
        </ul>
      )}
    </>
  );
}

/* 5) CatalogoProvider — carga el catálogo con cargar y reparte en qué fase va.
 * Mientras carga, AvisoDeFase dice «Fase: cargando», y al llegar, «Fase: listo».
 * Ahora se cae con el error de useCatalogo, aunque AvisoDeFase está dentro del
 * Provider. AvisoDeFase ya está bien.
 * ¿Por qué? En el starter, ¿qué reparte CatalogoProvider mientras carga, y qué
 * entiende useCatalogo al verlo?
 * Con el starter, CatalogoProvider reparte null mientras carga, lo que hace que useCatalogo lance un error porque espera un valor de tipo EstadoCatalogo y no null. Esto provoca que AvisoDeFase falle al intentar acceder al contexto, ya que no hay un valor válido disponible durante la fase de carga.
 * useCatalogo entiende que falta el Provider, porque null ya significaba eso. Por eso su mensaje engaña.
 */

// type EstadoCatalogo = { fase: "cargando" } | { fase: "error"; mensaje: string } | { fase: "listo"; productos: string[] };

// CatalogoProvider es un componente que maneja el estado del catálogo de productos.
// Recibe una función cargar que devuelve una promesa con la lista de productos y reparte el estado de carga a sus hijos.
export function CatalogoProvider({
  cargar,
  children,
}: {
  cargar: () => Promise<string[]>;
  children: ReactNode;
}) {
  // Seteamos el estado inicial del catálogo como un objeto con fase "cargando".
  const [catalogo, setCatalogo] = useState<EstadoCatalogo>({
    fase: "cargando",
  });

  // Una vez montado el componente, ejecutamos el efecto para cargar los productos.
  useEffect(() => {
    // Bandera para ignorar la actualización del estado si el componente se desmonta antes de que la promesa se resuelva.
    let ignorar = false;

    // Llamamos a la función cargar que devuelve una promesa con la lista de productos.
    cargar()
      .then((productos) => {
        if (!ignorar) {
          setCatalogo({ fase: "listo", productos });
        }
      })
      // Si la promesa falla, actualizamos el estado a fase "error" con un mensaje, siempre y cuando no se haya desmontado el componente.
      .catch(() => {
        if (!ignorar) {
          setCatalogo({ fase: "error", mensaje: "No se pudo cargar el catálogo" });
        }
      });

    // La función de limpieza del efecto se ejecuta cuando el componente se desmonta, estableciendo la bandera ignorar a true para evitar actualizaciones de estado en un componente desmontado.
    return () => {
      ignorar = true;
    };
  }, [cargar]);

  return <CatalogoContext value={catalogo}>{children}</CatalogoContext>;
}

export function AvisoDeFase() {
  const catalogo = useCatalogo();
  return <p>Fase: {catalogo.fase}</p>;
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ARMARLO TÚ — tu DatasetProvider, en pequeño
 * ───────────────────────────────────────────────────────────────────────────── */

// Estado semana es un tipo que representa el estado de la semana, que puede estar en fase de "cargando", "error" con un mensaje, o "listo" con una lista de pedidos.
type EstadoSemana =
  { fase: "cargando" } | { fase: "error"; mensaje: string } | { fase: "listo"; pedidos: number[] };

// SemanaContext es un contexto que puede ser EstadoSemana o null, y empieza en null para indicar que no hay Provider presente.
const SemanaContext = createContext<EstadoSemana | null>(null);

function useSemana(): EstadoSemana {
  const semana = useContext(SemanaContext);
  if (semana === null) {
    throw new Error("useSemana debe usarse dentro de <SemanaProvider>");
  }
  return semana;
}

/* 6) SemanaProvider — carga la semana con cargar, una sola vez para los dos que la
 * leen, y reparte en qué fase va. Si cargar falla, la fase es error, con el mensaje
 * «No se pudo cargar la semana». Pinta lo que envuelve. La bandera ignorar del 5 va
 * también aquí, aunque el test no la mira.
 * ¿Por qué? TotalDeLaSemana y MejorDia leen los mismos pedidos. Con tu arreglo,
 * ¿cuántas veces se llama a cargar, y por qué?
 * Con mi arreglo, se llama a cargar solo una vez porque el estado de la semana se maneja en el componente SemanaProvider. Este componente utiliza un efecto que se ejecuta al montarse y llama a la función cargar para obtener los pedidos de la semana. Una vez que la promesa se resuelve, el estado se actualiza y se reparte a todos los componentes hijos que consumen el contexto SemanaContext. Por lo tanto, TotalDeLaSemana y MejorDia reciben los mismos datos sin necesidad de llamar a cargar nuevamente.
 */

// SemanaProvider es un componente que maneja el estado de la semana, osea los pedidos de la semana.
// Recibe una función cargar que devuelve una promesa con la lista de pedidos y reparte el estado de carga a sus hijos.
export function SemanaProvider({
  children,
  cargar,
}: {
  cargar: () => Promise<number[]>;
  children: ReactNode;
}) {
  // Seteamos el estado inicial de la semana como un objeto con fase "cargando".
  // Este useState aceptará tipos de EstadoSemana, que puede ser "cargando", "error" con un mensaje, o "listo" con una lista de pedidos.
  const [semana, setSemana] = useState<EstadoSemana>({ fase: "cargando" });

  // Una vez montado el componente, ejecutamos el efecto para cargar los pedidos de la semana.
  useEffect(() => {
    // Bandera para ignorar la actualización del estado si el componente se desmonta antes de que la promesa se resuelva.
    let ignorar = false;

    // Llamamos a la función cargar que devuelve una promesa con la lista de pedidos.
    cargar()
      .then((pedidos) => {
        if (!ignorar) {
          setSemana({ fase: "listo", pedidos });
        }
      })
      // Si la promesa falla, actualizamos el estado a fase "error" con un mensaje, siempre y cuando no se haya desmontado el componente.
      .catch(() => {
        if (!ignorar) {
          setSemana({ fase: "error", mensaje: "No se pudo cargar la semana" });
        }
      });

    // La función de limpieza del efecto se ejecuta cuando el componente se desmonta, estableciendo la bandera ignorar a true para evitar actualizaciones de estado en un componente desmontado.
    return () => {
      ignorar = true;
    };
    // Array de dependenciaas con cargar para que el efecto se ejecute solo cuando la función cargar cambie.
  }, [cargar]);

  return <SemanaContext.Provider value={semana}>{children}</SemanaContext.Provider>;
}

// Componente TSX que muestra el total de pedidos de la semana según su fase de carga.
function TotalDeLaSemana() {
  // Obtenemos el estado de la semana usando el hook useSemana.
  const semana = useSemana();
  // Renderizado condicional
  if (semana.fase === "cargando") {
    return <p>Cargando…</p>;
  }
  // Renderizado condicional
  if (semana.fase === "error") {
    return <p role="alert">{semana.mensaje}</p>;
  }
  // La petición salió bien, y la fase es "listo", así que podemos calcular el total de pedidos sumando los valores del array semana.pedidos usando reduce.
  return <p>Pedidos: {semana.pedidos.reduce((total, dia) => total + dia, 0)}</p>;
}

function MejorDia() {
  const semana = useSemana();
  if (semana.fase !== "listo") {
    return null;
  }
  return <p>Mejor día: {Math.max(...semana.pedidos)}</p>;
}

export function PaginaDeLaSemana({ cargar }: { cargar: () => Promise<number[]> }) {
  return (
    <SemanaProvider cargar={cargar}>
      <TotalDeLaSemana />
      <MejorDia />
    </SemanaProvider>
  );
}
