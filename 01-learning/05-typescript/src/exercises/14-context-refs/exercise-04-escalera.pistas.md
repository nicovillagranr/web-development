# Pistas — exercise-04-escalera · las funciones que cambian la lista, pieza a pieza

Cuatro niveles por peldaño. Ábrelas **de una en una** y vuelve al archivo entre una y la
siguiente.

En cada peldaño falla una sola pieza. Los peldaños 1–4 son JavaScript sin React: la tarjeta del
banco pinta lo que devuelve tu función, y eso suele bastar para ver qué falla.

---

## Peldaño 1 — `estaEnLaLista`

<details><summary>Pista 1 — conceptual</summary>

Lee el starter en voz alta: «devuelve si el elemento de la posición 0 es producto». ¿Y el resto de
la lista?

</details>

<details><summary>Pista 2 — más concreta</summary>

Hace falta una pregunta que recorra la lista entera, no un elemento suelto. Es la primera de las
tres piezas de la Teoría A.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

typecheck calla: `lista[0] === producto` es un boolean, justo lo que promete la firma. El fallo solo
se ve al ejecutar:

```
AssertionError: «Luces» es el segundo de la lista: expected false to be true
```

</details>

<details><summary>Solución</summary>

```ts
return lista.includes(producto);
```

includes recorre la lista entera y devuelve true en cuanto encuentra producto. Es lo mismo que hace
BotonDeCategoria en tu drill 1 con `marcadas.includes(categoria)`.

</details>

---

## Peldaño 2 — `sinEste`

<details><summary>Pista 1 — conceptual</summary>

filter no decide qué quitar: decide qué dejar. Mira con qué productos da true la prueba del starter.

</details>

<details><summary>Pista 2 — más concreta</summary>

La prueba tiene que dar true con todos menos con producto, y false justo con él. Basta cambiar el
operador de la comparación.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

typecheck calla: la prueba devuelve un boolean con los dos operadores. El test:

```
AssertionError: fuera «Luces», y el resto en su orden: expected [ 'Luces' ] to deeply equal [ 'Casco', 'Candado' ]
```

</details>

<details><summary>Solución</summary>

```ts
return lista.filter((p) => p !== producto);
```

filter llama a la prueba tres veces: con «Casco» da true y se queda, con «Luces» da false y se queda
fuera, con «Candado» da true y se queda. Es tu quitar del drill 2.

</details>

---

## Peldaño 3 — `conEste`

<details><summary>Pista 1 — conceptual</summary>

Mira la tarjeta del banco: el primer elemento de la lista nueva es otra lista. Has metido la de antes
entera, con sus corchetes.

</details>

<details><summary>Pista 2 — más concreta</summary>

Hay que sacar los elementos de lista antes de ponerlos en la nueva. La pieza son tres puntos delante
de lista.

</details>

<details><summary>Pista 3 — lo que dice typecheck</summary>

```
error TS2322: Type 'string[]' is not assignable to type 'string'.
```

La firma promete string[], una lista de strings. El primer elemento de `[lista, producto]` es un
string[], no un string.

</details>

<details><summary>Solución</summary>

```ts
return [...lista, producto];
```

`...lista` saca «Casco» de su lista y lo pone en la nueva, y detrás va producto. Es vaciar la bolsa
dentro de la nueva, en vez de meter la bolsa entera. La de antes no se toca.

</details>

---

## Peldaño 4 — `conLuces`

<details><summary>Pista 1 — conceptual</summary>

Busca en cambiarLista la línea donde se llama a cambio. Ahí es cuando tu flecha recibe prevLista.

</details>

<details><summary>Pista 2 — más concreta</summary>

Lo que devuelve tu flecha es lo que devuelve cambiarLista, y con eso lo que devuelve conLuces. La
flecha del starter devuelve prevLista tal cual: tiene que devolver la lista nueva, armada como en el
peldaño 3.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

typecheck calla: `(prevLista) => prevLista` recibe un string[] y devuelve un string[], que es lo que
pide cambio. El test:

```
AssertionError: el carrito, y «Luces» al final: expected [ 'Casco' ] to deeply equal [ 'Casco', 'Luces' ]
```

</details>

<details><summary>Solución</summary>

```ts
return cambiarLista(carrito, (prevLista) => [...prevLista, "Luces"]);
```

cambiarLista llama a tu flecha con carrito (en `return cambio(lista)`), la flecha arma la lista nueva
y cambiarLista la devuelve. setProductos hace lo mismo con la flecha de tu agregar: el valor de
prevProductos no lo pones tú, lo pone React.

</details>

---

## Peldaño 5 — `PackDeSeguridad`

<details><summary>Pista 1 — conceptual</summary>

Las dos líneas usan productos. ¿Cuánto vale productos mientras dura el clic? Está en LAS PIEZAS de la
Teoría B.

</details>

<details><summary>Pista 2 — más concreta</summary>

productos es la foto de este render: vale [] en las dos líneas. La segunda arma su lista desde esa
foto, sin Casco, y pisa a la primera. Cada cambio tiene que armarse sobre lo que dejó el anterior: en
las dos líneas, una flecha.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

typecheck calla: `[...productos, "Casco"]` es un string[], que setProductos acepta. El test:

