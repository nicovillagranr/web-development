import { useState } from "react";

/* =============================================================================
 * ESCALERA DEL 04 — las funciones que cambian la lista, pieza a pieza · bloque 14
 *
 * 📌 RECORDATORIO — tu agregar del drill 2:
 * const agregar = (producto: string) => {
 *   setProductos((prevProductos) => [...prevProductos, producto]);
 * };
 * Son tres capas, una dentro de otra: el botón llama a agregar, agregar llama a
 * setProductos, y la flecha de dentro arma la lista nueva.
 *
 * 🎯 OBJETIVOS
 * · Armar la lista nueva con includes, filter y [...lista, x], sin tocar la de antes.
 * · Saber quién llama a la flecha que le pasas a setProductos, y qué le pasa.
 * · Saber cuándo una flecha devuelve algo y cuándo no.
 *
 * 🟢 CONTEXTO — Tus agregar, quitar y vaciar del drill 2 y tu alternar del drill 1
 * ya funcionan. Aquí se desarman de dentro hacia fuera: primero la lista nueva,
 * después la flecha que la arma, y al final las llaves y la función entera.
 *
 * 🗺️ MAPA
 * TEORÍA A · armar la lista nueva → peldaños 1–3
 * TEORÍA B · la flecha que le pasas a setProductos → peldaños 4–5
 * TEORÍA C · flechas con llaves → peldaños 6–7
 * ARMARLO TÚ → peldaño 8
 *
 * ▸ 8 peldaños en orden. Prohibidos el tipo any, as, el ! de «confía en mí» (x!) y
 * los eslint-disable.
 * pnpm test:run src/exercises/14-context-refs/exercise-04-escalera.test.tsx
 * pnpm typecheck · pnpm lint
 *
 * Los starters están rotos a propósito: ejecuta los tres comandos. Contesta cada
 * ¿Por qué? en la línea libre de debajo.
 * Pistas: exercise-04-escalera.pistas.md. Peldaños 1–8: banco, pestaña 14.
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA A — armar la lista nueva a partir de la de antes
 *
 * DEFINICIÓN
 * includes pregunta si un elemento está en la lista, y devuelve true o false. filter
 * arma una lista nueva con los elementos que pasan una prueba. [...lista, x] arma una
 * lista nueva con todos los de lista y x al final. Ninguno toca la lista de antes.
 *
 * SINTAXIS
 * const numeros = [3, 8, 1];
 * numeros.includes(8);          // true
 * numeros.filter((n) => n > 2); // [3, 8]
 * [...numeros, 5];              // [3, 8, 1, 5]
 *
 * 🗣️ LAS PIEZAS
 * (n) => n > 2 → la prueba. filter la llama una vez por elemento, con él en n.
 * true         → ese elemento se copia a la lista nueva.
 * false        → ese elemento se queda fuera.
 * ...numeros   → saca los elementos de numeros, uno a uno, dentro de los corchetes.
 *
 * 🧠 ANALOGÍA — la lista de antes es una hoja que no se tacha. filter copia en una
 * hoja nueva solo lo que pasa la prueba; [...lista, x] la copia entera y escribe x
 * debajo.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 1) estaEnLaLista — dice si producto está en algún sitio de lista.
 * Ahora, con ["Casco", "Luces"], dice que «Luces» no está.
 * ¿Por qué? En el starter, ¿qué elemento de la lista miraba?
 * Con el starter sólo miraba el primer elemento de la lista, y si este estaba en el segundo o tercero etc, no lo encontraba. Por eso decía que "Luces" no estaba.
 */

// Una función que recibe un array de strings y un string. Corrobora que el string esté dentro de la lista devolviendo un booleano.
export function estaEnLaLista(lista: string[], producto: string): boolean {
  return lista.includes(producto);
}
estaEnLaLista(["Casco", "Luces"], "Luces"); // true
estaEnLaLista(["Casco", "Luces"], "Candado"); // false

