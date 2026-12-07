# Pistas — exercise-04-rampa · el Provider propio, pieza a pieza

Cuatro niveles por peldaño. Ábrelas **de una en una** y vuelve al archivo entre una y la
siguiente.

En cada peldaño falla una sola pieza. Si dudas de cuál, compara el Provider del peldaño con el
de al lado: casi todo es igual.

---

## Peldaño 1 — `CascoProvider`

<details><summary>Pista 1 — conceptual</summary>

Que SelectorDeTallas esté escrito entre las etiquetas de CascoProvider no lo mete en el contexto.
Lo que cuenta es dónde lo pinta CascoProvider: mira su return.

</details>

<details><summary>Pista 2 — más concreta</summary>

TallasContext se cierra solo, con su `/>`, y {children} queda pintado a su lado, fuera. Lo que
envuelve el Provider tiene que ir entre la etiqueta de apertura de TallasContext y la de cierre.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: useTallas debe usarse dentro de un Provider de tallas
```

ResumenDeTallas llama a useTallas, y useTallas no encuentra ningún TallasContext por encima: le
llega el null del valor por defecto.

</details>

<details><summary>Solución</summary>

```tsx
return <TallasContext value={{ marcadas, alternar }}>{children}</TallasContext>;
```

Ahora SelectorDeTallas se pinta dentro de TallasContext, y todo lo que hay en él puede leer el
value con useTallas. Es la casa con el router: antes las habitaciones estaban en el patio.

</details>

---

## Peldaño 2 — `JerseyProvider`

<details><summary>Pista 1 — conceptual</summary>

La línea «En el Provider» la pinta JerseyProvider con su propia lista, y cuenta bien. Los demás no
leen esa lista: leen lo que les llega por el contexto. Mira qué les llega.

</details>

<details><summary>Pista 2 — más concreta</summary>

setMarcadas cambia la lista del useState y React repinta. Pero el value no reparte esa lista:
reparte una lista vacía escrita a mano, que vuelve a estar vacía en cada render.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
pulsar una talla la marca
Expected element to have text content:
  Tallas: S, L
Received:
  Tallas: ninguna
```

pnpm typecheck calla: una lista vacía cabe en el string[] que pide ValorMarcadas. Para TypeScript
el value tiene la forma correcta; lo que está mal es de dónde sale la lista.

</details>

<details><summary>Solución</summary>

```tsx
return (
  <TallasContext value={{ marcadas, alternar }}>
    <p>En el Provider: {marcadas.length}</p>
    {children}
  </TallasContext>
);
```

El value es lo único que reciben los que leen: si reparte la lista del useState, cada cambio de
esa lista les llega. Ahora la línea del Provider y el resumen cuentan lo mismo.

</details>

---

## Peldaño 3 — `GuantesProvider`

<details><summary>Pista 1 — conceptual</summary>

marcadas cambia de verdad, pero React no se entera. React solo repinta cuando se lo pide el setter
de un estado.

</details>

<details><summary>Pista 2 — más concreta</summary>

La lista tiene que vivir en un useState, y alternar la cambia con su setter, armando la nueva desde
la de antes. Además, una variable con let nace de nuevo en cada render: aunque React repintara,
volvería a estar vacía.

</details>

<details><summary>Pista 3 — lo que dicen el lint y el test</summary>

```
error  Error: Cannot reassign variable after render completes

Reassigning `marcadas` after render has completed can cause inconsistent behavior on subsequent
renders. Consider using state instead.
```

```
Expected element to have text content:
  Tallas: S, L
Received:
  Tallas: ninguna
```

</details>

<details><summary>Solución</summary>

```tsx
export function GuantesProvider({ children }: { children: ReactNode }) {
  const [marcadas, setMarcadas] = useState<string[]>([]);

  const alternar = (talla: string) =>
    setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));

  return <TallasContext value={{ marcadas, alternar }}>{children}</TallasContext>;
}
```

