# Pistas — exercise-03 · un value con estado y funciones, y el Provider propio

Cuatro niveles por drill. Ábrelas **de una en una** y vuelve al archivo entre una y la
siguiente.

El 1 solo sale rojo en el compilador: al ejecutar, agregar sí recibe el producto. Del 2 al 5 salen
rojos en el test, y el 3, además, en el compilador. El 4 usa tu ComparadorProvider del 3: hasta que
arregles el 3, también da el error del 3.

La escalera del 3 (3a–3c) va entre el 3 y el 4. El 3a y el 3c salen rojos en el test y en el
compilador; el 3b, solo en el test.

---

## Drill 1 — `ValorCarrito`

<details><summary>Pista 1 — conceptual</summary>

Al ejecutar, BotonAgregar funciona. Lo que no cuadra es lo que el tipo dice de agregar y cómo se
usa.

</details>

<details><summary>Pista 2 — más concreta</summary>

BotonAgregar llama a agregar con un producto, y Tienda la escribe recibiendo un producto. El tipo
tiene que decir lo mismo: qué recibe y qué devuelve.

</details>

<details><summary>Pista 3 — lo que dice el compilador</summary>

```
error TS2554: Expected 0 arguments, but got 1.
error TS2322: Type '(producto: string) => void' is not assignable to type '() => void'.
  Target signature provides too few arguments. Expected 1 or more, but got 0.
```

El primero sale en BotonAgregar y el segundo en el value de Tienda. Los dos vienen de la misma línea
del tipo. El test pasa porque JavaScript no comprueba cuántos argumentos recibe una función.

</details>

<details><summary>Solución</summary>

```tsx
type ValorCarrito = {
  items: string[];
  agregar: (producto: string) => void;
};
```

El tipo de una función dice qué recibe y qué devuelve. Con () => void, TypeScript entiende que
agregar no recibe nada, así que el producto de BotonAgregar sobra y la función de Tienda no encaja.

</details>

## Drill 2 — `ContadorCarrito`

<details><summary>Pista 1 — conceptual</summary>

El carrito del contexto sí cambia al pulsar. Lo que no cambia es el número que pinta el contador.

</details>

<details><summary>Pista 2 — más concreta</summary>

useState(items.length) guarda el número del primer render y no lo vuelve a mirar. ContadorCarrito
no necesita estado propio: puede pintar el largo de items directamente.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: El contador tiene que leer el carrito del contexto, no una copia: expect(element).toHaveTextContent()
Expected element to have text content:
  Carrito: 1
Received:
  Carrito: 0
```

El compilador calla: copiar un número a un useState es legal.

</details>

<details><summary>Solución</summary>

```tsx
export function ContadorCarrito() {
  const { items } = useCarrito();
  return <p>Carrito: {items.length}</p>;
}
```

Cuando agregar cambia el estado de Tienda, el value es otro y React vuelve a pintar a los que leen
el contexto. Si el contador pinta items.length, el número sale del carrito de ese render. La copia en
useState se quedaba con el 0 del primero.

</details>

## Drill 3 — `ComparadorProvider`

<details><summary>Pista 1 — conceptual</summary>

TiendaDeBicis le pone cosas entre las etiquetas a ComparadorProvider, pero ComparadorProvider no las
recibe ni las pinta.

</details>

<details><summary>Pista 2 — más concreta</summary>

ComparadorProvider recibe children, de tipo ReactNode, y los pinta entre las etiquetas del Provider
de ComparadorContext.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS2559: Type '{ children: Element[]; }' has no properties in common with type 'IntrinsicAttributes'.
```

```
AssertionError: ComparadorProvider tiene que pintar lo que va entre sus etiquetas: expected null not to be null
```

El compilador lo dice en TiendaDeBicis: le pasa children a un componente que no recibe props.

</details>

<details><summary>Solución</summary>

```tsx
export function ComparadorProvider({ children }: { children: ReactNode }) {
  const [modelos, setModelos] = useState<string[]>([]);
  const valor: ValorComparador = {
    modelos,
    comparar: (modelo) => setModelos((antes) => [...antes, modelo]),
  };

  return <ComparadorContext value={valor}>{children}</ComparadorContext>;
}
```

Lo que va entre las etiquetas llega como children, y {children} dice dónde se pinta. Ahora quien
usa ComparadorProvider solo envuelve, como con tu CartProvider.

</details>

---

## Peldaño 3a — `MarcoDeOfertas`

<details><summary>Pista 1 — conceptual</summary>

PaginaDeOfertas le pone un párrafo entre las etiquetas a MarcoDeOfertas. Mira si MarcoDeOfertas
recibe algo.

</details>

<details><summary>Pista 2 — más concreta</summary>