```
Error: un clic suma Casco y Luces: expect(element).toHaveTextContent()

Expected element to have text content:
  Carrito: Casco, Luces
Received:
  Carrito: Luces
```

</details>

<details><summary>Solución</summary>

```tsx
const agregarPack = () => {
  setProductos((prevProductos) => [...prevProductos, "Casco"]);
  setProductos((prevProductos) => [...prevProductos, "Luces"]);
};
```

React apunta las dos flechas y las llama en orden: la primera recibe [] y devuelve [Casco]; la segunda
recibe [Casco] y devuelve [Casco, Luces]. Son las dos instrucciones de la analogía. «Vaciar» no
necesita flecha: [] no depende de lo que hubiera antes.

</details>

---

## Peldaño 6 — `CarritoDeLaTienda`

<details><summary>Pista 1 — conceptual</summary>

Con llaves, la flecha es una cocina: el plato está hecho, pero ¿quién lo saca? Es la Teoría C.

</details>

<details><summary>Pista 2 — más concreta</summary>

La lista nueva se arma, pero no sale de la flecha, así que la flecha devuelve undefined. Valen dos
arreglos: un return delante de la lista, o quitar las llaves y el ; de dentro.

</details>

<details><summary>Pista 3 — lo que dice typecheck</summary>

```
error TS2345: Argument of type '(prevProductos: string[]) => void' is not assignable to parameter of type 'SetStateAction<string[]>'.
  Type '(prevProductos: string[]) => void' is not assignable to type '(prevState: string[]) => string[]'.
    Type 'void' is not assignable to type 'string[]'.
```

void es «esta flecha no devuelve nada»; setProductos pide una flecha que devuelva un string[]. El lint
marca la misma línea: `Expected an assignment or function call and instead saw an expression`. Al
ejecutar, el test dice `TypeError: Cannot read properties of undefined (reading 'length')`.

</details>

<details><summary>Solución</summary>

```tsx
setProductos((prevProductos) => [...prevProductos, producto]);
```

Sin llaves, la flecha devuelve la lista nueva. Con el starter devolvía undefined: React lo guardó como
productos, y `productos.length` reventó en el siguiente render.

</details>

---

## Peldaño 7 — `FiltrosDeRuta`

<details><summary>Pista 1 — conceptual</summary>

Sigue el camino con la lista vacía: pulsas «Ruta», ¿qué da `prevMarcadas.includes("Ruta")`?

</details>

<details><summary>Pista 2 — más concreta</summary>

includes da false, así que la flecha va por el else: filter sobre una lista vacía devuelve otra lista
vacía. Los dos caminos están cambiados: si ya está, toca quitarla; si no está, añadirla.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

typecheck calla: los dos caminos devuelven un string[]. El test:

```
Error: pulsar una categoría que no está la añade: expect(element).toHaveTextContent()

Expected element to have text content:
  Filtros: Ruta, Urbana
Received:
  Filtros: ninguno
```

</details>

<details><summary>Solución</summary>

```tsx
setMarcadas((prevMarcadas) => {
  if (prevMarcadas.includes(categoria)) {
    return prevMarcadas.filter((c) => c !== categoria);
  } else {
    return [...prevMarcadas, categoria];
  }
});
```

Si ya está, filter la deja fuera; si no está, el spread la añade al final. Es tu alternar del drill 1,
línea por línea.

</details>

---

## Peldaño 8 — `ChecklistDeSalida`

<details><summary>Pista 1 — conceptual</summary>

Es tu alternar del drill 1 con otros nombres. Hacen falta tres cosas: un estado para los listos, una
función alternar que le pase una flecha a su setter, y que cada botón la llame con su objeto.

</details>

<details><summary>Pista 2 — más concreta</summary>

listos pasa a salir de un useState<string[]>([]). alternar(objeto) llama a setListos con una flecha:
si prevListos ya incluye objeto, devuelve la lista sin él (filter); si no, la lista con él al final
(spread). Cada onPulsar llama a alternar con su objeto.

</details>

<details><summary>Pista 3 — lo que dice el test</summary>

typecheck calla: el starter es correcto en tipos, solo que no cambia nada. listos es una const vacía
y onPulsar no hace nada. El test:

```
Error: pulsar uno lo marca: expect(element).toHaveTextContent()

Expected element to have text content:
  Listo: Casco, Agua
Received:
  Listo: nada
```

</details>

<details><summary>Solución</summary>

```tsx
export function ChecklistDeSalida() {
  const [listos, setListos] = useState<string[]>([]);

  const alternar = (objeto: string) => {
    setListos((prevListos) => {
      if (prevListos.includes(objeto)) {
        return prevListos.filter((o) => o !== objeto);
      }
      return [...prevListos, objeto];
    });
  };

  return (
    <div>
      <ResumenDeSalida listos={listos} />
      <BotonDeSalida objeto="Casco" listo={listos.includes("Casco")} onPulsar={() => alternar("Casco")} />
      <BotonDeSalida objeto="Luces" listo={listos.includes("Luces")} onPulsar={() => alternar("Luces")} />
      <BotonDeSalida objeto="Agua" listo={listos.includes("Agua")} onPulsar={() => alternar("Agua")} />
    </div>
  );
}
```

Las tres capas del RECORDATORIO: el botón llama a alternar, alternar llama a setListos, y React llama
a la flecha con la lista de antes y guarda lo que devuelve.

</details>