useState guarda la lista entre renders, y setMarcadas le avisa a React que cambió: React repinta
el Provider, el value lleva la lista nueva y los que leen se enteran.

</details>

---

## Peldaño 4 — `CulotteProvider`

<details><summary>Pista 1 — conceptual</summary>

En el banco y en el test va bien: el fallo es de tipos. Corre `pnpm typecheck` y mira qué tipo le
da TypeScript a la lista.

</details>

<details><summary>Pista 2 — más concreta</summary>

`useState([])` no dice qué va a guardar la lista. TypeScript ve una lista vacía y concluye que ahí
no cabe nada: `never[]`. Hay que decirle qué guarda, entre `<>`, al llamar a useState. En el
JavaScript de tu CartProvider no hacía falta.

</details>

<details><summary>Pista 3 — lo que dice tsc</summary>

```
error TS2345: Argument of type '(antes: never[]) => string[]' is not assignable to parameter of type 'SetStateAction<never[]>'.
error TS2345: Argument of type 'string' is not assignable to parameter of type 'never'.
```

El segundo es el `antes.includes(talla)`: en una lista de nada no se puede buscar un string.

</details>

<details><summary>Solución</summary>

```tsx
const [marcadas, setMarcadas] = useState<string[]>([]);
```

Con `<string[]>`, la lista empieza vacía pero TypeScript ya sabe que guarda strings, así que
includes, filter y el spread con una talla encajan.

</details>

---

## Peldaño 5 — `CalcetinesProvider`

<details><summary>Pista 1 — conceptual</summary>

alternar tiene dos caminos: añadir la talla o quitarla. ¿Cuántos tiene el starter?

</details>

<details><summary>Pista 2 — más concreta</summary>

Antes de armar la lista, alternar pregunta si la talla ya está, con includes. Si está, arma una
lista sin ella, con filter; si no, una con ella al final, con el spread.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
pulsarla otra vez la quita
Expected element to have text content:
  Tallas: L
Received:
  Tallas: S, L, S
```

</details>

<details><summary>Solución</summary>

```tsx
const alternar = (talla: string) =>
  setMarcadas((antes) => (antes.includes(talla) ? antes.filter((t) => t !== talla) : [...antes, talla]));
```

includes decide el camino. filter se queda con las tallas que no son esa; el spread copia la lista
de antes y añade la talla. Las dos arman una lista nueva.

</details>

---

## Peldaño 6 — `ZapatillasProvider`

<details><summary>Pista 1 — conceptual</summary>

React compara la lista de antes con la que le devuelves. Si es la misma lista, no repinta, aunque
por dentro tenga una talla más.

</details>

<details><summary>Pista 2 — más concreta</summary>

push mete la talla dentro de la lista de antes, y el starter devuelve esa misma lista. Para que
React vea el cambio, el camino de añadir tiene que devolver una lista nueva: la de antes copiada,
con la talla al final.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
pulsar una talla la marca
Expected element to have text content:
  Tallas: S, L
Received:
  Tallas: ninguna
```

</details>

<details><summary>Solución</summary>

```tsx
setMarcadas((antes) => {
  if (antes.includes(talla)) return antes.filter((t) => t !== talla);
  return [...antes, talla];
});
```

El spread arma una lista nueva y deja la de antes como estaba. React compara, ve otra lista y
repinta.

</details>

---

## Peldaño 7 — `ColoresContext`

<details><summary>Pista 1 — conceptual</summary>

Al ejecutar funciona: el fallo es de tipos, y está en el molde del contexto, no en el Provider.

</details>

<details><summary>Pista 2 — más concreta</summary>

`createContext(null)` no dice qué va a guardar el contexto, así que TypeScript saca el tipo del
valor por defecto: null, y nada más. Dile entre `<>` qué guarda: un ValorMarcadas, o null cuando
no hay Provider.

</details>

<details><summary>Pista 3 — lo que dice tsc</summary>

