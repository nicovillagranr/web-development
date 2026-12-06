# Pistas — exercise-05 · el ref como caja: un valor que sobrevive sin repintar

Cuatro niveles por drill. Ábrelas **de una en una** y vuelve al archivo entre una y la
siguiente.

El 1 solo sale rojo en el compilador: al ejecutar, ya funciona. Del 2 al 5 salen rojos en el test. El
2 y el 3, además, en pnpm lint, y el 4 deja un aviso de lint que apunta al arreglo que el test no
acepta (la TRAMPA de la teoría 2).

---

## Drill 1 — `EnvioSinRepetir`

<details><summary>Pista 1 — conceptual</summary>

La caja hace bien su trabajo al ejecutar. Lo que no cuadra es lo que TypeScript cree que cabe dentro,
y lo que tú le metes.

</details>

<details><summary>Pista 2 — más concreta</summary>

Sin el tipo entre &lt;&gt;, useRef deduce lo que puede guardar a partir del valor con el que empieza.
La caja empieza vacía, pero después guarda textos: el tipo tiene que admitir las dos cosas.

</details>

<details><summary>Pista 3 — lo que dice el compilador</summary>

```
error TS2322: Type 'string' is not assignable to type 'null'.
```

Sale en ultimo.current = texto. useRef(null) hizo una caja que solo admite null. En tu WizardModal,
useRef(null) funciona porque es JavaScript: nadie comprueba qué metes después.

</details>

<details><summary>Solución</summary>

```tsx
const ultimo = useRef<string | null>(null);
```

string | null dice las dos cosas que puede haber en la caja: nada todavía, o el último texto que se
mandó. El null del principio también sirve para la primera vez: ningún texto es igual a null, así que
el primero siempre se manda.

</details>

---

## Drill 2 — `BuscadorConEspera`

<details><summary>Pista 1 — conceptual</summary>

Cada tecla cambia texto, y cada cambio de estado es un render nuevo. Mira qué le pasa a espera en
cada render.

</details>

<details><summary>Pista 2 — más concreta</summary>

espera es una variable con let dentro del componente: nace de nuevo, en null, en cada render. Cuando
llega la segunda tecla, ya no tiene el id de la primera espera, así que no hay nada que cancelar. Lo
que tiene que sobrevivir al render va en la caja de useRef.

</details>

<details><summary>Pista 3 — lo que dicen el test y pnpm lint</summary>

```
AssertionError: Cada tecla cancela la espera anterior: una sola búsqueda: expected "vi.fn()" to be called 1 times, but got 3 times
```

```
error  Error: Cannot reassign variable after render completes   react-hooks/immutability
error  Error: Cannot modify local variables after render completes   react-hooks/immutability
```

El lint ve lo mismo que el test: cambias una variable del render cuando ese render ya terminó.

</details>

<details><summary>Solución</summary>

```tsx
const espera = useRef<number | null>(null);

function alEscribir(nuevo: string) {
  setTexto(nuevo);
  if (espera.current !== null) window.clearTimeout(espera.current);
  espera.current = window.setTimeout(() => buscar(nuevo), 500);
}
```

La caja es la misma en todos los renders, así que cuando llega la segunda tecla, espera.current
todavía tiene el id de la primera espera, y clearTimeout la cancela. Es el patrón de cualquier
buscador que espera a que termines de escribir.

</details>

---

## Drill 3 — `ContadorDeAperturas`

<details><summary>Pista 1 — conceptual</summary>

La caja sí cuenta las aperturas. Lo que falta es que alguien le diga a React que pinte de nuevo.

</details>

<details><summary>Pista 2 — más concreta</summary>

Cambiar .current no repinta. Un número que se ve en pantalla es estado: va en un useState, y se cambia
con su setter.

</details>

<details><summary>Pista 3 — lo que dicen el test y pnpm lint</summary>

```
Error: Lo que se pinta tiene que repintar al cambiar: expect(element).toHaveTextContent()

Expected element to have text content:
  Aperturas: 2
Received:
  Aperturas: 0
```

```
error  Error: Cannot access refs during render   react-hooks/refs
```

El lint lo marca en {aperturas.current}, dentro del JSX: leer la caja mientras se pinta.

</details>

<details><summary>Solución</summary>

