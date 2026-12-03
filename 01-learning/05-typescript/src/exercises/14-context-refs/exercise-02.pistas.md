# Pistas — exercise-02 · el contexto que puede faltar: null y un hook que lanza

Cuatro niveles por drill. Ábrelas **de una en una** y vuelve al archivo entre una y la
siguiente.

El 1 solo sale rojo en el compilador: al ejecutar, la sesión se ve bien. Del 2 al 5 salen rojos en
el test, y el 2, el 3 y el 5, además, en el compilador. El 4 usa tu useCarrito del 3: su error
cambia cuando arreglas el 3.

---

## Drill 1 — `UsuarioContext`

<details><summary>Pista 1 — conceptual</summary>

EstadoDeSesion funciona al ejecutar. Lo que falla es lo que TypeScript cree que puede llevar el
contexto.

</details>

<details><summary>Pista 2 — más concreta</summary>

createContext saca el tipo del valor por defecto, y de null saca null. Dile tú que lleva un Usuario
o nada, entre <>.

</details>

<details><summary>Pista 3 — lo que dice el compilador</summary>

```
error TS2322: Type 'Usuario' is not assignable to type 'null'.
```

Sale en el value del Provider de AppConSesion: un contexto que solo acepta null no puede recibir un
Usuario. El test pasa porque al ejecutar nadie comprueba los tipos.

</details>

<details><summary>Solución</summary>

```tsx
export const UsuarioContext = createContext<Usuario | null>(null);
```

Con <Usuario | null>, el Provider puede dar un Usuario, y quien lee sin Provider encima recibe null.
Es lo que hace el DatasetContext de Store Pulse.

</details>

## Drill 2 — `IconoCarrito`

<details><summary>Pista 1 — conceptual</summary>

Fuera del Provider, IconoCarrito recibe el valor por defecto del contexto. Mira cuál es.

</details>

<details><summary>Pista 2 — más concreta</summary>

Antes de leer carrito.items, comprueba si carrito es null. Si lo es, el icono enseña 0.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS18047: 'carrito' is possibly 'null'.
```

```
TypeError: Cannot read properties of null (reading 'items')
```

El compilador te lo avisa antes de ejecutar. El test lo confirma: fuera del Provider, carrito es null
y null no tiene items.

</details>

<details><summary>Solución</summary>

```tsx
export function IconoCarrito() {
  const carrito = useContext(CarritoContext);
  if (carrito === null) return <span>0</span>;
  return <span>{carrito.items.length}</span>;
}
```

Debajo del if, TypeScript ya sabe que carrito es un Carrito. Aquí el null es normal, porque el icono
también vive fuera de la tienda, así que se pinta un 0 en vez de lanzar un error.

</details>

## Drill 3 — `useCarrito`

<details><summary>Pista 1 — conceptual</summary>

La firma promete un Carrito, y useContext puede devolver null. Alguien tiene que decidir qué pasa con
ese null antes del return.

</details>

<details><summary>Pista 2 — más concreta</summary>

Guarda lo que devuelve useContext. Si es null, lanza un Error con el mensaje del enunciado. Si no,
devuélvelo.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS2322: Type 'Carrito | null' is not assignable to type 'Carrito'.
  Type 'null' is not assignable to type 'Carrito'.
```

```
AssertionError: expected [Function] to throw error including 'useCarrito debe usarse dentro de <Car…' but got 'Cannot read properties of null (readi…'
Expected: "useCarrito debe usarse dentro de <CarritoContext>"
Received: "Cannot read properties of null (reading 'items')"
```

Ya hay un error fuera del Provider, pero es el de null: sale en ResumenCarrito y no dice qué falta.

</details>

<details><summary>Solución</summary>

```tsx
export function useCarrito(): Carrito {
  const carrito = useContext(CarritoContext);
  if (carrito === null) {
    throw new Error("useCarrito debe usarse dentro de <CarritoContext>");
  }
  return carrito;
}
```

Ahora el null no sale del hook. Quien llama a useCarrito recibe siempre un Carrito, y si falta el
Provider, el error lo dice. Es el useDatasetState de Store Pulse.

</details>

## Drill 4 — `TiendaConCarrito`

<details><summary>Pista 1 — conceptual</summary>

Lee el mensaje del error entero: dice qué falta y quién lo pidió.

</details>

<details><summary>Pista 2 — más concreta</summary>

ResumenCarrito, en la cabecera, llama a useCarrito, y el Provider solo envuelve el catálogo. El
Provider tiene que envolver a los dos.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

Con tu useCarrito del 3 arreglado:

```
Error: useCarrito debe usarse dentro de <CarritoContext>
```

Con el starter del 3, el error es el de null:

```
TypeError: Cannot read properties of null (reading 'items')
```

</details>

<details><summary>Solución</summary>

```tsx
export function TiendaConCarrito() {
  const carrito: Carrito = { items: ["Casco", "Luces"] };

  return (
    <CarritoContext value={carrito}>
      <header>
        <ResumenCarrito />
      </header>
      <Catalogo />
    </CarritoContext>
  );
}
```

Es el drill 2 del 01, pero ahora con aviso. En el 01, la cabecera decía «Invitado» y nada te
avisaba. Aquí la guardia del 3 te dice qué falta.

</details>

## Drill 5 — `useFavoritos`

<details><summary>Pista 1 — conceptual</summary>

Son el 1 y el 3 juntos: el contexto necesita un tipo y un null, y el hook, una guardia.

</details>

<details><summary>Pista 2 — más concreta</summary>

createContext recibe el tipo Favoritos | null y el valor null. useFavoritos promete un Favoritos:
guarda lo que devuelve useContext, lanza el Error del enunciado si es null, y si no, lo devuelve.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS2554: Expected 1 arguments, but got 0.
error TS18046: 'favoritos' is of type 'unknown'.
```

```
AssertionError: expected [Function] to throw error including 'useFavoritos debe usarse dentro de <F…' but got 'Cannot read properties of undefined (…'
Expected: "useFavoritos debe usarse dentro de <FavoritosContext>"
Received: "Cannot read properties of undefined (reading 'ids')"
```

El primero sale en createContext(): en TypeScript, el valor por defecto es obligatorio. Tu
CartContext.jsx lo deja vacío porque en JavaScript nadie te lo pide.

</details>

<details><summary>Solución</summary>

```tsx
export const FavoritosContext = createContext<Favoritos | null>(null);

export function useFavoritos(): Favoritos {
  const favoritos = useContext(FavoritosContext);
  if (favoritos === null) {
    throw new Error("useFavoritos debe usarse dentro de <FavoritosContext>");
  }
  return favoritos;
}
```

El contexto pasa de «undefined y sin tipo» a «Favoritos o null». El hook pasa de devolver lo que
llegue a devolver siempre un Favoritos. Es el camino de tu useCart al useDatasetState de Store
Pulse.

</details>