Lo que va entre las etiquetas le llega al componente como una prop más, que se llama children. Si no
la recibe, se pierde. Recíbela, con su tipo ReactNode, y píntala debajo del título.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS2559: Type '{ children: Element; }' has no properties in common with type 'IntrinsicAttributes'.
```

```
AssertionError: MarcoDeOfertas tiene que pintar lo que va entre sus etiquetas: expected null not to be null
```

IntrinsicAttributes son las props que acepta cualquier componente, como key. El compilador te dice
que le pasas children a un componente que no recibe props. Es el mismo error que daba el starter del 3.

</details>

<details><summary>Solución</summary>

```tsx
function MarcoDeOfertas({ children }: { children: ReactNode }) {
  return (
    <section>
      <h2>Ofertas</h2>
      {children}
    </section>
  );
}
```

El párrafo llega como children, y {children} dice dónde se pinta: debajo del título.

</details>

## Peldaño 3b — `SesionProvider`

<details><summary>Pista 1 — conceptual</summary>

SesionProvider sí recibe sus children y sí los pinta. Mira dónde: si Saludo está dentro de la casa
o en el patio.

</details>

<details><summary>Pista 2 — más concreta</summary>

SesionContext es una etiqueta cerrada en sí misma, y {children} va al lado. Para que Saludo tenga el
valor, {children} tiene que ir entre las etiquetas de SesionContext.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: useSesion debe usarse dentro de <SesionContext>
```

El compilador calla: pintar children fuera del Provider es legal. Saludo se pinta, pero sin ningún
SesionContext encima, y su hook lanza.

</details>

<details><summary>Solución</summary>

```tsx
function SesionProvider({ nombre, children }: { nombre: string; children: ReactNode }) {
  return <SesionContext value={{ nombre }}>{children}</SesionContext>;
}
```

Recibir children no basta: dónde lo pintas decide si queda dentro del Provider o al lado.

</details>

## Peldaño 3c — `AppSportMindset`

<details><summary>Pista 1 — conceptual</summary>

CartProvider está bien: recibe children y los pinta dentro de CartContext. Mira qué le pone
AppSportMindset entre sus etiquetas.

</details>

<details><summary>Pista 2 — más concreta</summary>

`<CartProvider />` es una etiqueta cerrada en sí misma: no le pone nada dentro. La cabecera y el
main van al lado, fuera del Provider. Tienen que ir entre sus etiquetas, como en tu App.jsx.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS2741: Property 'children' is missing in type '{}' but required in type '{ children: ReactNode; }'.
```

```
Error: useCart debe usarse dentro de <CartProvider>
```

Es el error del 3 al revés. Allí le dabas children a un componente que no los pedía; aquí
CartProvider los pide y no le das ninguno.

</details>

<details><summary>Solución</summary>

```tsx
export function AppSportMindset() {
  return (
    <CartProvider>
      <header>
        <HeaderCart />
      </header>
      <main>
        <DetailsProduct producto="Casco" />
      </main>
    </CartProvider>
  );
}
```

Lo que escribes entre las etiquetas de CartProvider es su children. Es lo que hace tu App.jsx con el
Header y las rutas.

</details>

---

## Drill 4 — `TiendaPartida`

<details><summary>Pista 1 — conceptual</summary>

Cuenta cuántas veces se pinta ComparadorProvider, y piensa cuántos useState hay entonces.

</details>

<details><summary>Pista 2 — más concreta</summary>

Cada ComparadorProvider tiene su propia lista. La barra y los botones tienen que estar dentro del
mismo: uno solo que envuelva la cabecera y el main.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

Con tu ComparadorProvider del 3 arreglado:

```
Error: La barra tiene que ver lo que comparan los botones: un solo Provider para los dos: expect(element).toHaveTextContent()
Expected element to have text content:
  Comparando: 2
Received:
  Comparando: 0
```

</details>

<details><summary>Solución</summary>

```tsx
export function TiendaPartida() {
  return (
    <ComparadorProvider>
      <header>
        <BarraComparador />
      </header>
      <main>
        <BotonComparar modelo="Ruta" />
        <BotonComparar modelo="Montaña" />
      </main>
    </ComparadorProvider>
  );
}
```

En el starter había dos casas, cada una con su router: los botones cambiaban la lista de abajo y la
barra leía la de arriba, que seguía vacía. Con un solo Provider hay una sola lista.

</details>

## Drill 5 — `FavoritosProvider`

<details><summary>Pista 1 — conceptual</summary>

Es el ComparadorProvider del 3, con otra función: alternar no siempre añade.

</details>

<details><summary>Pista 2 — más concreta</summary>

Un useState con los ids, que empieza vacío. El value lleva ids y alternar: si el id ya está, la
lista nueva es la de antes sin él (filter); si no, la de antes con él. Y el Provider de
FavoritosContext pinta children.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: useFavoritos debe usarse dentro de <FavoritosProvider>
```

Es la guardia del 02: el starter pinta children sin ningún Provider, así que ContadorFavoritos no
encuentra el contexto.

</details>

<details><summary>Solución</summary>

```tsx
export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<number[]>([]);
  const valor: ValorFavoritos = {
    ids,
    alternar: (id) =>
      setIds((antes) => (antes.includes(id) ? antes.filter((otro) => otro !== id) : [...antes, id])),
  };

  return <FavoritosContext value={valor}>{children}</FavoritosContext>;
}
```

La lista vive en el useState de FavoritosProvider, y llega a BotonFavorito por el contexto: el
botón la lee con useFavoritos, y alternar la cambia para todos los que la leen.

</details>
