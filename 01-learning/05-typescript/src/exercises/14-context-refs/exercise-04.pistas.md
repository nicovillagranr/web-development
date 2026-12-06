# Pistas — exercise-04 · el Provider propio, otra vez, y la carga en el contexto

Cuatro niveles por drill. Ábrelas **de una en una** y vuelve al archivo entre una y la
siguiente.

Los seis salen rojos en el test. El 4, además, en el compilador. Del 1 al 3 son tu drill 5 del 03
con otros datos: si te atascas, ábrelo al lado.

---

## Drill 1 — `FiltrosProvider`

<details><summary>Pista 1 — conceptual</summary>

Es tu FavoritosProvider del 03 con categorías en vez de ids. FiltrosProvider no guarda nada ni
reparte nada: solo pinta lo que envuelve, y quien lo lee no encuentra el contexto.

</details>

<details><summary>Pista 2 — más concreta</summary>

Tres piezas, como en el 03: un useState con la lista de categorías, que empieza vacía; la función
alternar, que arma la lista nueva a partir de la de antes; y {children} dentro de FiltrosContext,
con marcadas y alternar en el value.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: useFiltros debe usarse dentro de <FiltrosProvider>
```

ResumenDeFiltros está escrito entre las etiquetas de FiltrosProvider, pero FiltrosProvider no pinta
ningún FiltrosContext: useFiltros recibe el null del valor por defecto.

</details>

<details><summary>Solución</summary>

```tsx
export function FiltrosProvider({ children }: { children: ReactNode }) {
  const [marcadas, setMarcadas] = useState<string[]>([]);
  const alternar = (categoria: string) =>
    setMarcadas((antes) => (antes.includes(categoria) ? antes.filter((c) => c !== categoria) : [...antes, categoria]));
  return <FiltrosContext value={{ marcadas, alternar }}>{children}</FiltrosContext>;
}
```

La lista vive en el useState de FiltrosProvider. includes decide: si ya está, filter arma una lista
sin ella; si no, el spread arma una con ella al final. Ninguna de las dos toca la de antes.

</details>

---

## Drill 2 — `CarritoProvider`

<details><summary>Pista 1 — conceptual</summary>

El mismo Provider del 1, pero el value lleva tres funciones en vez de una. Mira qué tiene que hacer
cada botón con la lista.

</details>

<details><summary>Pista 2 — más concreta</summary>

agregar arma la lista de antes con el producto al final. quitar arma la lista de antes sin ese
producto. vaciar no necesita mirar la de antes: la lista nueva siempre es la misma.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: useCarrito debe usarse dentro de <CarritoProvider>
```

Lo mismo que en el 1: CarritoProvider pinta sus children sin ningún CarritoContext alrededor.

</details>

<details><summary>Solución</summary>

```tsx
export function CarritoProvider({ children }: { children: ReactNode }) {
  const [productos, setProductos] = useState<string[]>([]);
  const valor: ValorCarrito = {
    productos,
    agregar: (producto) => setProductos((antes) => [...antes, producto]),
    quitar: (producto) => setProductos((antes) => antes.filter((p) => p !== producto)),
    vaciar: () => setProductos([]),
  };
  return <CarritoContext value={valor}>{children}</CarritoContext>;
}
```

Con el value anotado como ValorCarrito, TypeScript sabe qué recibe cada función y no hace falta
repetir los tipos. vaciar recibe un valor fijo, no una función: lo de antes no le importa.

</details>

---

## Drill 3 — `ComparadorProvider`

<details><summary>Pista 1 — conceptual</summary>

El starter de useComparador no lee ningún contexto: devuelve un objeto nuevo, siempre vacío, cada vez
que se llama. Por eso nada cambia, y por eso tampoco se queja fuera del Provider.

</details>

<details><summary>Pista 2 — más concreta</summary>

Tres cosas que escribir, en este orden: el contexto con createContext, que admite ValorComparador o
null y arranca en null; useComparador, que lo lee con useContext y lanza si le llega null; y
ComparadorProvider, como el del 2. comparar mira con includes si el modelo ya está antes de añadirlo.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: comparar añade el modelo: expect(element).toHaveTextContent()

Expected element to have text content:
  Comparando: Ruta
Received:
  Comparando: nada
```

Y cuando ya cambie la lista, el test pinta BarraComparador sola, sin Provider, y espera el error con
el texto exacto: «useComparador debe usarse dentro de &lt;ComparadorProvider&gt;».

</details>

<details><summary>Solución</summary>

```tsx
const ComparadorContext = createContext<ValorComparador | null>(null);

function useComparador(): ValorComparador {
  const valor = useContext(ComparadorContext);
  if (valor === null) throw new Error("useComparador debe usarse dentro de <ComparadorProvider>");
  return valor;
}

