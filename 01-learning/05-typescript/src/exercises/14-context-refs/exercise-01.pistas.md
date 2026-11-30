# Pistas — exercise-01 · el contexto: crear, proveer y leer

Cuatro niveles por drill. Ábrelas **de una en una** y vuelve al archivo entre una y la
siguiente.

El 1 solo sale rojo en el compilador: al ejecutar, el tema sí es "claro" u "oscuro". Del 2 al 5
salen rojos en el test, y el 3, además, en el compilador.

La escalera del 5 (5a–5c) va al final, debajo del 5, como en el archivo. Los tres peldaños salen
rojos en el test, y el compilador calla en los tres.

---

## Drill 1 — `TemaContext`

<details><summary>Pista 1 — conceptual</summary>

Fondo funciona al ejecutar. Lo que falla es lo que TypeScript cree que lleva el contexto.

</details>

<details><summary>Pista 2 — más concreta</summary>

createContext saca el tipo del valor por defecto, y de "claro" saca string. Dile tú el tipo del
tema, entre <>.

</details>

<details><summary>Pista 3 — lo que dice el compilador</summary>

```
error TS7053: Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'Record<Tema, string>'.
  No index signature with a parameter of type 'string' was found on type 'Record<Tema, string>'.
```

FONDO solo tiene dos claves, claro y oscuro, y un string cualquiera no sirve de clave. El test
pasa porque al ejecutar el tema sí es una de las dos.

</details>

<details><summary>Solución</summary>

```ts
export const TemaContext = createContext<Tema>("claro");
```

Con <Tema>, el contexto lleva un Tema y useContext devuelve un Tema: FONDO[tema] ya es una de sus
dos claves. Y de paso, un Provider con value="gris" deja de compilar.

</details>

---

## Drill 2 — `AppConUsuario`

<details><summary>Pista 1 — conceptual</summary>

Los dos componentes leen el mismo contexto, pero solo uno está dentro del Provider.

</details>

<details><summary>Pista 2 — más concreta</summary>

useContext busca el Provider más cercano por encima. Sube el Provider para que envuelva la cabecera
y el menú.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: La cabecera también tiene que oír el nombre: tiene que estar dentro del Provider: expect(element).toHaveTextContent()
Expected element to have text content:
  Hola, Nico
Received:
  Hola, Invitado
```

El compilador calla: un componente fuera del Provider es código válido, solo que lee el valor por
defecto.

</details>

<details><summary>Solución</summary>

```tsx
<UsuarioContext value={nombre}>
  <header>
    <Saludo />
  </header>
  <aside>
    <MenuDeCuenta />
  </aside>
</UsuarioContext>
```

Saludo estaba al lado del Provider, no dentro. Subía por el árbol, no encontraba ninguno y leía el
valor por defecto, «Invitado».

</details>

---

## Drill 3 — `AppDeAdmin`

<details><summary>Pista 1 — conceptual</summary>

Insignia lee lo que da el Provider, no una mezcla con el valor por defecto.

</details>

<details><summary>Pista 2 — más concreta</summary>

El value tiene que ser un Sesion entero: nombre y rol.

</details>

<details><summary>Pista 3 — lo que dicen el compilador y el test</summary>

```
error TS2741: Property 'rol' is missing in type '{ nombre: string; }' but required in type 'Sesion'.
```

```
Error: El rol no sale del valor por defecto: el Provider tiene que dar el objeto entero: expect(element).toHaveTextContent()
Expected element to have text content:
  Nico · admin
Received:
  Nico ·
```

</details>

<details><summary>Solución</summary>

```tsx
<SesionContext value={{ nombre: "Nico", rol: "admin" }}>
```

Las llaves de fuera son las de JSX; las de dentro, el objeto. El value sustituye entero al valor
por defecto: si no trae rol, Insignia no tiene rol, aunque el valor por defecto sí lo tenga.

</details>

---

## Drill 4 — `AppConTema`

<details><summary>Pista 1 — conceptual</summary>

El botón cambia el estado, pero el Provider no se entera.

</details>

<details><summary>Pista 2 — más concreta</summary>

El value del Provider está escrito a mano. Dale el estado.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: Al pulsar, el Provider tiene que dar el tema nuevo: expect(element).toHaveTextContent()
Expected element to have text content:
  Tema oscuro
Received:
  Tema claro
```

El compilador calla: "claro" es un valor válido para el contexto.

</details>

<details><summary>Solución</summary>

```tsx
<TemaContext value={tema}>
```

Al pulsar, el estado cambia y AppConTema vuelve a pintar. Ahora el Provider da el tema nuevo, y
React repinta a Fondo, que lo lee.

</details>

---

## Drill 5 — `Pagina`

<details><summary>Pista 1 — conceptual</summary>

Faltan dos cosas: que alguien provea el idioma y que Enlace lo lea.

</details>

<details><summary>Pista 2 — más concreta</summary>