/* 2) sinEste — devuelve una lista nueva sin producto, con el resto en su orden.
 * Ahora, con ["Casco", "Luces", "Candado"] y «Luces», devuelve ["Casco", "Candado"].
 * ¿Por qué? En el starter, ¿por qué sobrevive justo «Luces», y no los otros dos?
 * Porque el operador que usaba el starter era de igualdad estricta (===) y estaba comparando cada elemento de la lista con el producto. Solo "Luces" era igual al producto, por lo que sobrevivía en la nueva lista, mientras que los otros dos elementos no eran iguales y se filtraban.
 */

// Función que recibe una lista de strings y un string. Devuelve una lista nueva sin el string que recibe, manteniendo el orden de los demás elementos.
export function sinEste(lista: string[], producto: string): string[] {
  return lista.filter((p) => p !== producto);
}
sinEste(["Casco", "Luces", "Candado"], "Luces"); // ["Casco", "Candado"]

/* 3) conEste — devuelve una lista nueva con todos los de lista y producto al final.
 * La lista que recibe no se toca.
 * ¿Por qué? En el starter, con ["Casco"] y «Luces», ¿cuántos elementos tiene la lista
 * nueva, y qué es el primero?
 * Con el starter, [lista, producto] daba [["Casco"], "Luces"]: dos elementos, y el primero
 * era la lista entera, no "Casco". Sin los tres puntos, la lista entra como un solo elemento;
 * con ...lista entran sus elementos uno por uno. La lista original no se tocaba en ningún caso.
 */