export function ComparadorProvider({ children }: { children: ReactNode }) {
  const [modelos, setModelos] = useState<string[]>([]);
  const valor: ValorComparador = {
    modelos,
    comparar: (modelo) => setModelos((antes) => (antes.includes(modelo) ? antes : [...antes, modelo])),
    limpiar: () => setModelos([]),
  };
  return <ComparadorContext value={valor}>{children}</ComparadorContext>;
}
```

El contexto arranca en null, y no en una lista vacía, porque null es la señal de que no hay Provider:
el hook la convierte en un error que dice dónde mirar. Una lista vacía por defecto haría lo que hacía
el starter: funcionar sin Provider, en silencio y sin cambiar nunca.

</details>

---

## Drill 4 — `EstanteDeProductos`

<details><summary>Pista 1 — conceptual</summary>

El catálogo es una de tres formas, y solo una de ellas trae productos. Mira qué forma tiene el
catálogo mientras carga.

</details>

<details><summary>Pista 2 — más concreta</summary>

Antes del map, pregunta por catalogo.fase, como en la SINTAXIS de la teoría: un return para cargando
y otro para error. Después de esos dos, TypeScript sabe que solo queda listo, y ahí sí hay
productos.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS2339: Property 'productos' does not exist on type 'EstadoCatalogo'.
  Property 'productos' does not exist on type '{ fase: "cargando"; }'.
error TS7006: Parameter 'producto' implicitly has an 'any' type.
```

```
TypeError: Cannot read properties of undefined (reading 'map')
```

El segundo error de tipos sale del primero: como TypeScript no sabe qué es productos, tampoco sabe qué
es cada producto.

</details>

<details><summary>Solución</summary>

```tsx
export function EstanteDeProductos() {
  const catalogo = useCatalogo();
  if (catalogo.fase === "cargando") return <p>Cargando…</p>;
  if (catalogo.fase === "error") return <p role="alert">{catalogo.mensaje}</p>;
  return (
    <ul>
      {catalogo.productos.map((producto) => (
        <li key={producto}>{producto}</li>
      ))}
    </ul>
  );
}
```

Cada if estrecha el tipo: dentro del segundo, catalogo es la forma con mensaje, y después de los dos
solo puede ser la forma con productos. Es tu StorePage (l.39-40) con otros nombres.

</details>

---

## Drill 5 — `CatalogoProvider`

<details><summary>Pista 1 — conceptual</summary>

AvisoDeFase sí está dentro del Provider, y aun así useCatalogo lanza el error de que falta. Mira qué
valor le llega a useCatalogo en el primer render, antes de que termine la carga.

</details>

<details><summary>Pista 2 — más concreta</summary>

El useState empieza en null, y ese null es lo que el Provider reparte mientras carga. Para
useCatalogo, null significa «no hay Provider». La carga que aún no llegó tiene su propia forma en
EstadoCatalogo.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
AssertionError: Mientras carga, CatalogoProvider tiene que repartir algo que no sea null:
expected [Function] to not throw an error but 'Error: useCatalogo debe usarse dentro de <CatalogoProvider>' was thrown
```

El compilador no se queja: CatalogoContext admite null, así que value={catalogo} con null es válido
para él. Quien lo malinterpreta es el hook.

</details>

<details><summary>Solución</summary>

```tsx
const [catalogo, setCatalogo] = useState<EstadoCatalogo>({ fase: "cargando" });
```

Sin el | null, el estado ya no puede ser null, y el primer render reparte { fase: "cargando" }. El
null queda solo para lo que significa en el contexto: que no hay Provider encima. Es el useState de
tu DatasetProvider, que empieza en { status: "loading" }.

</details>

---

## Drill 6 — `SemanaProvider`

<details><summary>Pista 1 — conceptual</summary>

Es tu DatasetProvider de Store Pulse en pequeño, y el 5 ya tiene casi todas sus piezas. Lo que cambia
es el tipo de los datos y el mensaje del error.

</details>

<details><summary>Pista 2 — más concreta</summary>

Recibe cargar además de children. Un useState de EstadoSemana que empieza en cargando; un useEffect
que llama a cargar, con then para listo y catch para error, la bandera ignorar y [cargar] en las
deps; y {children} dentro de SemanaContext, con el estado como value.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: useSemana debe usarse dentro de <SemanaProvider>
```

Si cargar se llama más de una vez, el test lo dice: «Los dos leen la misma carga: cargar se llama una
sola vez». Pasa si el useEffect se queda sin deps, porque entonces corre después de cada render.

</details>

<details><summary>Solución</summary>

```tsx
export function SemanaProvider({ cargar, children }: { cargar: () => Promise<number[]>; children: ReactNode }) {
  const [semana, setSemana] = useState<EstadoSemana>({ fase: "cargando" });

  useEffect(() => {
    let ignorar = false;

    cargar()
      .then((pedidos) => {
        if (!ignorar) setSemana({ fase: "listo", pedidos });
      })
      .catch(() => {
        if (!ignorar) setSemana({ fase: "error", mensaje: "No se pudo cargar la semana" });
      });

    return () => {
      ignorar = true;
    };
  }, [cargar]);

  return <SemanaContext value={semana}>{children}</SemanaContext>;
}
```

La carga vive en el Provider, así que pasa una vez y TotalDeLaSemana y MejorDia leen el mismo
resultado. Si cada uno cargara por su cuenta, serían dos peticiones y dos fases que pueden no
coincidir: lo que tu DatasetProvider explica en su comentario.

</details>