Pagina envuelve lo que pinta en un Provider de IdiomaContext con su idioma. Enlace lee el contexto
con useContext y elige su texto de INICIO con él.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: Pagina va en inglés: el enlace tiene que decir «Home»: expect(element).toHaveTextContent()
Expected element to have text content:
  Home
Received:
  Inicio
```

Después, el test monta Enlace solo, dentro de un IdiomaContext en inglés: si Enlace recibe el
idioma por una prop, esa parte falla.

</details>

<details><summary>Solución</summary>

```tsx
export function Enlace() {
  const idioma = useContext(IdiomaContext);
  return <a href="/">{INICIO[idioma]}</a>;
}

export function Pagina({ idioma }: { idioma: Idioma }) {
  return (
    <IdiomaContext value={idioma}>
      <nav lang={idioma}>
        <Menu />
      </nav>
    </IdiomaContext>
  );
}
```

Menu no se entera de nada: el idioma va de Pagina a Enlace por el contexto. Es lo que hace tu
DatasetProvider con las pantallas de Store Pulse.

</details>

---

## Peldaño 5a — `Bienvenida`

<details><summary>Pista 1 — conceptual</summary>

Bienvenida está dentro del Provider, y aun así no se entera. Mira de dónde saca el idioma ahora.

</details>

<details><summary>Pista 2 — más concreta</summary>

Ahora lo saca del valor por defecto de su prop, que nadie le pasa. Tiene que leerlo del contexto con
useContext, como tu Enlace del 5, y quedarse sin la prop.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: Portada va en inglés: Bienvenida tiene que decir «Welcome»: expect(element).toHaveTextContent()
Expected element to have text content:
  Welcome
Received:
  Bienvenido
```

El compilador calla: una prop opcional con valor por defecto es legal aunque nadie la pase. Después,
el test monta Bienvenida sola dentro de un IdiomaContext en inglés: si Portada le pasa el idioma por
una prop, esa parte falla.

</details>

<details><summary>Solución</summary>

```tsx
export function Bienvenida() {
  const idioma = useContext(IdiomaContext);
  return <h2>{BIENVENIDA[idioma]}</h2>;
}
```

El Provider de Portada ya estaba bien puesto. Lo que faltaba era que Bienvenida lo leyera: sin
useContext, el Provider de encima no le da nada, y Bienvenida se quedaba con el "es" de su prop.

</details>

## Peldaño 5b — `PaginaDeAyuda`

<details><summary>Pista 1 — conceptual</summary>

Mira quién usa el idioma para pintar algo, y quién solo lo lleva de un lado a otro.

</details>

<details><summary>Pista 2 — más concreta</summary>

EnlaceDeAyuda lee el idioma con useContext. MenuDeAyuda deja de leerlo y de pasarlo: le basta con
pintar el enlace.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: El enlace del pie también está dentro del Provider: tiene que leer el idioma él solo: expect(element).toHaveTextContent()
Expected element to have text content:
  Help
Received:
  Ayuda
```

El del menú ya dice «Help», porque MenuDeAyuda se lo pasa. El del pie no tiene quien se lo pase. Si
le quitas la prop a EnlaceDeAyuda antes de tocar MenuDeAyuda, el compilador te lleva a MenuDeAyuda.

</details>

<details><summary>Solución</summary>

```tsx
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
```

Ahora el idioma lo tocan PaginaDeAyuda, que lo provee, y EnlaceDeAyuda, que lo lee. MenuDeAyuda no
se entera: no llama a useContext, y no le hace falta, porque no pinta nada con el idioma.

</details>

## Peldaño 5c — `Dispositivo`

<details><summary>Pista 1 — conceptual</summary>

Son las tres piezas del 5: alguien provee el clima, los que lo pintan lo leen, y los de en medio se
olvidan de él.

</details>

<details><summary>Pista 2 — más concreta</summary>

Dispositivo envuelve lo que pinta en un Provider de ClimaContext con su clima. BarraDeEstado y
TarjetaClima lo leen con useContext. PantallaPrincipal y Cabecera dejan de recibirlo y de pasarlo.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: La tarjeta tiene que enseñar el clima de Dispositivo, no el de relleno: expect(element).toHaveTextContent()
Expected element to have text content:
  24 °C, de noche
Received:
  0 °C, de día
```

La barra ya dice «24°», porque Dispositivo se lo pasa directo. Después, el test monta
PantallaPrincipal sola dentro de un ClimaContext de 30 °C de día: si la arreglas pasando el clima por
props, esa parte falla.

</details>

<details><summary>Solución</summary>

```tsx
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
    <ClimaContext value={clima}>
      <section>
        <BarraDeEstado />
        <PantallaPrincipal />
      </section>
    </ClimaContext>
  );
}
```

Llaman a useContext dos componentes, BarraDeEstado y TarjetaClima, y los dos pintan el clima.
PantallaPrincipal y Cabecera solo estaban de paso. En tu Smart-Cooler serían TopBar y CardWeather,
y Screens, Screen1, Header y Nav dejarían de recibir weather.

</details>