```
error TS2322: Type '{ marcadas: string[]; alternar: (color: string) => void; }' is not assignable to type 'null'.
```

Sale en el value de ColoresProvider: el molde solo acepta null, y le estás metiendo el objeto.

</details>

<details><summary>Solución</summary>

```tsx
const ColoresContext = createContext<ValorMarcadas | null>(null);
```

El molde acepta las dos cosas: el objeto que reparte el Provider, y el null del valor por defecto,
que useColores atrapa con su guardia.

</details>

---

## Peldaño 8 — `useFavoritos`

<details><summary>Pista 1 — conceptual</summary>

Sin ningún Provider encima, useContext devuelve el valor por defecto del contexto. ¿Cuál es el de
FavoritosContext?

</details>

<details><summary>Pista 2 — más concreta</summary>

useFavoritos tiene que mirar si lo que devuelve useContext es null y, si lo es, lanzar el error con
el mensaje del enunciado, antes de devolverlo. Es la misma guardia que ya tienen useTallas y
useColores.

</details>

<details><summary>Pista 3 — lo que dicen tsc y el test</summary>

```
error TS2322: Type 'ValorMarcadas | null' is not assignable to type 'ValorMarcadas'.
```

```
Expected: "useFavoritos debe usarse dentro de <FavoritosProvider>"
Received: "Cannot destructure property 'marcadas' of 'useFavoritos(...)' as it is null."
```

Sin guardia, el null llega hasta ContadorDeFavoritos, que intenta sacarle marcadas y revienta con
un error que no dice qué falta.

</details>

<details><summary>Solución</summary>

```tsx
function useFavoritos(): ValorMarcadas {
  const valor = useContext(FavoritosContext);
  if (valor === null) throw new Error("useFavoritos debe usarse dentro de <FavoritosProvider>");
  return valor;
}
```

Después del if, TypeScript sabe que valor ya no puede ser null, así que encaja con ValorMarcadas.
Y si falta el Provider, el error dice exactamente qué falta.

</details>

---

## Peldaño 9 — `TiendaConFavoritos`

<details><summary>Pista 1 — conceptual</summary>

Cada `<FavoritosProvider>` que pintas tiene su propio useState: su propia lista. ¿Cuántos hay en
el starter?

</details>

<details><summary>Pista 2 — más concreta</summary>

El contador y los botones tienen que estar dentro del mismo FavoritosProvider: uno solo, por encima
de header y main.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
la cabecera lee la misma lista que los botones
Expected element to have text content:
  Favoritos: 1
Received:
  Favoritos: 0
```

</details>

<details><summary>Solución</summary>

```tsx
export function TiendaConFavoritos() {
  return (
    <FavoritosProvider>
      <header>
        <ContadorDeFavoritos />
      </header>
      <main>
        <BotonFavorito modelo="Ruta" />
        <BotonFavorito modelo="Gravel" />
      </main>
    </FavoritosProvider>
  );
}
```

Un Provider, una lista. El contador y los botones leen la misma.

</details>

---

## Peldaño 10 — `MenuDeFavoritos`

<details><summary>Pista 1 — conceptual</summary>

useState usa su argumento solo la primera vez que se pinta el componente. Después lo ignora.

</details>

<details><summary>Pista 2 — más concreta</summary>

MenuDeFavoritos ya recibe la lista al día con useFavoritos, en cada render. No hace falta
guardarse una copia: pinta el largo de la lista directamente.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
el menú cuenta lo que hay ahora
Expected element to have text content:
  Favoritos: 2
Received:
  Favoritos: 0
```

</details>

<details><summary>Solución</summary>

```tsx
function MenuDeFavoritos() {
  const { marcadas } = useFavoritos();
  return <p>Favoritos: {marcadas.length}</p>;
}
```

Cuando la lista del Provider cambia, MenuDeFavoritos se vuelve a pintar y useFavoritos le da la
lista nueva. La copia del useState se quedaba con la primera.

</details>