export function conEste(lista: string[], producto: string): string[] {
  return [...lista, producto];
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA B — la flecha que le pasas a setProductos
 *
 * DEFINICIÓN
 * setProductos acepta dos cosas: la lista nueva ya hecha, o una flecha que la arma.
 * A esa flecha no la llamas tú: la llama React, con la lista tal como está justo
 * antes de este cambio, y guarda lo que la flecha devuelve.
 *
 * SINTAXIS
 * setProductos([]);                                             // ya hecha
 * setProductos((prevProductos) => [...prevProductos, "Casco"]); // la arma tu flecha
 *
 * 🗣️ LAS PIEZAS
 * productos     → la lista de este render: una foto. No cambia hasta el siguiente
 *                 render, aunque llames a setProductos.
 * prevProductos → el nombre que tú le pones a la lista que React le pasa a tu flecha.
 * cambiarLista  → aquí abajo. Hace en pequeño lo que React hace con tu flecha. En una
 *                 app real no se escribe: lo hace React.
 *
 * 🧠 ANALOGÍA — pasar la lista hecha es entregar una hoja ya escrita. Pasar la flecha
 * es dejar una instrucción: «a lo que haya, súmale Casco». Si dejas dos, se aplican
 * una detrás de otra, cada una sobre lo que dejó la anterior.
 * ───────────────────────────────────────────────────────────────────────────── */

/* cambiarLista llama a la flecha cambio con la lista que recibe, y devuelve lo que la
 * flecha devuelve. Ya está bien: no se toca. */

// Función que recibe una lista de strings y una función. Llama a la función con la lista y devuelve lo que la función devuelve.
function cambiarLista(lista: string[], cambio: (prevLista: string[]) => string[]): string[] {
  return cambio(lista);
}
cambiarLista(["Casco"], (prevLista) => [...prevLista, "Luces"]); // ["Casco", "Luces"]
cambiarLista(["Casco"], (prevLista) => prevLista.filter((p) => p !== "Casco")); // []

/* 4) conLuces — devuelve el carrito con «Luces» al final. Lo hace pasándole a
 * cambiarLista la flecha que arma la lista nueva.
 * Ahora devuelve el carrito tal cual.
 * ¿Por qué? La flecha del starter recibe prevLista. ¿Quién le da ese valor, conLuces o
 * cambiarLista? Señala la línea.
 * Lo que le da el valor a prevLista es la función cambiarLista, que llama a la flecha con la lista que recibe.
 * ConLuces solo le pasa la flecha a cambiarLista, no le da ningún valor a prevLista.
 */

// Función que recibe un array de strings y devuelve un array de strings con "Luces" al final.
// Llama a cambiarLista con la lista y una flecha que arma la lista nueva.
export function conLuces(carrito: string[]): string[] {
  return cambiarLista(carrito, (prevLista) => [...prevLista, "Luces"]);
}

/* 5) PackDeSeguridad — «Agregar pack» suma Casco y Luces al carrito de un solo clic,
 * detrás de lo que ya hubiera. «Vaciar» ya está bien.
 * Ahora el pack deja el carrito solo con «Luces».
 * ¿Por qué? En el starter, las dos líneas de agregarPack llaman a setProductos. ¿Dónde
 * fue a parar Casco?
 * Con el starter, Casco se perdió porque la segunda llamada a setProductos no tenía en cuenta lo que había dejado la primera. Cada llamada a setProductos reemplaza el estado anterior, por lo que al llamar a setProductos con "Luces", se sobrescribió el estado que contenía "Casco". Para mantener ambos productos, deberían haberse agregado en una sola llamada o haber usado la función de actualización que toma el estado anterior.
 */

// PackDeSeguridad es un componente que maneja un carrito de productos.
// Tiene un estado productos que empieza vacío. Al pulsar "Agregar pack", se agregan "Casco" y "Luces" al carrito, y al pulsar "Vaciar", se vacía el carrito.
export function PackDeSeguridad() {
  const [productos, setProductos] = useState<string[]>([]);

  const agregarPack = () => {
    setProductos((antes) => [...antes, "Casco", "Luces"]);
  };

  const vaciar = () => {
    setProductos([]);
  };

  return (
    <div>
      <p>Carrito: {productos.length === 0 ? "vacío" : productos.join(", ")}</p>
      <button type="button" onClick={agregarPack}>
        Agregar pack
      </button>
      <button type="button" onClick={() => vaciar()}>
        Vaciar
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ TEORÍA C — flechas con llaves
 *
 * DEFINICIÓN
 * Una flecha sin llaves devuelve lo que hay después de =>. Con llaves es un bloque de
 * código: solo devuelve lo que vaya detrás de un return. Si no hay return, devuelve
 * undefined.
 *
 * SINTAXIS
 * const doble = (n: number) => n * 2;
 * const triple = (n: number) => {
 *   const resultado = n * 3;
 *   return resultado;
 * };
 *
 * Ejemplos:
 * doble(4)  → 8
 * triple(4) → 12
 *
 * 🗣️ LAS PIEZAS
 * tu agregar  → (prevProductos) => [...prevProductos, producto]: sin llaves.
 * tu alternar → (prevMarcadas) => { if (…) { return …; } else { return …; } }: con
 *               llaves, porque dentro hay un if. Cada camino lleva su return.
 *
 * 🧠 ANALOGÍA — sin llaves, la flecha es una ventanilla: te da lo que pides. Con llaves
 * es una cocina: dentro puede trabajar todo lo que quiera, pero si nadie saca el plato
 * con un return, no te llega nada.
 * ───────────────────────────────────────────────────────────────────────────── */

/* 6) CarritoDeLaTienda — «Agregar Casco» y «Agregar Luces» suman su producto al final
 * del carrito.
 * Ahora, al pulsar cualquiera de los dos, la tarjeta revienta.
 * ¿Por qué? En el starter, la lista nueva está escrita dentro de la flecha. ¿Qué
 * devuelve la flecha?
 * La flecha del starter devuelve undefined. Las llaves abren un bloque, y de un bloque solo
 * sale lo que lleve return: la lista nueva se arma, pero nadie la entrega. React guarda
 * undefined y la tarjeta revienta al pintar. Se arregla quitando las llaves o poniendo return.
 */

// Componente TSX con lógica que maneja un carrito de productos.
export function CarritoDeLaTienda() {
  // Seteamos el estado inicial de productos como un array vacío de strings.
  const [productos, setProductos] = useState<string[]>([]);

  // La función agregar recibe un producto (string) y actualiza el estado de productos agregando el nuevo producto al final del array.
  const agregar = (producto: string) => {
    // Utilizamos los productos previos para crear un nuevo array que contiene todos los productos anteriores más el nuevo producto.
    setProductos((prevProductos) => [...prevProductos, producto]);
  };

  return (
    <div>
      {/* Renderizado condicional */}
      <p>Carrito: {productos.length === 0 ? "vacío" : productos.join(", ")}</p>
      <button type="button" onClick={() => agregar("Casco")}>
        Agregar Casco
      </button>
      <button type="button" onClick={() => agregar("Luces")}>
        Agregar Luces
      </button>
    </div>
  );
}

/* 7) FiltrosDeRuta — tu alternar del drill 1: añade la categoría si no está, y la
 * quita si está.
 * Ahora pulsas «Ruta» y el resumen sigue en «ninguno».
 * ¿Por qué? En el starter pulsas «Ruta» con la lista vacía. ¿Por qué camino del if va
 * la flecha, y qué lista devuelve?
 * La lista (array) nunca avanzaba porque como el array estaba vacío, no incluía la categoría,
 * entonces se activaba el else dejándonos en la misma situación también porque esta sólo dejaba
 * en un nuevo array todas aquellas categorías diferentes a las del argumento.
 * Es una función trampa la del starter.
 */

// Componente TSX con lógica que maneja filtros de tipo de produco.
export function FiltrosDeRuta() {
  // Seteamos el estado inicial de marcadas como un array vacío de strings.
  const [marcadas, setMarcadas] = useState<string[]>([]);

  // Qué hace alternar paso a paso:
  // 1. Recibe una categoría (string) como argumento.
  // 2. Llama a setMarcadas con una función que recibe el estado previo (prevMarcadas).
  // 3. Dentro de la función, verifica si la categoría ya está en prevMarcadas usando includes.
  // 4. Si la categoría está presente, devuelve un nuevo array sin ella (filter).
  // 5. Si la categoría no está presente, devuelve un nuevo array con todos los elementos de prevMarcadas más la categoría al final.
  const alternar = (categoria: string) => {
    setMarcadas((prevMarcadas) => {
      if (prevMarcadas.includes(categoria)) {
        return prevMarcadas.filter((c) => c !== categoria);
      } else {
        return [...prevMarcadas, categoria];
      }
    });
  };

  return (
    <div>
      <p>Filtros: {marcadas.length === 0 ? "ninguno" : marcadas.join(", ")}</p>
      {["Ruta", "Gravel", "Urbana"].map((categoria) => (
        <button
          key={categoria}
          type="button"
          aria-pressed={marcadas.includes(categoria)}
          onClick={() => alternar(categoria)}
        >
          {categoria}
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * ▸ ARMARLO TÚ
 * ───────────────────────────────────────────────────────────────────────────── */

/* ResumenDeSalida y BotonDeSalida ya están bien: pintan lo que reciben por props. */
function ResumenDeSalida({ listos }: { listos: string[] }) {
  return <p>Listo: {listos.length === 0 ? "nada" : listos.join(", ")}</p>;
}

function BotonDeSalida({
  objeto,
  listo,
  onPulsar,
}: {
  objeto: string;
  listo: boolean;
  onPulsar: () => void;
}) {
  return (
    <button type="button" aria-pressed={listo} onClick={onPulsar}>
      {objeto}
    </button>
  );
}

/* 8) ChecklistDeSalida — antes de salir en bici repasas Casco, Luces y Agua. Pulsar
 * uno lo marca como listo, y pulsarlo otra vez lo desmarca. Los listos viven en un
 * estado que empieza vacío, y los cambia una función alternar que le pasa una flecha
 * a su setter, como tu alternar del drill 1.
 * ¿Por qué? Con tu arreglo, pulsas «Casco» con la lista vacía. ¿Qué recibe tu flecha,
 * y qué devuelve?
 * Con mi arreglo, la flecha recibe un array vacío (prevListos) y devuelve un nuevo array con "Casco" agregado al final.
 * Esto se logra porque la flecha verifica si "Casco" está en prevListos usando includes, y como no lo está, entra en el else y devuelve [...prevListos, "Casco"], que resulta en ["Casco"].
 */
export function ChecklistDeSalida() {
  const [listos, setListos] = useState<string[]>([]);

  const alternar = (objeto: string) => {
    // Aquí va tu código: llama a setListos con una flecha que recibe prevListos y devuelve la lista nueva.
    setListos((prevListos) => {
      if (prevListos.includes(objeto)) {
        return prevListos.filter((c) => c !== objeto);
      } else {
        return [...prevListos, objeto];
      }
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