```tsx
export function ContadorDeAperturas() {
  const [aperturas, setAperturas] = useState(0);

  return (
    <div>
      <p>Aperturas: {aperturas}</p>
      <button type="button" onClick={() => setAperturas((antes) => antes + 1)}>
        Abrir puerta
      </button>
    </div>
  );
}
```

La regla para elegir: si se ve en pantalla, useState; si solo lo necesitas para trabajar, como un id
o la última función, useRef.

</details>

---

## Drill 4 — `AsistenteDeAlta`

<details><summary>Pista 1 — conceptual</summary>

El listener se registra en el primer render, con []. La función avanzar que llama es la de ese
render, y con ella, el nombre de ese render.

</details>

<details><summary>Pista 2 — más concreta</summary>

Es la teoría 2 tal cual: una caja que empieza con avanzar, un useEffect sin deps que mete la avanzar
nueva en la caja después de cada render, y el listener llamando a la de la caja. Las [] del listener
se quedan como están.

</details>

<details><summary>Pista 3 — lo que dicen el test y pnpm lint</summary>

```
Error: Enter tiene que ver el nombre que acabas de escribir: expect(element).toHaveTextContent()

Expected element to have text content:
  Paso 2
Received:
  Paso 1
```

```
warning  React Hook useEffect has a missing dependency: 'avanzar'. Either include it or remove the dependency array   react-hooks/exhaustive-deps
```

Si haces lo que propone el aviso y pones avanzar en las deps, Enter avanza, pero el test falla con
«El listener del Enter se registra una sola vez: lo que cambia es la función que llama». Es la
TRAMPA de la teoría 2.

</details>

<details><summary>Solución</summary>

```tsx
const avanzarRef = useRef(avanzar);
useEffect(() => {
  avanzarRef.current = avanzar;
});

useEffect(() => {
  const alPulsar = (evento: KeyboardEvent) => {
    if (evento.key === "Enter") avanzarRef.current();
  };
  window.addEventListener("keydown", alPulsar);
  return () => window.removeEventListener("keydown", alPulsar);
}, []);
```

Es tu handleNextRef (WizardModal.jsx, l.23, 49-51 y 67). Aquí useRef(avanzar) no necesita el tipo
entre &lt;&gt;: empieza con una función, así que TypeScript deduce que guarda funciones como esa.

</details>

---

## Drill 5 — `PuertaAbierta`

<details><summary>Pista 1 — conceptual</summary>

Dos cosas que recordar entre renders: los segundos, que se ven, y el id del intervalo, que no se ve
pero hace falta para pararlo. Cada una va en su sitio.

</details>

<details><summary>Pista 2 — más concreta</summary>

Los segundos en un useState. El id en un useRef&lt;number | null&gt;: abrir no hace nada si ya hay id,
y si no, guarda el de window.setInterval; cerrar lo para con window.clearInterval y deja la caja en
null. Para el desmontaje, un useEffect con [] que devuelve esa misma parada.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

```
Error: Abrir cuenta un segundo cada segundo: expect(element).toHaveTextContent()

Expected element to have text content:
  Abierta: 2 s
Received:
  Abierta: 0 s
```

Después, el test pulsa «Abrir» con la puerta abierta, pulsa «Cerrar», y desmonta con la puerta
abierta. En los dos últimos cuenta los temporizadores pendientes: tienen que ser 0.

</details>

<details><summary>Solución</summary>

```tsx
export function PuertaAbierta() {
  const [segundos, setSegundos] = useState(0);
  const intervalo = useRef<number | null>(null);

  function parar() {
    if (intervalo.current !== null) window.clearInterval(intervalo.current);
    intervalo.current = null;
  }

  function abrir() {
    if (intervalo.current !== null) return;
    intervalo.current = window.setInterval(() => setSegundos((antes) => antes + 1), 1000);
  }

  useEffect(() => parar, []);

  return (
    <div>
      <p>Abierta: {segundos} s</p>
      <button type="button" onClick={abrir}>
        Abrir
      </button>
      <button type="button" onClick={parar}>
        Cerrar
      </button>
    </div>
  );
}
```

La caja hace dos trabajos: guarda el id para poder pararlo, y su null dice si la puerta está cerrada.
El useEffect con [] devuelve parar, así que React la llama al desmontar.

</details>
