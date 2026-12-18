# TypeScript + React — Entrenamiento

Proyecto único de entrenamiento progresivo en TypeScript puro y React + TypeScript.
Cada carpeta en `src/exercises/` agrupa ejercicios por tema en orden de dificultad creciente.

> ⚠️ **Este archivo es la BITÁCORA, no la especificación.** Cuenta qué pasó en cada
> sesión y con cada archivo. Para **montar o revisar un ejercicio**, la fuente de
> verdad del formato es **[`docs/AUTORIA-DRILLS.md`](docs/AUTORIA-DRILLS.md)** (spec
> v3, vigente desde el 11 ago 2026). Las reglas de trabajo del día a día están en
> [`CLAUDE.md`](CLAUDE.md).

## Stack

- Vite + React 19 + TypeScript (strict + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes`)
- Vitest + Testing Library (jsdom)
- pnpm

## Scripts

```bash
pnpm dev          # arranca la app (FASE 2 en adelante)
pnpm test         # vitest en modo watch
pnpm test:run     # vitest una sola vez
pnpm test:ui      # UI de vitest
pnpm typecheck    # tsc -b  ⚠️ `tsc --noEmit` a secas NO comprueba nada y devuelve 0
pnpm lint         # eslint
pnpm build        # build de producción
```

## Estructura

```
src/exercises/
├── 00-vocabulario/          nombrar las piezas, no resolver lógica
├── 01-tipos-basicos/
├── 02-funciones/
├── 03-arrays/
├── 04-objetos/
├── 05-unions-narrowing/
├── 06-generics-basicos/
├── 07-utility-types/
├── 08-discriminated-unions/
├── 09-react-props/          .tsx en adelante
├── 10-eventos-formularios/
├── 11-useState-useReducer/
├── 12-custom-hooks/
├── 13-fetch-tipado/
├── 14-context-refs/
├── 15-componentes-genericos/
└── 16-escenarios-reales/
```

Cada ejercicio: `exercise-NN.ts(x)` + `exercise-NN.test.ts(x)`.

## Contrato del modo coach (vigente)

Después de probar un formato más estricto los 3 primeros ejercicios y ver que no facilitaba el aprendizaje, el contrato vigente es:

### Metodología — Concepto → Ejemplo → Mini-ejercicio

Cada concepto se trabaja en un ciclo de 3 pasos:

1. **Explicación** (Claude habla, 1-3 párrafos): qué es, por qué existe, ejemplo mínimo de código.
2. **Ejemplo guiado** (Claude muestra, 1-2 ejemplos comentados): uso correcto, y cuando aplique uso incorrecto. El usuario puede preguntar antes de pasar al ejercicio.
3. **Mini-ejercicio** (usuario practica): un solo concepto aislado, 1-3 huecos pequeños. El test verifica solo eso.

### Reglas del coach

- **Explicar primero, evaluar después.** No pedir descubrir conceptos sin haberlos enseñado.
- **Un concepto nuevo por ejercicio.** No mezclar 3 cosas a la vez.
- **Pistas conceptuales desde el principio**, no solo cuando se bloquee.
- **Mantener exigencia técnica**: nada de `any` sin razón, justificar decisiones, entender los tipos antes de marcar como aprobado.
- **Formato del archivo**: cada `.ts`/`.tsx` empieza con una sección "EXPLICACIÓN" (concepto enseñado por escrito) seguida del "EJERCICIO" (los huecos a rellenar).

### Progresión actual

> **Nota de reorganización (jun 2026):** los ejercicios vivían todos en `01-tipos-basicos/`
> como una escalera plana 01→12. Se reubicaron por tema a su carpeta correspondiente y se
> renumeraron dentro de cada carpeta (empezando en `exercise-01`). Abajo se indica entre
> paréntesis el nº plano antiguo para rastrear referencias didácticas internas que aún lo citan.

- `01-tipos-basicos/` — **CARPETA CERRADA (jun 2026): 01–04 APROBADOS; 05–10 COMPLETOS.** 01 inferencia vs anotación, 02 arrays/null/uniones simples, 03 tuplas/`readonly`/`as const`, 04 `readonly` vs `as const` (formato nuevo). 01–03 en formato antiguo denso; 04 en adelante, formato nuevo.
  - **05 (type aliases) — COMPLETO (5/5 + typecheck limpio, jun 2026).** Es el archivo con el que ABRIÓ la sesión (tenía un `=> )` con cuerpo de arrow vacío → error de sintaxis que rompía el parseo y mataba el autocompletado de VSCode; ya estaba arreglado). Drills 1–4 ya pasaban; quedaba el 5 `nombresActivos` (filter + map encadenados sobre type alias `Usuario`). Lo cerró en DOS capas leyendo los fallos: (a) cuerpo — primero devolvía los Usuarios enteros con un `.map(u => u)` no-op; lo corrigió a `filter(activo).map(u => u.nombre)` en el orden correcto (filter necesita `estado`, así que va antes); (b) tipo — el runtime pasó pero `tsc` cazó `TS2322` (`Usuario[]` declarado vs `string[]` devuelto); cambió la firma a `string[]`. Refuerzo perfecto del tema de la sesión: **test verde ≠ tipos correctos**, el listón es runtime + typecheck.
  - **06 (`unknown` vs `any`) — COMPLETO (5/5, jun 2026).** Estrechar `unknown` con `typeof` + `Array.isArray` como portero dedicado (cazó que `typeof [] === "object"`, no `"array"`; simplificó él el `typeof === "object" &&` redundante). Sintió el peligro de `any` en carne propia: el crash de `.toUpperCase()` sobre un number, y la **mentira silenciosa** `"2" + "3" === "23"` (concatena en vez de avisar). Portero doble con `&&` para los dos valores. Conectó SOLO con caso real: `data: any` → `.toUpperCase()` sobre number → **pantallazo blanco en React** (error en render desmonta el árbol) → Error Boundary como cinturón (no frenos) → validar en el borde con Zod (`13-fetch-tipado`). Capstone `formatear` leyendo el spec al detalle (no sobre-mayúsculas). Vocabulario reincidente vigilado: **comentarios con resultado falso** (`longitud(5)` → puso `4`, es `-1`) y **retorna ≠ imprime** (llamadas sueltas que no muestran nada).
  - **07 (`typeof` como operador de tipo) — COMPLETO (5/5, jun 2026). EL MÁS DURO hasta ahora.** Derivar un TIPO de un VALOR (`type X = typeof OBJ`) como única fuente de la verdad. **Drills 1 y 3 los resolvió el coach** (se trabó y pidió "resuélvelo tú"); **2, 4 y 5 SOLO** (2 y 5 a la primera; el **4 lo autocorrigió leyendo el test que falló**, sin que se le diera la respuesta). Confusiones clave destrabadas: (a) **qué lado del `=` lleva el `typeof`** — escribió `typeof OBJ = {...}` (lo puso a la izquierda) → se enseñó la anatomía `type [nombre] = [lo que vale]`, paralela a `const x = 5`, el `typeof OBJ` va a la DERECHA. (b) **construir objeto literal `{ clave: valor }`** — escribía `{ data.host }` / `{ data.host, ... }` suelto (member expression dentro de `{}`) → **error de sintaxis que rompía TODO el archivo** (eco directo del exercise-05 roto con el que ABRIÓ la sesión: una línea inválida tira el parseo entero y mata tests/tooling). Además metió un parámetro `data` inexistente en una función sin args. (c) **valor vs tipo**: `CONFIG_BASE` tiene doble función → fuente del tipo (`typeof`) Y del valor (drill 3 `{ ...CONFIG_BASE }`, que de paso apaga el lint `no-unused-vars` "only used as a type"); `PERFIL_BASE` es SOLO type-source (drill 4 pide valores distintos invitado/0, no spread) → su lint `no-unused-vars` QUEDA, y se le explicó que es arruga benigna del diseño, no bug. Capstone `conPuerto` con patrón inmutable `{ ...c, port }` (shorthand + el de después pisa + no mutar el original) ya dominado de 04-objetos. Buenas preguntas conceptuales suyas: "¿qué retorna la llamada?" (retorna ≠ se guarda/imprime), "¿por qué ese rojo del linter?".
  - **08 (`as const` + `(typeof LISTA)[number]`) — COMPLETO (5/5 + typecheck limpio, jun 2026).** De una lista a la UNIÓN de sus literales (`const ROLES = [...] as const; type Rol = (typeof ROLES)[number]`). Verificado en DOS capas: el test usa `// @ts-expect-error` para exigir que la unión rechace valores inválidos ("jefe"/talla mala) → la directiva solo se satisface si el tipo es estricto (sin `as const`, `Rol` colapsa a `string` y el `@ts-expect-error` queda "unused" = `TS2578`). Drills 1–4 los hizo solo: 1 `esAdmin` (añadir `as const` + `r === "admin"`), 2 `recargoTalla` (cazó él "la cagada" = cuerpo bien pero parámetro seguía `string`; lo cambió a `Talla`), 3 `etiquetaRol` (switch EXHAUSTIVO sin `default` ni return final — TS lo acepta porque la unión cerrada agota los casos, `r` queda `never`), 4 `esTallaGrande` (`t: Talla` + `||`). **Drill 5 `nombresPorRol` (capstone) — costó 3 pasadas, GEMELO de `nombresActivos` (05): reincidió en `.map(u => u)` no-op (olvidó extraer `.nombre`) y en dejar el tipo de retorno viejo (`{nombre,rol}[]` en vez de `string[]`).** Sabía el patrón (lo hizo bien en 05) pero se le escapó el último paso; lo cerró leyendo test + typecheck. Ver [[feedback_slip_map_noop_y_tipo_retorno]].
  - **09 (`interface` + `extends`) — COMPLETO (5/5 + typecheck limpio, jun 2026).** `interface` como otra forma de nombrar tipos de objeto (sin `=`, se le pre-avisó por el lío del `=` del 07); `extends` para componer (Empleado extends Persona; Coche extends Vehiculo). Drills 1–4 SOLO y rápidos: 1 `presentar` (param `{nombre}`→`Persona`), 2 `ficha` (param→`Empleado`, doble `$` del template), 3 `contratar` (**cambió el tipo de retorno a `Empleado` PREVENTIVAMENTE** tras el pre-aviso — el slip empieza a corregirse; cuerpo `{...p, salario}`), 4 `describirCoche` (tuvo `c.nombre`→corrigió a `c.marca`). **Drill 5 `bienPagados` (capstone) — TERCER gemelo del patrón filter+map+nombre y TERCERA vez el mismo resbalón** (filtró bien `>= minimo` pero devolvió los objetos sin `.map(e => e.nombre)` y dejó el retorno `Empleado[]`), ESTA vez incluso tras pre-avisarle los dos slips explícitamente. Es hábito del dedo, no comprensión. Se le ofreció montar 3-4 drills cortos de "filtra y quédate con un campo" para automatizar el gesto. Ver [[feedback_slip_map_noop_y_tipo_retorno]].
  - **10 (CAPSTONE — mini-modelo de dominio) — COMPLETO (5/5 + typecheck limpio, jun 2026). CIERRA LA CARPETA.** Sin concepto nuevo: tejer 05–09 en un mini-catálogo de tienda (`as const`→unión `Categoria`, `interface` + `extends` `Producto`/`ProductoConId`, alias + filter/map). Drills 1–4 ya estaban. **Drill 5 `ofertasDe` — CUARTO gemelo del patrón filter+map+nombre, esta vez con DOBLE condición en el filter (`categoria === cat && precio <= precioMax`).** **AVANCE REAL en el slip reincidente:** por primera vez NO cayeron los dos resbalones a la vez. Lo cerró en 3 ediciones, cada una con UNA pieza buena: (1) cuerpo correcto (map con `.nombre` + doble filtro a la primera) pero firma vieja `ProductoConId[]`; (2) arregló la firma a `string[]` pero reintrodujo el no-op `.map(producto => producto)`; (3) las DOS piezas buenas a la vez. Tenía cada pieza dominada por separado desde 05; lo que faltaba era sostener ambas sin que se cayera la otra — el músculo del slip por fin cediendo. **Misconception conceptual corregida al cierre:** creyó que reusar el nombre `producto` en filter y map daba error ("choque por repetición de nombre"). NO: filter y map encadenados son ámbitos HERMANOS (no anidados), cada flecha tiene su propio scope de parámetro → mismo nombre OK (analogía dos oficinas distintas). El `TS2322` real lo causaba el no-op `=> producto`, no el nombre; confundió DOS cambios simultáneos (rename `producto`→`p` + añadir `.nombre`) y atribuyó el arreglo al equivocado. Lección transversal: cuando cambias 2 cosas y el error se va, aísla cuál fue. Ver [[feedback_slip_map_noop_y_tipo_retorno]].
- `02-funciones/` — **01–10 APROBADOS — CARPETA COMPLETA (28 jun 2026). Refuerzo 06→10 RESUELTO ENTERO por el usuario: 43/43 tests verdes.**
  - **🔁 REFUERZO 06→10 (28 jun 2026): EXPANSIÓN EN SITIO.** El usuario chocó un muro ("llegó un punto en los drills en que ya no entiendo qué hago") y diagnosticó SOLO la raíz: `06/mapConIndice` — el primer drill donde ENTREGA una función y OTRO (`.map`) la llama por él ("¿quién corre la fn? ¿cuándo?"). Pidió reforzar TODO 06→10. Decisión acordada: **expandir EN SITIO (NO archivos nuevos, NO renumerar globalmente → preserva orden y evita tocar imports/refs/README)**, con un **BLOQUE 0 de calentamiento al frente de cada archivo**, cuerpos en blanco (el usuario escribe la lógica), formato coach con sus propias analogías. **Protocolo verificado en cada archivo: solución → `pnpm test:run` verde + typecheck del folder limpio → vaciar cuerpos nuevos → confirmar rojo.**
    - **06** (callbacks): BLOQUE 0 "una función es un VALOR" (`correr`/`aplicar`/`aplicarDosVeces`/`elegirYaplicar`: TÚ aprietas el gatillo `fn(x)`) + puente `aplicarACadaUno` (ahora `.map` llama a tu fn). Drills 1–5 NUEVOS (rojos), 6–10 suyos (verdes, renumerados desde 1–5).
    - **07** (closures): BLOQUE 0 "la CAFETERA" (`multiplicador`/`sumador`/`saludador`: devolver una fn que captura un valor FIJO, antes del estado mutable). 1–3 nuevos, 4–8 suyos.
    - **08** (composición): BLOQUE 0 "componer y aplicar YA" (`g(f(x))` desnudo, devuelve el número) antes de las versiones que devuelven función — **implementa su propia intuición** (él dijo que el 5 desnudo debía ir primero). 1–3 nuevos, 4–8 suyos.
    - **09** (pipe): BLOQUE 0 "el CARRY, del bucle al reduce" (`aplicarPasosConFor` → `aplicarPasosConReduce`) + `aplicarYregistrar` (**= el drill 4 del 10 que "no entiende para nada", reconstruido con el bucle**). Se quitó un `import { aplicar } from "./exercise-01"` MUERTO. 1–3 nuevos, 4–8 suyos.
    - **10** (capstone): CALENTAMIENTO insertado ANTES del capstone (drills 5–6 `crearCaja`/`crearContadorObj` = objeto cuyas DOS funciones comparten un `let` → scaffold de `crearProcesador`). **NO se renumeraron los drills 1–4 del usuario** (su numeración y el feedback del bug del drill 3 siguen válidos); solo `crearProcesador` pasó de 5 a 7. Drills 1, 2, 4 suyos verdes; **3 sigue con su bug de firma** (`crearPipeline(pasos: Paso[])` debe ser `...pasos`; el test llama con args sueltos → `TypeError: pasos.reduce is not a function` + comentario-demo falso en la línea 75 — SIN TOCAR, es suyo para arreglar); 5–7 por resolver.
  - **✅ RESUELTO POR EL USUARIO (28 jun 2026), en una sola sesión larga, coach Concepto→Ejemplo→drill, todo runtime + typecheck:** cerró los BLOQUE 0 de 06→09 en orden + el calentamiento y capstone del 10 + su bug del drill 3. Hitos de la sesión (registrar para FASE 2):
    - **06 (función-como-valor):** los 5 a la primera. VOCAB win: nombró las piezas en voz alta y autocorrigió su modelo ("`fn` no tiene parámetro" ✔ vs "no tiene tipo" ✗ — su tipo es `() => string`). Cazó/corrigió un comentario falso (`elegirYaplicar(10,true,...)` → puso `//10`, es **11**; copió la entrada en vez del retorno). Buena pregunta suya: por qué `.map(fn)` y no `.map(fn())` → se aterrizó en `onClick={handleClick}` de React.
    - **07 (cafetera):** drills 1–2 a la primera, usando él solo la forma de 2 pasos (construir ≠ usar). Pregunta conceptual fina: "¿la función retorna la ejecución del retorno?" → se separó RETORNAR la función (momento ①) de EJECUTARLA después (momento ②). Drill 3 costó 3 pasadas pero **solo por mecánica de strings** (orden + separador `", "`), NO por el closure (que estuvo bien desde el 1er intento) — se le reencuadró así explícitamente.
    - **08 (composición):** 1 y 3 a la primera; en el 2 invirtió la anidación (`funcionUno` afuera en vez de adentro) pese a tenerlo bien en el 1 → se corrigió con el contraste lado a lado de sus propios drills.
    - **09 (pipe/carry):** drill 1 primero como `return ( for ... )` → **error de sintaxis** (no se puede `return` un `for`: statement ≠ valor); se enseñó statement vs expresión + la "puerta giratoria" (return fuera del bucle). Tras eso, los 3 limpios con trazas de comentario CORRECTAS. Pregunta de mecanismo muy buena sobre `actual = paso(actual)` (lee viejo→escribe nuevo; `=` es asignar, no "es igual"). **`aplicarYregistrar` (el efecto/`registro`) lo escribió limpio** — la función que dijo no entender "para nada" en el 10.
    - **10 (capstone):** crearCaja/crearContadorObj (objeto de closures) tras pedir "no lo entiendo" → se ancló en **`useState` es este patrón** + carrito encapsulado (su e-commerce). Capstone `crearProcesador` a la primera (fusión contador+pipe); cazó/corrigió su propio *shadowing* `(n,paso)`→`(acum,paso)`. El bug del drill 3 (`...pasos`) le costó 3 pasadas reincidiendo en hacer **código y demo coherentes con array** mientras el test pedía rest — patrón a recordar: *"el tipo se elige por lo que el llamador pasa; si el test pasa sueltas, la firma lleva `...`"*. Reapareció el slip de comentario falso (líneas-demo) y el de **no guardar el archivo** (varios "revisa de nuevo" sin cambios).
  - **▶ PRÓXIMO HILO:** 02-funciones cerrada. Quedan por CREAR los 10-ejercicios de `03-arrays`/`04-objetos`/`05-unions`/`06-generics`/`08-discriminated` (ver proyecto abajo), y la FASE 2 (React+TS), donde se reusan: cafetera/ENTREGAR≠EJECUTAR (props-función, `onClick`), objeto-de-closures (`useState`/custom hooks), pipe/carry. Ver [[feedback_drills_en_escalera]], [[feedback_aprende_con_analogias]], [[feedback_animo_evidencia_progreso]], [[feedback_slip_map_noop_y_tipo_retorno]].
  - 01 (antes 09) — funciones como valores; 10 drills (bloques A/B/C/D) porque la sintaxis `(...) => ...` no estaba sólida. Tipo a la izquierda, tipo de retorno, callbacks (`fn(valor)`, `fn(fn(n))`) y factories que devuelven funciones (closures). 10/10.
  - **02 — APROBADO (5/5 + typecheck limpio).** Opcionales `?` vs por defecto `=`. Clave: con `=` el parámetro nunca es `undefined` dentro (no hace falta `??`); con `?` sí hay que contemplarlo. Resbalón cazado: resolvió el Bloque A (`=`) con la técnica `?`+`??` del Bloque B → se le hizo rehacer con `=`. Reincidente *verde ≠ tipos*: en `rango` borró el `?` al reescribir → runtime verde pero `tsc` cazó `TS2554` (`rango(10)` con `max` obligatorio); lo devolvió.
  - **03 — APROBADO (5/5 + typecheck limpio).** Rest params `...args` (recoge argumentos sueltos en un array; espejo del spread). Tras un "no entiendo" inicial, cerró los 5 solo con decisiones propias: `.join(" ")` en vez de reduce ingenuo, `Math.max(...nums)` (spread DENTRO de una función rest), guard divide-por-cero en `promedio`.
  - **04 — APROBADO (5/5 + typecheck limpio).** Alias de tipo función (`type Op = (...) => ...`): mismo alias como tipo de parámetro y de constante; alias distintos por forma (`Operacion` 2num→num / `Predicado` num→bool para `.filter` / `Transformador` str→str para `.map`); capstone `reduce(op, inicial)` (Operacion = forma del combinador). **Pregunta conceptual clave del usuario:** *"¿en qué momento `Operacion` me deja usar `+ - *`?"* → desmontado: un tipo describe la FORMA (qué entra/sale), no qué operador usas dentro; lo razonó él hasta corregir su propio modelo en vivo. *Verde pero concepto esquivado* saltó 2 veces (drill 2 sin alias, inline; drill 4 con `.toUpperCase()` hardcodeado + shadowing de `t`), corregidas ambas. Patrón de la sesión: "no entiendo" → ejemplo paralelo en OTRA función → cierra los drills solo.
  - **05 — APROBADO (5/5 + typecheck limpio, 23 jun 2026).** `void` = retorno que no se recoge; callbacks de efecto (`=> void`). Drills 1–3 ya cerrados (patrón forEach + efecto sobre lista). **Drill 4 `repetirAccion`:** lo resolvió con `Array.from({length}, (_,i)=>i).forEach(accion)` (verde) → se le hizo ver que FABRICA un array fantasma `[0,1,2]` solo para recorrerlo; reescrito (a petición suya, "resuélvelo tú") al `for` directo. Regla que quedó: `.forEach` cuando te DAN una colección; `for`/`for...of` cuando tú decides cuántas vueltas. **Drill 5 `porCadaPositivo` — REINCIDIÓ el clásico "verde ≠ tipos":** cuerpo correcto (`filter(>0).forEach`) pero dejó el tipo del callback en `=> number` (no lo cambió a `=> void`) → runtime 5/5 verde, typecheck ROJO (TS2345, el error sale en el TEST línea 50 pero la causa está en SU firma). Es el REVERSO de la regla void enseñada en el archivo (`=> number` exige retorno, no acepta un callback de efecto). Lo arregló solo tras señalárselo. **Sesión muy fuerte en preguntas de mecanismo (registrar — es su modo natural y le rinde):** (a) pidió desglose de la sintaxis del `for` (3 partes con timing distinto: init 1 vez / condición antes de cada vuelta / `i++` al final) — traza a mano con `veces=3`, y por qué `<` (no `<=`) da N vueltas desde 0. (b) Confusión MUY buena destrabada: creía que el `i` del tipo `accion: (i: number) => void` "recibía" el `i` del `for` → se desenredó que hay TRES `i` que solo comparten letra (① contador del `for` = el que se ENVÍA / ② parámetro del callback = el que RECIBE / ③ nombre en el tipo = etiqueta decorativa); se renombraron a `contador`/`valor`/`indice` para probar que son independientes. Distinción enviar (`accion(contador)`) vs recibir (`(valor) => …`). (c) "¿renombrar `valor` a `texto` rompe algo?" → no (nombre local y libre), PERO sería un nombre que MIENTE (el contenido es number; el tipo manda, `.toUpperCase()` daría error) → regla: el nombre es libre pero debe describir lo que contiene. (d) **`.map` en vez de `.forEach`:** correcto que funcionaría, pero map es para COSECHAR el retorno; con callback `=> void` cosecha `[undefined,…]` que tiras = trabajo desperdiciado + miente la intención (code smell, linters lo marcan). Añadida la 3ª pata a su analogía: map=FÁBRICA, filter=CONTROL DE CALIDAD, **forEach=operario que hace algo y no entrega nada**. (e) "¿ese array basura se elimina o queda en memoria?" → se enseñó GC: basura transitoria (inalcanzable tras la línea → el GC la barre sola) ≠ fuga de memoria (algo referenciado por accidente que nunca se suelta); el motivo para evitar `.map` aquí NO es miedo a fuga (no la hay) sino desperdicio + claridad; el coste real solo pesa en hot paths (allocation churn). **VOCAB WIN:** usó "retorna"/"no retorna nada" correcto por su cuenta (la palabra que arrastraba mal era "imprime").
  - **06 (callbacks tipados a fondo) — APROBADO (5/5 + typecheck limpio, 25 jun 2026). CIERRA EL BLOQUE de callbacks de funciones.** Sesión DE DESBLOQUEO conceptual, no de velocidad. **Drill 1 `mapConIndice`:** firma `fn:(item,i)` + `items.map(fn)`. Cerró bien, pero EN MEDIO lo "arregló" rompiéndolo: **invirtió el orden a `(i:number, item:string)`** → se enseñó que `.map` tiene contrato FIJO `(elemento, índice)` y TS empareja **por posición, no por nombre**, así que el orden invertido es una **mentira de tipos que NINGUNA capa caza** (runtime verde por casualidad + typecheck verde porque `i+1`/templates son tolerantes); el peligro real: con esa firma TS te dejaría hacer `item.toUpperCase()` sobre el índice number → crash. Lo devolvió al orden correcto. **Drill 2 `transformarA` SOLO y perfecto** (retorno `string[]` + `nums.map(fn)`, tipos verdaderos). **Drill 3 `aplicarSegun` — lo resolvió el coach a petición suya** ("resuélvelo para entender el cuerpo"), como ejemplo guiado comentado: `cond ? siVerdad(n) : siFalso(n)`. **AQUÍ VINO EL CLICK GRANDE de toda la sesión.** Antes del 3 chocó con un muro real ("este tipo de funciones no me dejan avanzar, NO LAS ENTIENDO") → con AskUserQuestion señaló que la niebla era **"una función recibe OTRA función"** (el concepto callback de raíz). Se reconstruyó desde el suelo con la analogía **una función es un VALOR como un número** (pasas `echarSal` igual que pasas `25`) + **ayudante de cocina** (le entregas datos + receta; él la corre por ti). El click lo selló ÉL con una pregunta suya buenísima en el drill 3: *"si `cond` es true, ¿por qué está el `(n)=>n-1` al final?"* → se desmontó **ENTREGAR ≠ EJECUTAR**: le pasas las DOS recetas siempre (la firma exige los 4 args), pero el cuerpo solo LLAMA a una según el boolean; la otra se entrega y no se cocina. Lo reformuló él solo: *"aaaah, es como echarSal/noEcharSal, la función elige según el boolean"* → de "no entiendo" a explicarlo con su propia analogía. **REGLA DE ORO que quedó: una función recibida como parámetro se usa LLAMÁNDOLA `nombre(dato)`; los `()` son el gatillo.** Reusar la analogía echarSal + ayudante de cocina en FASE 2 (props que son funciones, `onClick`). **Drill 4 `primerQueCumple` — A MEDIAS, REINCIDIÓ el slip del tipo de retorno (pre-avisado en el mismo turno):** cuerpo PERFECTO `nums.find(cumple)` (aplicó solo el concepto recién desbloqueado: pasar el callback a `.find`), pero dejó el retorno en `: number` → `.find` da `number | undefined` → **TS2322 con test VERDE** (el "verde ≠ tipos" del día, en estado puro). **Lo cerró SOLO entre sesiones (25 jun):** el archivo volvió con `: number | undefined` bien puesto SIN que se le señalara — el slip que perseguíamos desde el 05 corregido por iniciativa propia. **Drill 5 `mapYfiltra` (capstone map+filter encadenados) — CERRADO LIMPIO DE UNA PASADA (25 jun): QUINTO gemelo del patrón slip y el PRIMERO escrito sin NINGÚN resbalón** (`nums.map(transformar).filter(mantener)`: cero `.map(n=>n)` no-op, orden correcto map→filter, retorno `number[]` intacto), pese a que en el 09 los dos slips cayeron incluso pre-avisados → el músculo del slip por fin sosteniéndose. Pregunta de control de cierre (invertir a `filter().map()`) respondida BIEN: razonó que el filter juzgaría los valores CRUDOS `[1,2,3]` (ninguno > 15, no llegan a la multiplicación) en vez de los transformados → `[]`; aterrizó la lección de que el umbral está calibrado para la SALIDA del map. **VOCAB:** reincidió "imprime" por "retorna/devuelve" (lo reconoció riéndose); se le dio el autocheck *"¿hay un console.log? no → no se imprime"*. Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_aprende_con_analogias]], [[feedback_animo_evidencia_progreso]].
  - **07 (CLOSURES con estado) — APROBADO (6/6 + typecheck limpio, 25 jun 2026).** Concepto único: `let` mutable declarado EN MEDIO (en la factory, fuera de la función devuelta) que persiste entre llamadas; analogía máquina dispensadora de tickets (cada `factory()` = comprar una máquina NUEVA con su papelito independiente). Resolvió los 5 solo, pero cada drill destapó un matiz fino: **D1 `crearContador` — cuerpo bien a la primera, pero añadió comentarios-demo FALSOS** (`crearContador() // 1 // 2 // 3`) que delataban el modelo cruzado factory-vs-inner: llamar a la FACTORY 3 veces crea 3 contadores frescos (da 1,1,1), no continúa la cuenta; además la factory devuelve una FUNCIÓN, no un number, así que el `// 1` ni puede ser cierto. Es el reincidente "comentario con resultado falso" + eco del ENTREGAR≠EJECUTAR del 06. Pregunta de control (`a();a();b();` → ¿b() da 1 o 3?) respondida PERFECTA: *"1 porque es su propia máquina con n en 0"*; corrigió el demo a `const c=...; c();c();c() // 3`. **D2 `crearAcumulador` — slip LEER≠GUARDAR:** escribió `(n) => n + total` (lee `total` pero nunca le ESCRIBE de vuelta) → `total` clavado en 0, la 1ª llamada coló de chiripa (5+0=5) y de ahí se rompió; lo arregló a `total = total + n; return total`. Regla que quedó: un closure solo recuerda lo que le ESCRIBES de vuelta (puente con `useState`). **D3 `crearAlternador` — trampa del ORDEN:** voltear-antes-de-devolver (`comienzo = !comienzo; return comienzo`) arrancando en `true` da `false,true,false`. Eligió la opción ① (arrancar en `false`) tras trazar la tabla; quedó nota de que el nombre `comienzo=false` miente un poco. Hubo una pausa "revisa de nuevo" sin cambios = no había guardado el archivo (Ctrl+S). **D4 `crearLimitado(max)` — limpio:** combinó contador mutable + valor fijo capturado (`max`), eligió bien `<=` (incrementa-luego-compara). **D5 capstone `crearContadorDesde` — MISMO slip del orden que D3, en versión number:** sumó-y-devolvió (`base=base+paso; return base`) → `15,20,25`, saltándose el `inicio`. Contraste pedagógico clave: líneas IDÉNTICAS a las de D2 pero ahí querías el valor NUEVO y aquí el VIEJO ("coja turno": entrega el actual, luego avanza) → patrón guardar-en-temp-antes-de-avanzar (`const actual = base; base += paso; return actual`). Cerró tras la traza. **Vocab/patrón a vigilar:** el "comentario con resultado falso" volvió a aparecer (D1) y la confusión factory-call vs inner-call es el filo a reforzar en FASE 2 (`useState`, handlers). Día de buen impulso: pidió cerrar los 10 archivos de la carpeta hoy. Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_aprende_con_analogias]].
  - **08 (composición — `g(f(x))`) — APROBADO (5/5 + typecheck limpio, 26 jun 2026). PRIMER ejercicio del bloque sin patrón map/filter, así que el slip gemelo no tenía dónde aparecer.** Resolvió los 5 SOLO y limpios A LA PRIMERA en las dos capas: encadenar dos/tres con anidado `h(g(f(n)))` en el orden correcto, `procesar` con cambio de tipo string→number→string (incluido el tipo de retorno), `repetir2` `f(f(n))`, capstone `encadenarYaplicar` que devuelve el number (no la función). **WIN del slip "comentario con resultado falso":** sus 4 líneas-traza (`...(4) // n=4 -> 5 -> 10 -> 7`) están TODAS bien calculadas — el resbalón que arrastraba desde `03-arrays` y los closures del 07 (el `// 1 // 2 // 3` mentiroso) NO apareció. **CLICK metacognitivo grande (lo trajo él):** notó que el drill 5 le hizo entender los 4 anteriores y que "debería haber ido primero". Se le validó y se le dio el nombre: el 5 es `g(f(n))` DESNUDO (aplica ya, devuelve number) y 1–4 son ESE MISMO núcleo envuelto en `(n) =>` (fabrican una función reutilizable). Analogía **taza vs cafetera** (aplicar-ahora vs entregar-la-máquina-para-disparar-después) = eco directo del ENTREGAR≠EJECUTAR (06) y la máquina dispensadora (07): una función que devuelve otra es una fábrica. Matiz honesto sobre el orden: su instinto concreto→abstracto es didáctica legítima, pero el 5 va de último a propósito porque el capítulo está enganchado a closures (07) y la destreza entrenada es FABRICAR la función compuesta, no calcular `g(f(3))`. **Pregunta de control (¿`procesar` al revés `f(g(s))`?) respondida BIEN:** "chocan los tipos de lo que esperan ambas funciones" → se afiló a la versión precisa (meter el string en `g` que espera number rompe en la llamada interna; el encadenado va porque el TIPO DEL MEDIO, number, conecta la salida de f con la entrada de g). Ver [[feedback_animo_evidencia_progreso]], [[feedback_aprende_con_analogias]].
  - **09 (PIPE — aplicar una LISTA de funciones con `reduce`) — APROBADO (5/5 + typecheck limpio, 27 jun 2026).** Concepto: en vez de anidar `e(d(c(b(a(x)))))`, guardas los pasos en una lista `((n: number) => number)[]` y los aplicas con un `reduce` cuyo acumulador es "el dato según sale de cada paso" y cuyo inicial es la entrada. **Drill 1 `aplicarPasos` ya estaba** (el motor reduce). **Drill 2 `aplicarPasosTexto` (gemelo strings):** tradujo el tipo `((s: string) => string)[]` leyendo su propia frase en español — PERO antes hubo un alto grande en la SINTAXIS del tipo (`((n: number) => number)[]` "se me hace chino"): se desarmó por capas con escalera de sustitución (`number` → `number[]` → `(n)=>number` es un TIPO, la FORMA de una función, no una función → `(función)[]` = array de funciones), y el papel de los `()` para que el `[]` se enganche a TODA la función (contraste `(n)=>number[]` = función que devuelve array, vs `((n)=>number)[]` = array de funciones; analogía "caja de (manzanas rojas)"). Cerró con su lectura correcta: "un array de funciones que reciben string y retornan string"; matiz vocab: "lista"="array" (no "lista a modo de array"). **Drill 3 `pipe` — EL MURO de la sesión, reapareció el concepto función-que-devuelve-función ("no entiendo el drill 3").** Primero escribió la versión "taza" (reduce SUELTO ejecutándose ya, con un `0` INVENTADO como inicial, retorno `number`) en vez de la "cafetera" (DEVOLVER una función). Se destrabó EXACTO como el patrón que le funciona: UN ejemplo paralelo simple SIN reduce (`multiplicador(factor) => (n) => n*factor`, `triple = multiplicador(3)`) + tabla recibe/devuelve/cuándo-llega-el-dato + analogía cafetera (entregar la MÁQUINA apagada; el grano `n` lo pone quien la enciende, después). Lo cerró solo: `return (n) => pasos.reduce(..., n)`, tipo de retorno `(n: number) => number`. Eco directo de 06 (ENTREGAR≠EJECUTAR), 07 (máquina dispensadora) y 08 (taza vs cafetera). **Naming cazado:** nombró la variable-resultado `pasos` (MIENTE: guarda la máquina/tubería, no los pasos, que son lo que PASÓ a `pipe`; además choca con el parámetro `pasos`) → renombró a `tuberia` + `let`→`const` (nunca reasigna). **Drill 4 `pipeTexto` (gemelo strings de 3) — SOLO, sin ayuda.** **Drill 5 `procesarCada` (capstone) — `.map` + reduce inline A LA PRIMERA** (`nums.map((n) => pasos.reduce(..., n))`). **REINCIDIÓ "comentario con resultado falso" DOS veces, lo cazó/corrigió ambas:** (a) drill 1 dejó `aplicarPasos(5, ...) // = 7` (copió el 7 del ejemplo con n=3) → recalculó SOLO `((5+1)*2)-1 = 11` y reescribió la traza paso a paso completa (buen hábito); (b) drill 4 `// "HOLA,BUENOS Días"` con DOS errores — además del slip, una MISCONCEPTION de `.trim()`: creía que quita espacios INTERNOS → se enseñó que trim solo limpia los EXTREMOS (el espacio de la coma queda) y que `.toUpperCase()` va ENTERO ("DÍAS", no "Días"); corrigió a `"HOLA, BUENOS DÍAS"`. **WIN grande: construyó su PROPIA analogía — el TÚNEL DE LAVADO automático** (coche=dato, estaciones=pasos en orden, salida de una=entrada de la siguiente; `pipe` = MONTAR el túnel vacío sin coche todavía → por eso devuelve una función; `procesarCada` = una FILA de coches por el mismo túnel = el `.map`). Internalización real, no recitado; se reusará en FASE 2. Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_aprende_con_analogias]], [[feedback_animo_evidencia_progreso]].
- `03-arrays/` — **01 APROBADO** (antes 10). Arrays + callbacks (map/filter/reduce), 9 drills en escalera (A=map / B=filter / C=reduce / D=higher-order). Refuerza arrays tipados (`number[]`), transformar/seleccionar/combinar, recibir callbacks (`nums.map(fn)`) y encadenar (`.filter(...).length`). 9/9 tests.
  - **03 (refuerzo `reduce`, jun 2026) — COMPLETO. Drills 1–7 APROBADOS; 8–10 RESUELTOS por el usuario (8 `todosPositivos`, 9 `sumaDeCuadrados`, 10 `contarParesImpares` capstone acum objeto) — falta solo revisión de coach del razonamiento de 8–10, el código está correcto.** 10 drills aislando `.reduce` (alcancía): número → cambio de tipo → booleano → objeto. 1–3 ya estaban. 4 `maximo`: cazó que faltaba el inicial `-Infinity` (no `0`, que cuela un fantasma; no `Infinity`, que gana siempre) — entendió que `Infinity` es un "tope garantizado", no un número a memorizar; sin inicial `reduce` toma el 1er elemento y revienta en `[]`. 5 `concatenar` (neutro `""`) y 6 `longitudTotal` (`string[]`→`number`, cambio de tipo con `valor.length`): leyó bien acum/valor/inicial. 7 `contarVerdaderos` (`acum + (valor ? 1 : 0)`): dedujo SOLO que contar falsos sería `!valor`; se le corrigió vocabulario (el ternario evalúa el VALOR/veracidad del booleano, no "si existe"; `if(valor)` = truthiness, ≠ `=== true`). **Retomar por el drill 8 `todosPositivos`** (acum `boolean`, inicial `true` como neutro de `&&`, `acum && valor > 0`); luego 9 `sumaDeCuadrados` (cuadrado dentro del reduce) y 10 `contarParesImpares` (capstone: acum OBJETO, `...acum`).
- `04-objetos/` — **CARPETA CERRADA (01–10, 19 jul 2026).** Con el capstone 10 queda COMPLETADO el entrenamiento de TypeScript puro → siguiente hito: FASE 2 (React + TS).
  - 01 (antes 06) — objetos: shapes, opcionales y `readonly` por propiedad.
  - **02 (refuerzo, jun 2026) — APROBADO (7/7).** Actualización INMUTABLE con spread `{ ...obj, prop: ... }`. Surgió porque no entendía la línea `{ ...acum, pares: acum.pares + 1 }` del capstone de `03-arrays/exercise-03` (drill 10). 7 drills en escalera (A=copiar/pisar, B=cambio booleano y calcular-desde-lo-que-había, C=capstone reduce con acum objeto tocando 2 props). Aprendizajes que se consolidaron: (a) el spread copia y la propiedad escrita DESPUÉS pisa (orden manda); (b) `obj.prop + 1` LEE, no muta; (c) drill 6 `aplicarIva`: error conceptual `* iva` (solo el impuesto, 190) → `* (1 + iva)` (precio+impuesto, 1190); puente con el neutro `1` de multiplicar; (d) el `...acum` es NECESARIO solo si dejas propiedades sin tocar — en `resumirCompra` reescribe las 2 props, así que sobra (decorativo), a diferencia de `contarParesImpares` donde sí hacía falta; (e) las dos formas de retornar objeto en arrow: `=> ({...})` (paréntesis = "esto es un valor objeto", evita que `{` se lea como cuerpo/bloque) vs `=> { return {...} }`. Vocabulario afinado: propiedades (de objeto) ≠ parámetros (de función); "retornar" lo hace la función, "tener propiedades" el objeto.
  - **03 (refuerzo, jun 2026) — APROBADO (8/8 tests, tipos limpios).** Actualización inmutable ANIDADA: objeto dentro de array (`.map`+ternario) y dentro de diccionario (`{ ...reg, [id]: { ...u, ... } }`, spread shallow + llave calculada `[id]` + guard del `noUncheckedIndexedAccess` que vuelve `reg[id]` = `Usuario | undefined`). 7 drills: D1 (1–3 arrays), D2 (4–5 diccionario con guard), D3 (6–7 capstone carrito, el 7 combina `.map` para bajar cantidad + `.filter` para eliminar el que llega a 0). Aprendizajes que costaron: (a) **D2 disparó la trampa esperada** — aplicó `.map` + `r.id` sobre un diccionario (que no es array y donde el id es la LLAVE, no una propiedad del usuario); se corrigió con la analogía casillero-con-etiquetas vs fila-numerada. (b) **El `[id]` (llave calculada) fue el muro real**: dijo "sigo sin entender" varias veces; se destrabó con escalera de sustitución concreta (`{ [id]: true }` con `id="carrito9"` → `{ carrito9: true }`; luego nombre repetido → "gana el último"; luego con `...reg`). Frase que quedó: "los corchetes usan el VALOR de la variable como NOMBRE de la propiedad, no el texto literal" (ojo: primero lo dijo al revés, "cambia valor no nombre" → corregido). (c) confundió los dos trabajos del `:` (tipo `edad: number` vs valor `edad: 5`) → aclarado por "¿qué hay a la derecha, un tipo o un valor?". (d) D3·7: intentó meter el `.filter` DENTRO del `.map` ("sobre el return del spread") → se enseñó que son DOS estaciones encadenadas `arr.map(...).filter(...)`, no anidadas (`.map` transforma, no elimina; `.filter` decide quién sobrevive). Nota: 4 errores TS2532 estaban en el `.test.ts` de andamiaje (acceso `arr[0].x` sin `?.`), no en su solución — corregidos a `arr[0]?.x`.
  - **04 (refuerzo `.map`+`.filter` encadenados, jun 2026) — APROBADO COMPLETO (10/10 drills, 10/10 tests, typecheck limpio).** Era el "Bloque E" dentro de exercise-03; a petición del usuario se MOVIÓ a archivo propio (`exercise-04.ts` + test) y se amplió de 6 a 10 drills — le resultaba engorroso subir a leer los tipos al inicio del archivo, así que ahora CADA TIPO está definido justo encima del bloque que lo usa (mantener ese formato en futuros refuerzos largos). Escalera: A (1–3) aísla `.filter`, B (4–5) aísla `.map`, C (6–10) encadenan.
    - **Hitos de la sesión (12 jun 2026), drills 1–8:** (a) 1–3 limpios y rápidos (1 booleano tal cual sin `=== true`; 3 con `!` evitando `=== false` por decisión propia — se le enseñó el matiz: con `boolean` estricto son equivalentes, con `boolean | undefined` no). (b) Pregunta suya valiosa en el 2: "¿stock 0 o null quedan fuera?" → se separó: el 0 sí por `> 0`; el null NI LLEGA (contrato `stock: number`); y preguntó si entonces "había que" añadir `| null` → NO: **el tipo se elige por evidencia, no por miedo** (`| null` solo si el dato real puede traerlo; si no, es trabajo falso defendiéndose de fantasmas — conectado con su regla de F5 "pon `?.` solo donde puede ser null"). (c) En el 4 preguntó por qué el `return` va entre `{}` → se enseñó a fondo los DOS MODOS de la arrow: **VENTANILLA** (expresión: entrega directa, sin return) vs **OFICINA** (bloque `{`: varios trámites, nada sale sin `return` explícito), y los DOS TRABAJOS del `{` (crear objeto / abrir cuerpo) — tras `=>` JS asume SIEMPRE cuerpo, el `(` lo desambigua ("encapsula/protege un valor", frase suya). En el quiz de 3 etiquetas falló justo la `c)` `({...})` → se destrabó con "¿dónde está el return si fuera cuerpo?" + regla mecánica "mira lo PRIMERO tras la flecha". Reescribió el 4 de oficina a ventanilla por iniciativa propia. (d) VOCABULARIO corregido (vigilar, reincide): "map recorre cada PROPIEDAD del array" → los arrays tienen ELEMENTOS, los objetos PROPIEDADES, map recibe el elemento ENTERO; y "se imprime" por "se devuelve/transforma" (conectado con su `imprimir: void` de D3). También "se filtra solo EL que cumpla" (singular) → TODOS los que cumplan. (e) **Analogía que ÉL construyó y quedó como canon del bloque: map = FÁBRICA (salen todos, algunos defectuosos), filter = CONTROL DE CALIDAD (no fabrica ni repara, decide qué llega al cliente; se para a la SALIDA porque los defectos no existen antes de fabricar)** — nació de corregirle el "colador 2 veces" (map NO es un filtro ni atrapa nada). (f) Pregunta suya de las dos capas en el 6: ¿rebajar 50 a un precio de 40 da error? → NINGUNA capa protesta: -10 es `number` válido (TS vigila FORMAS) y JS resta feliz; el -10 vive ENTRE estaciones y muere en el filter — la regla de negocio la vigila el código, no el compilador. (g) 7 perfecto a la primera con narración previa del flujo. (h) El 8 "lo pilló" → pista = su propio `quitarUnaUnidad` + esqueleto con huecos; lo llenó bien. Cambió `Enemigo.id` a `number` por su cuenta (coherente: tipo+firma+ejemplos) → se ACEPTÓ y se sincronizó el test (lección F3 repetida: cambiar un tipo obliga a sincronizar el test; los tests runtime seguían verdes porque JS no mira tipos). (i) **PATRÓN A VIGILAR (costó 3 revisiones):** en sus comentarios de ejemplos escribe el resultado INCOMPLETO — omite los elementos que el ternario no toca (`// → [{...vida:7}]` con 3 enemigos entrando) y los números a ojo (10-11 le salió "0", luego "-10", al fin "-1"; se descartó el modelo videojuego de vida clavada en 0: la resta no tiene piso, el clamp sería `Math.max(0,...)` explícito). Se le dijo: un comentario con resultado falso es peor que no tener comentario. Sus 3 ejemplos finales del 8 cubren golpe normal / id inexistente / golpe letal. **PENDIENTE al retomar: verificar que corrigió el comentario de la línea ~161 (ejemplo 1 del drill 8, debe listar los 3 supervivientes).**
    - **Cierre del bloque (12 jun 2026), drills 9–10:** (a) El 9 (`asequiblesConEnvio`) salió BIEN A LA PRIMERA en código (map suma envío, filter `<=`, ventanilla), y razonó bien de palabra el caso límite. (b) **PATRÓN COMENTARIOS REINCIDIÓ FUERTE — vigilar en próximos bloques:** el comentario pendiente de la línea ~161 (resultado incompleto del drill 8) necesitó TRES recordatorios en la sesión y al final NO lo corrigió él — pidió "haz los cambios tú" y los hizo el coach (aceptado por ser comentarios, no código de drill). Además: al cambiar los números de su ejemplo dejó un `$810000` fantasma desincronizado, y reincidió 2 veces en "el presupuesto es MAYOR" tras corregirle que `<=` incluye IGUAL (frase correcta: "el precio final NO SUPERA el presupuesto"). El coach dejó escrita la pareja de ejemplos del caso límite (presupuesto 810 → sobrevive con `<=`; 809 → se cae) — releerla si vuelve a confundir `<` con `<=`. (c) El 10 (capstone `depurarCarrito`) PERFECTO a la primera: map sin ternario + spread + filter, sin ayuda. (d) Pregunta de control de cierre (orden invertido filter→map en el 10) respondida BIEN: vio que saldría el item zombi con `cantidad: 0` porque el portero miraría la cantidad VIEJA — la regla del bloque (el filter juzga lo que la fábrica acaba de crear → va después) quedó consolidada.
  - **05 (`Object.keys` / `values` / `entries`) — COMPLETO (12/12 tests + typecheck + lint limpios, 12 jul 2026).** Drills 1–5 ya estaban. **Se AUTORÓ escalera R (R1–R7) a petición suya: el nudo era `.map(([clave, valor]) => ...)` — "paréntesis → corchete → paréntesis me enreda".** Se desmontó en 3 CAPAS (paréntesis de la LLAMADA a map / lista de PARÁMETROS de la flecha / PATRÓN de desestructuración) con la clave: **la flecha recibe UN solo parámetro; el corchete no añade otro, ABRE el que ya hay** (analogía: un paquete de Correos con dos cosas dentro). R1–R3 tupla por índices sin flechas; R4 EL SALTO (mismo cuerpo, patrón en posición de parámetro); R5–R6 dentro de map; R7 capstone entries+sort+map+join. Aprendizajes: (a) **tupla ≠ array** — `entrada[0]` NO da `| undefined` pese a `noUncheckedIndexedAccess` (longitud fija y conocida), a diferencia de `xs[0]`; por eso `Object.entries` devuelve `[string, number][]`. (b) El **hueco** `([, valor])` para saltarse una pieza (la coma sola que abre el corchete) — en R6 lo ESQUIVÓ volviendo a índices (correcto y limpio, pero rodeó justo lo que el drill enseñaba; se le señaló sin forzar). (c) **REINCIDIÓ el error de sintaxis que mata el parseo**: dejó un `return Object.` a medias → vitest dijo "no tests" (no "R6 falla") y murió el archivo entero con sus 12 tests. Tercera vez (eco del `=> )` de 01/05 y el `{ data.host }` de 01/07). (d) En R7 se fue a **point-free** (`.map(formatearConIndices)`) por iniciativa propia — se le enseñó el footgun de `["1","2","3"].map(parseInt)` → `[1, NaN, NaN]` (map pasa 3 args) y por qué el `sort` sin copia es seguro aquí (`Object.entries` ya fabrica array nuevo). **VOCABULARIO (pregunta suya): clave + valor JUNTOS = PROPIEDAD; el valor no es "de la clave" sino de la propiedad; ENTRADA (entry) = el par como tupla.** Ver [[project_05_diccionario_vocabulario_ts]].
  - **06 (diccionarios `Record<string, number>`) — EN CURSO (12 jul 2026). Drill 1 `contar` hecho; 2–5 pendientes. Escalera R (R1–R11) MONTADA y sin resolver.** Dijo "el drill 1 me cuesta entenderlo" señalando `({ ...acumulador, [palabra]: (acumulador[palabra] ?? 0) + 1 }), {})`. **Se AUTORÓ escalera R aislando los CINCO mecanismos apilados en esa línea:** spread / llave calculada / leer con `?? 0` / los paréntesis de la flecha / el acumulador inicial. R1–R3 copiar-añadir-pisar; **R4–R5 la LLAVE CALCULADA** (`{ [clave]: v }` vs `{ clave: v }` — ojo: es el corchete OPUESTO al del ejercicio 05, aquel ABRE una tupla, este CALCULA un nombre); R6–R7 leer con respaldo y **R7 `sumarUno` = UNA vuelta del reduce escrita a mano** (el peldaño clave); **R8 la trampa del paréntesis** (`=> { valor: n }` es un BLOQUE y devuelve `undefined`; `=> ({ valor: n })` devuelve el objeto) — se le pide escribir la versión MALA a propósito y mirar el `[undefined, undefined]`; R9–R10 ya con reduce (R9 reconstruye el drill 1); R11 reduce-campeón, prepara el drill 5 `masFrecuente`. Protocolo verificado: soluciones typecheck (strict + `noUncheckedIndexedAccess`) + runtime OK → cuerpos vaciados → 15 rojos por diseño (11 nuevos + los 4 drills originales). Nota: la llave calculada YA fue muro en `04-objetos/exercise-03` ("sigo sin entender") — es su segunda pasada por el mismo concepto. Ver [[feedback_drills_en_escalera]].
  - **07 (transformar VALORES — `entries → map → fromEntries`) — COMPLETO (19/19 tests + typecheck limpio, 14 jul 2026). CERRÓ el bloque que abrió diciendo "todo lo que queda es lo que más me ha costado y aún me cuesta".** Abrió respondiendo "TODO" al AskUserQuestion de dónde se le hacía niebla el viaje. **Se AUTORÓ escalera E (E1–E14) que desarma el viaje en mecanismos de un paso:** E-A mirar los pares (`entries` devuelve array de arrays), E-B abrir UN par (índice `par[0]`/`par[1]` → E7 ⭐ el SALTO al desempaquetado en el parámetro `([clave, valor]) =>`, con test que compara E6==E7 para probar que son la MISMA función con distinta puerta), E-C recorrer con `.map` (listas planas), E-D montar con `fromEntries` desnudo, E-E el viaje completo (E12 clonar = prueba de que entries/fromEntries son inversas; E13 en 3 líneas con **la trampa del `any` silencioso** si no anotas `const pintados: [string, number][]` — `fromEntries` traga el `(string|number)[][]` por una sobrecarga-escotilla y devuelve `any` SIN gritar: aquí TS CALLA, no grita; E14 el drill 1 reconstruido). Protocolo verificado: solución 19/19 + typecheck limpio → cuerpos vaciados → rojos por diseño. **Resolvió E1–E14 + drills 1–5 SOLO.** Hitos: (a) **el escalón difícil (E7, desempaquetar en el parámetro) — cerrado**; escribió `${clave}=${valor}` usando los nombres directos, el `([clave, valor]) =>` dejó de ser jeroglífico. (b) **Transferencia real, sin pedírsela:** la **casilla vacía** `([, valor])` aprendida en E9 la reusó sola en el drill 3 (`filter`); y `.map(describirParBis)` **point-free** (ENTREGAR≠EJECUTAR, la cafetera del 02 / `onClick={handleClick}`) en E10. (c) **drill 3 `soloPositivos` — eligió bien `.filter` (descartar) vs `.map` (transformar)**; drill 4 `valoresATexto` — **el cambio de tipo del valor number→string (su slip histórico) NO cayó**, firma `Record<string,string>` respetada; drill 5 capstone `aplicarDescuento` limpio. **REINCIDENTE cazado — "comentario con resultado falso":** en E3 la traza decía `["b", 10]` (copió el 2º par) cuando `primerPar` da el 1º `["a", 5]`; corregido. **PATRÓN NUEVO de gran valor — la DIRECCIÓN de `fromEntries` en los comentarios, invertida 3 VECES (drills 3/4/5):** describió `fromEntries` como "recibe objeto, devuelve lista" (que es lo que hace `entries`, su INVERSA). Diagnóstico confirmado con su propia mano: en **E13** (código escrito en orden de EJECUCIÓN, entries arriba/fromEntries abajo) escribió la traza de `fromEntries` CORRECTA (lista→objeto); en drills 3/4/5 (`fromEntries` ENVOLVIENDO por fuera, escrito arriba) la invirtió. **No confunde qué hace la función — sigue el orden en que LEE en vez del orden en que se EJECUTA. Es su "leer ≠ ejecutar".** Regla que quedó para 08/09: cuando `fromEntries` envuelve por fuera, anotar de DENTRO afuera (empezar por el `entries` del centro y subir). Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_trace_lines_comentadas]], [[feedback_drills_en_escalera]], [[feedback_animo_evidencia_progreso]].
  - **08 (AGRUPAR una lista — `groupBy`) — CERRADO (17/17 tests + typecheck limpio, 18 jul 2026). REHECHO DESDE CERO a petición del usuario.** El archivo venía enmarañado de idas y vueltas (const-drills que él rechazó: quería FUNCIONES en escala, no constantes). Se reconstruyó como **escalera de 17 drills granular**, conservando los mismos ejercicios pero partiendo cada salto en peldaños de 1–3 líneas, con protocolo verificado (solución 17/17 + typecheck → cuerpos vaciados → 17 rojos). BLOQUE 4 baja EL MURO en rampa: **meter UN elemento (5/6) → `meterDosAMano` arrastre a mano (7) → `for` (8) → `reduce` (9)**; luego clave calculada (`paridad`→`agruparPorParidad` 10/11), **groupBy con objetos genérico (12 ⭐)**, contar (13), Set (14/15), reduce-campeón (16/17). **ARCO EMOCIONAL de la sesión (18 jul):** abrió con el `for` roto en el editor y diciendo *"R1 es re complicado"* y *"esto es una locura"* (por la composición función-sobre-función); cerró **resolviendo SOLO** reduce, groupBy genérico, count, Set y campeón. Se le reencuadró la composición como lo contrario del caos (cajitas de 1 línea, nunca todas en la cabeza a la vez; analogía cocinar-con-ingredientes-ya-hechos) y con evidencia dura de su propio avance. Hitos técnicos: (a) **drill 6 `meterEn` genérico — vivió "test verde ≠ tipos" otra vez**: reusó `agregarEnCasillero` (fijada a `number`) en un genérico `<T>` → runtime verde, typecheck rojo (`TS2322`/`TS2345`); lo cerró inline-ando la expresión con `T`. (b) **cuándo el `reduce<...>` sobra vs hace falta**: en 11 la anotación era redundante porque el **tipo de retorno de la función** da contexto; en 16 SÍ hace falta porque la semilla es `undefined` y el `?.[0]` corta el contexto → `reduce<[string, number] | undefined>`. Entendió el *porqué*, no lo puso a ciegas. (c) **preguntas suyas de mecanismo, señal de que desarma en vez de copiar:** de dónde sale el `:` de `{ Zapatos: 2 }` (está en su `[producto.categoria]:`, el `[...]` calcula la clave, el `:` no se mueve); para qué el spread de `[...new Set(xs)]` (Set no es array → el `[...]` traduce); si `{Zapatos:2}` era el return exacto. (d) **el "segundo spread" = acumular vs pisar** costó (dijo "no se aclaró") → se bajó a mecánica pura de `...` sobre arrays diminutos (`[...viejo,2]` vs `[viejo,2]` vs `[2]`). (e) resolvió 14 con `reduce`+`includes` (válido) antes de que se le enseñara `[...new Set()]` (O(n) vs su O(n²)); y usó `const` vs `let` según reasignación. **PREFERENCIA NUEVA:** dejar un recordatorio comentado del `type` al lado del drill que lo usa (no subir al inicio del archivo) → ver [[feedback_type_reminder_local]]. Ver [[project_ts_mindset_shift]], [[feedback_animo_evidencia_progreso]], [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_drills_en_escalera]].
  - **09 (INDEXAR por id — `Record<number, T>`) — CERRADO (8/8 tests + typecheck limpio, 19 jul 2026). Resuelto SOLO.** Escalera de 8 drills: `ponerItem`→`indexarDosAMano`(arrastre)→`indexarPorId`(reduce)→`buscar`/`nombrePorId`(guard `?.`/`??`)→`renombrarItem`→`actualizarNombre`(⭐ guard+componer piezas)→`nombresDe`(capstone). Drills 1–6 ya venían resueltos (con sus trazas y comentarios didácticos); 7–8 en esta sesión. **Drill 7 ⭐ `actualizarNombre` — código PERFECTO a la primera** (`const item = indice[id]` + guard `if (item===undefined) return indice` con narrowing + `ponerItem(indice, renombrarItem(item, nombre))`, sin spread anidado). **El único fallo fue el COMENTARIO de traza (reincidente "comentario con resultado falso"):** en la llamada con id inexistente (9) escribió `{9:{id:9,nombre:"z"}}` — inventó un item nuevo, lo CONTRARIO de su propio guard (que devuelve el índice IGUAL). Diagnóstico que quedó: el código demuestra que el mecanismo lo tiene; el slip es de TRAZADO (leer≠ejecutar), no de comprensión. Coach corrigió los comentarios a petición suya. **Dos preguntas de mecanismo suyas, muy buenas:** (a) qué accede `indice[id]` → se destrabó la trampa de los DOS `id` que aquí valen 1 (la CLAVE del casillero vs la PROPIEDAD `id` del item); `indice[id]` es lookup directo por clave, NO busca por campo (contraste con `find`). (b) qué hace falta para caer en `return indice` → entendió que depende de que el id NO sea clave del record (da igual el nombre). **ANALOGÍA PROPIA, canon del cierre: "el id es la CERRADURA de la chapa"** — aunque solo cambie el nombre, el id identifica/localiza el casillero y es INMUTABLE; por eso el item renombrado (conserva su id) vuelve al MISMO casillero y PISA al viejo, no crea uno huérfano. Lo conectó solo con la identidad inmutable / clave primaria de BBDD. **Drill 8 `nombresDe` (capstone) — QUINTO gemelo del patrón filter/map+extraer-campo, y los TRES slips históricos NO aparecieron ni uno** (`.map(x=>x)` no-op / tipo de retorno viejo / comentario falso): eligió `.map` (lista→lista), reusó `nombrePorId`, firma `string[]` directa, traza honesta, a la primera. El músculo del slip, que en el 08 aún cedía a medias, aquí aguantó entero. Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_trace_lines_comentadas]], [[feedback_aprende_con_analogias]], [[project_ts_mindset_shift]], [[feedback_animo_evidencia_progreso]].
  - **10 (CAPSTONE analítica de ventas) — CERRADO (10/10 tests + typecheck limpio, 19 jul 2026). Resuelto SOLO, los 10 drills, sin pedir una sola pista.** Escalera: `montos`/`totalGeneral`→`sumarEnCategoria`(una vuelta)→`totalPorCategoria`(reduce)→`categorias`(Set)→`campeonDeTotales`/`categoriaTop`→reporte paso a paso (`ordenarPorTotalDesc`→`lineaDe`→`reporte`). **CIERRA la carpeta y el TS puro.** Hitos: (a) **el `?? 0` del drill 3 lo puso solo y supo explicarlo** — con `noUncheckedIndexedAccess` no es opcional, `acumulador[categoria]` es `number | undefined` y sin `??` no compila. (b) **Drill 2 `totalGeneral`: NO reusó `montos` como pedía el enunciado**, redujo directo sobre `ventas` — su versión es correcta y de UNA pasada (mejor que la pedida); preguntado si era criterio o despiste, respondió **despiste de lectura del enunciado** (patrón a vigilar: leer el enunciado ENTERO, no la primera línea). Se dejó su versión, no se empeoró el código para cumplir la consigna. (c) **REINCIDIÓ el "comentario con resultado falso"** en el drill 10: pegó en `totalPorCategoria(ventas)` la traza de `ordenarPorTotalDesc` (copy-paste del drill 8) — `totalPorCategoria` recibe `Venta[]` y devuelve `{ A: 15, B: 20 }`, nunca ve pares. Mientras editaba dejó además `{ Acc: 15, B: 20 }` con claves desincronizadas de su propia salida. **Regla que quedó: al trazar, COPIAR la clave literal, no una parecida.** (d) **CRÍTICA SUYA MUY BUENA, aceptada:** la primera corrección del coach metía comentarios de 100+ chars colgando de una llamada anidada; dijo *"el drill apenas se puede leer, se ve muy desordenado"* — tenía razón. Se le ofrecieron 3 formatos rankeados y **eligió pasos intermedios con nombre** (`totales`/`ordenados`/`lineas`), que además de legible le da NOMBRE a cada valor intermedio (refuerza el vocabulario pendiente, ver [[project_05_diccionario_vocabulario_ts]]). **Lección de fondo del cierre: el código va perfecto, el slip vivo es el TRAZADO (leer≠ejecutar) — mismo diagnóstico que en el 09.** PENDIENTE menor: partir la línea de ~180 chars de `campeonDeTotales`. Ver [[feedback_trace_lines_comentadas]], [[feedback_jerarquia_opciones_rankeada]], [[feedback_comentarios_didacticos]].
- `05-unions-narrowing/` — **CARPETA COMPLETA (10/10 archivos, 75/75 tests + `tsc -b` limpio, 4 jul 2026).** 01, 02 y 03 APROBADOS de antes (03 completo, 29/29 tests): 01 (antes 05) tipos literales y unions de literales; 02 (antes 07) narrowing con `typeof` y `undefined`; **03 (refuerzo, jun 2026)** narrowing con objetos y `null` (surgió en el parcial B3). **04–10 RESUELTOS por el usuario en una sola sesión larga (4 jul 2026), coach Concepto→Ejemplo→drill, todo runtime + `tsc -b`.**
  - **A–D (APROBADOS):** trampa `typeof null === "object"` (descartar null por valor / truthiness, NO con `typeof`) + operador `in` para distinguir objetos sin tag (escalera C/D con 1→3 variantes, campos compartidos, capstone null+`in`).
  - **BLOQUE E (APROBADO, E1–E6):** el `null` en el borde de una API REAL, enmarcado en los dos proyectos del usuario (portfolio + e-commerce junior). Enseñó por escrito `?.` (optional chaining) y `??` (nullish coalescing) por primera vez. Drills: recurso null (404), campo opcional null, descuento null, `?.`+`??` en una línea, normalizar carrito null a `[]`, capstone con formato `$`. Aprendizajes clave que costaron: `throw` vs `return` (un valor de respaldo se DEVUELVE, no se lanza — lo confundió 2 veces); `?? []` NO produce `[undefined]` sino `[]` (0 elementos); reuso DRY de `precioFinal` en el capstone (criterio sobre su nivel).
  - **BLOQUE F (APROBADO, F1–F6):** sintaxis fina de `?.`/`??`. F1 encadenar `?.` dos niveles (lee bien la posición del `?.` con la regla mecánica "¿lo de la IZQUIERDA del punto puede ser null?"). F2 trampa del `0` (`??` vs `||`, preserva el `0` legítimo). F3 forma `?.[]` (índice opcional): aquí su `if (length===0)` chocó con `noUncheckedIndexedAccess` (TS no conecta el chequeo de `length` con `[0]`, sigue `string | undefined`) → la idiomática `fotos?.[0] ?? fallback` resuelve los 3 casos y satisface a TS. Cambió `placeholder.png`→`.webp` por realismo; se actualizó el test y el enunciado a `.webp` (lección: cambiar un valor obliga a sincronizar el test que lo verifica). F4 forma `?.()` (llamada opcional): TENÍA EL MODELO MENTAL CRUZADO — creía que accedía al DOM/evento `onClick`; se corrigió a fondo: `b` es un objeto plano, `onClick` una propiedad que guarda una FUNCIÓN (un valor), `b.onClick` la lee y `()` la ejecuta; puente con `props.onClick?.()` de React. F5 encadenar `?.`+índice: error conceptual valioso — puso el `?? "vacío"` A MITAD de la cadena (`u.carrito?.items ?? "vacío"`) creando un tipo mezcla `array | string`; se enseñó que el `??` va UNA vez AL FINAL (analogía tobogán+colchón). Y CAZÓ SOLO un `?.` de más en `items?.[0]` (items no es `|null`) → dedujo la regla "pon `?.` solo donde la izquierda puede ser null/undefined". Quedó la versión mínima de 2 `?.`. F6 capstone 3 formas (`?.prop`+`?.()`+`??`): salió a la primera, usó `??` y no `||` para preservar el descuento `0%` sin recordárselo. Nota histórica: en F2 sobrescribió con un ternario de strings (mi ejemplo "del mundo real") y lo rompió; se aclaró que ese ejemplo era para otro concepto.
  - **04–10 (proyecto "10 por carpeta") — RESUELTOS por el usuario (4 jul 2026). Sesión de mucha densidad conceptual y varias preguntas de mecanismo excelentes.**
    - **07 (quitar null/undefined de unión y lista):** `?.`/`??` en Bloque A + predicado de tipo en lista. Drill 3 `sinNulos` costó 4 pasadas y fue refuerzo PERFECTO del slip `map` vs `filter`: (1) `map(?? "")` (confundió transformar con quitar → `["a","","b"]`); (2) copió del drill 5 `map(?? "").filter(!== "")` (verde pero arrastraba bug: borra `""` legítimos); (3) añadió el predicado `(x): x is string` CORRECTO pero dejó el `map` delante neutralizando el filter (map mata el null antes → filter no encuentra nada); (4) borró el map → `xs.filter((x): x is string => x !== null)` limpio. El predicado (lo nuevo/difícil) lo escribió bien SOLO en el paso 3; lo que fallaba al final era el resto mecánico, y lo cerró leyendo la traza. Ver [[feedback_slip_map_noop_y_tipo_retorno]].
    - **08 (type guards propios `x is Tipo`) — EL MÁS DURO.** Porteros con nombre (`esString`/`esNumero`) pasados a `.filter` (entregar ≠ ejecutar). **Capstone `contarTipos` (reduce con acumulador objeto) destapó 3 capas:** (a) `strings++` sobre variable inexistente → debía ser `acum.strings++` (contador DENTRO de la alcancía); (b) faltaba el valor inicial del reduce (lección de 03-arrays: sin inicial toma el 1er elemento y revienta); (c) **filo real del lenguaje: `reduce` sobre `unknown[]` NO infiere el tipo del acumulador**, lo deja en `unknown` → cascada `TS18046`/`TS2698` en los spreads. Se arregla anotando el parámetro `acum: {strings:number; numeros:number}` (sin `as`, que está prohibido). **NOTA DE INTEGRIDAD:** el coach diagnosticó mal la causa primero (dijo que era el `return acum` faltante) y lo corrigió tras reproducir en aislado. También se corrigió el comando de typecheck: es **`tsc -b --noEmit`** (build mode con referencias), NO `tsc --noEmit` pelado (que da 0 errores SIEMPRE y no chequea de verdad). **Reapareció y se vivió el "verde ≠ tipos" en estado puro:** el test pasó con datos amables (`[1,"a",2,"b","c"]`, todos string o number) mientras el typecheck estaba rojo.
    - **09 (narrowing con `in`) — FLUIDO.** `'lado' in f ? ...` para distinguir formas sin tag. Único tropiezo: drill 1 escribió `lado in f` sin comillas (variable inexistente en vez del nombre-propiedad como string). Tras eso, 2/3/4 SOLO y rápidos (el `in` ya automático en 4 formas). Capstone `areaTotal` REUSÓ `area` con `.map(area).reduce((a,b)=>a+b,0)` (DRY) a la primera.
    - **10 (CAPSTONE de la carpeta — valores de formulario) — CIERRA LA CARPETA.** Teje 04–09. Resolvió con `switch (typeof v)` (elección propia, más legible que el ternario). **Esquivó la trampa del `0`** en `esVacio` (comparaciones explícitas `v === null || v === ""`, nada de `!v`). **Pregunta de mecanismo EXCELENTE:** "si en el switch no se especifica el number, ¿por qué da false?" → se desmontó ROUTING (a qué rama) vs CÁLCULO (qué devuelve la rama): un number cae en `default` porque no matchea `case 'string'`, y ahí `v === null` da false; el `default` atrapa DOS tipos (number Y null) y el `v === null` los separa dentro. **Aprendió TS moderno real (no estaba en el guion):** sus `filter((v) => v !== null)` y `filter((v) => typeof v === 'number')` SIN predicado explícito compilan limpio porque **TS 6.0.3 tiene inferred type predicates (desde 5.5)** — TS deduce solo que la flecha es un type guard. El "OJO" del enunciado del 07 ("TS no lo conecta solo") quedó desactualizado para esta versión. Capstone `resumen`: primer intento contó mal los "válidos" (`typeof v !== 'number' && v !== null` tiraba los números, que SÍ son válidos → 2 en vez de 3); lo arregló a `v !== null`.
  - **BLOQUE G (APROBADO 7/7, 14 jun 2026):** escalera AÑADIDA a petición suya ("mi mente aún no entiende los diferentes trabajos de `??` y `?.`") — el problema raíz era que en E/F SIEMPRE los usó pegados en una línea, nunca por separado. G los DIVORCIA: G·1 (G1–G3, **solo `??`**, sin `?.`: respaldo puro — G2 trampa del `0`, G3 que `??` caza `undefined` igual que `null`), G·2 (G4–G5, **solo `?.` SIN `??`**, retorno `string | undefined` a propósito para que VEA salir el `undefined` crudo; test con `.toBeUndefined()`), G·3 (G6–G7, los GEMELOS de G4/G5 + `??` al final = "el relevo": `?.` produce el undefined, `??` lo recoge → retorno vuelve a `string` a secas). Resolvió los 7 SOLO. Hitos: (a) en G1 cazó por su cuenta el matiz de que el respaldo es indistinguible de un dato real idéntico (`saludoG("invitado")` vs `saludoG(null)` → misma salida) → se conectó con elegir respaldos que un dato real nunca sería (`-1` para stock). (b) Aplicó la regla F5 "`?.` solo donde la izquierda puede ser null" leyendo el TIPO (puso `?.` tras `u`/`p`/`envio` y NO tras `nombre`/`ciudad` porque la estructura los garantiza). (c) Vocabulario corregido REINCIDENTE: "se imprime/muestra" por "se DEVUELVE" (return ≠ console.log) — vigilar, lleva 3+ correcciones entre sesiones. Corregido también "el `?`" → "`?.`" (con punto; el `?` solo es propiedad opcional o ternario).
- `06-generics-basicos/` — **CARPETA COMPLETA (10/10 archivos, 84/84 tests + typecheck limpio, 12 jul 2026).** 01 y 02 APROBADOS (02 COMPLETO, 36/36 drills, jun 2026). 03–06 APROBADOS (jul 2026). **07 y 08 CERRADOS el 12 jul 2026; 09 y 10 ya estaban resueltos** (el usuario no era consciente de haber cerrado la carpeta).
  - **08 (opcionales y respaldos `T | undefined`) — COMPLETO (5/5 + typecheck limpio, 12 jul 2026).** `oPorDefecto`/`primeroODef`/`mapearDef`/`noNulos`/`primerValido`. **La lección de la sesión fue "test VERDE ≠ código correcto", vivida en carne propia:** el drill 3 `mapearDef` pasaba sus 2 tests con la guardia `x ? fn(x) : def`, pero esa condición pregunta por VERDAD (truthy), no por EXISTENCIA → `mapearDef(0, n => n*2, -1)` devolvía `-1` en vez de `0` (el test solo probaba `5` y `undefined`). Lo cerró con `x !== undefined` tras dársele la escalera rankeada (`!== undefined` / `!= null` / guardia invertida). **Analogía que funcionó: el portero que en vez de mirar si traes ENTRADA mira si le CAES BIEN — el `0` y el `""` traen entrada.** Drills 4 y 5 los resolvió mejor que el coach: (a) en `noNulos` escribió `filter(x => x !== null)` SIN predicado explícito y compiló — **el coach había dado por buena la regla vieja ("filter no estrecha"), desactualizada: TS 5.5+ tiene inferred type predicates** (se verificó que la inferencia SÍ se rompe con `(x): boolean` y con `filter(Boolean)`); (b) en `primerValido` eligió `find(...) ?? def` en vez de componer `noNulos`+`primeroODef` como se le había sugerido — **mejor solución** (corta al primer no-nulo, sin array intermedio). **Tres preguntas de MECANISMO excelentes, todas sobre el mismo hueco conceptual (entregar una función ≠ ejecutarla):** (1) "¿por qué `undefined * undefined` daría -1?" → `fn` NUNCA se ejecutó, el ternario solo evalúa UNA rama; el `-1` es `def` devuelto entero, no calculado (si se ejecutara daría `NaN`). (2) "¿por eso el compilador dice possibly undefined?" → se corrigió el modelo: **el compilador NO ejecuta el código, lee el TIPO**; "possibly" = "tu firma ADMITE undefined", no "vale undefined" (analogía: inspector que lee los PLANOS, no visita la obra); y la guardia no cambia ningún valor, cambia **lo que TS SABE en cada rama** (narrowing). (3) "¿por qué VSCode marca roja la segunda `n` en `mapearDef(undefined, (n) => n * 2, -1)`?" → **inferencia genérica sin fuente**: el único sitio de donde TS puede sacar `T` es `x`, y le pasó `undefined` → `T = undefined` → `n` es `undefined` → `TS18048`. Por eso el TEST escribe `mapearDef<number, number>(...)` con argumentos de tipo explícitos: no era capricho. Analogía: pedir traducir "de X a español" y entregar una HOJA EN BLANCO. Ver [[project_ts_mindset_shift]], [[feedback_animo_evidencia_progreso]].
  - **07 (`plegar` — reduce genérico) — COMPLETO (jul 2026), con escalera R0 de refuerzo autorada.** El drill 1 apilaba TRES cosas nuevas (dos comodines `<T,U>` + parámetro que es una FUNCIÓN + `reduce`), así que se montó un BLOQUE R0 que las aísla en tres sub-bloques: **G** (`<T>` como caja etiquetada: `identidad`/`envolver`/`par`), **F** (el callback como parámetro: `aplicar`/`aplicarDosVeces`/`mapear`), **R** (reduce: `sumar`/`multiplicar` con su neutro/`todosPositivos` donde el acumulador es de OTRO tipo que los elementos) y el pago `plegarBis`. Drills 2–5 (`total`/`contarPor`/`algunoCumple`/`resumenNumerico`) resueltos. Nota menor sin corregir (es suya): en `contarPor` usa `(acumulador[clave(v)] || 0) + 1` — aquí no muerde (el contador nunca vale 0 en el acumulador) pero el operador correcto por INTENCIÓN es `?? 0` (existencia, no verdad); mismo patrón que le falló en el 08.
  - **06 (Set y duplicados `Set<T>`) — APROBADO (5/5 + typecheck limpio, 5 jul 2026). Resuelto SOLO entre sesiones.** `unicos`/`incluye`/`sinElemento`/`agregarUnico`/`combinarUnicos` (capstone `[...new Set([...a,...b])]`). **CRITERIO PROPIO en drill 1:** el archivo enseña `[...new Set(xs)]` pero resolvió `unicos` con `xs.filter((x,i) => xs.indexOf(x) === i)` — válido e igual de correcto; se le señaló el matiz O(n²) vs O(n) del Set (irrelevante en listas cortas) sin marcarlo como error. Drill 4 `agregarUnico` con guard `includes(x) ? xs : [...xs, x]` (devuelve misma ref si ya está; no muta → cumple inmutable; se le apuntó que en React a veces se prefiere ref nueva siempre). Ver [[feedback_animo_evidencia_progreso]].
  - **05 (constraints `<T extends ...>`) — APROBADO (5/5 + typecheck limpio, 5 jul 2026).** Reencuentro con `extends` (no concepto nuevo: ya lo trabajó en exercise-02 y en los `Record<Clave,number>` de 07-utility). `masLargo` (`extends {length:number}`), `idDe`/`idsDe`/`porId` (`extends {id:number}`, con `find`/`map`), y capstone `maxPor` (reduce campeón GENÉRICO, `T` pelado + criterio por callback `valor(x)`). **`maxPor` costó 4 pasadas pero por DOS bugs que cazó/arregló él, NO por el patrón campeón (que salió entero a la 1ª: reduce<T|undefined> + inicial undefined + portero + comparación):** (1) **SHADOWING** — nombró el elemento del reduce `valor`, igual que la función criterio → el nombre interno tapó la función (TS6133 'valor' never read + TS2349 not callable + TS2304 'x'); lo desenredó renombrando a `dato`/luego `(m, x)`. (2) **POLARIDAD DEL PORTERO** — tras arreglar nombres cambió el correcto `acum === undefined ||` por `acum &&` (nunca sembraba el 1er campeón → devolvía undefined siempre); se trazó tabla turno a turno y lo invirtió. Curiosidad didáctica: su 1ª versión YA tenía el portero bueno y la 2ª los nombres buenos → el cierre fue JUNTAR dos piezas que tuvo correctas en momentos distintos. **Reincidió el slip de NO GUARDAR (Ctrl+S): un "revisa" sobre archivo idéntico.** El techo histórico (reduce campeón de 07-utility) quedó demostrado superado: lo montó de cero, con constraints, sin plantilla. Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_animo_evidencia_progreso]], [[project_ts_mindset_shift]].
  - **03 (utilidades de array genéricas `<T>`, `T[]`, `T | undefined`) — APROBADO (5/5, jul 2026).** `primero`/`ultimo` (`xs[0]` / `xs[len-1]` con `noUncheckedIndexedAccess` → `T | undefined`), `envolver` (`[x]`), `repetir` (`Array(n).fill(x)`), `tomar` (`slice(0,n)`). Resuelto entero y limpio.
  - **04 (genéricos que envuelven callbacks `<T>`, `<T, U>`) — APROBADO (5/5 + typecheck limpio, 5 jul 2026). CIERRA el bloque callbacks-genéricos.** `mapear` (`<T,U>`, U lo decide el callback), `filtrar`, `encontrar` (`find` → `T | undefined`), `contarSi` (`filter().length`), y capstone `mapearYfiltrar`. **HITO anti-slip: el capstone es el 6º gemelo del patrón map+filter y lo escribió de UNA pasada sin ninguno de los dos resbalones históricos** (`.map(x=>x)` no-op + tipo de retorno viejo) — en 01-tipos-basicos 08/09 caían incluso pre-avisados; aquí el músculo se sostiene solo. Detalle: escribe los callbacks con envoltorio `(x)=>fn(x)` en vez de point-free `.map(fn)`; se le señaló como matiz de estilo (ambas correctas), no lo forcé. Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_animo_evidencia_progreso]].
  - 01 (antes 11) — genéricos básicos. 7 drills en escalera (A=identidad / B=`T` en arrays / C=varias etiquetas `<A,B>` / D=`<T,U>` + callbacks). Cubre `<T>` como parámetro inferido, `T[]` y `T | undefined`, mezclar genérico con tipo fijo (`repetir(valor: T, n: number)`), y que en `<T, U>` el tipo de salida `U` lo decide lo que retorna el callback. Se explicó a fondo la ambigüedad de `undefined` en el borde de un array (vacío vs elemento undefined vs hueco/sparse) y `Array.from`. 7/7 tests.
  - 02 (antes 12) — constraints (`extends`) + literales + `keyof` + `T[K]`. Ejercicio grande con drills internos numerados 1→36 (sin letras), por bloques: A/B/refuerzo `extends` (1–13), keyof en escalera (14–21), `keyof` con un solo genérico (BLOQUE E, 22–26), y refuerzo dúo `<T,K>`+`T[K]`+pluck (BLOQUE F, 27–36).
    - **REINICIADO (jun 2026) a "versión nombres descriptivos".** El usuario tenía resueltos 1–30 con la convención `T`/`K`, pero se atascó leyendo la sintaxis ("siento que leo chino", "los tipos vacíos T y K"). A petición suya, se reescribió `exercise-02.ts` DESDE 0 (mismos 36 drills, mismos nombres de función → tests intactos) cambiando los genéricos a **nombres descriptivos** (`Objeto`, `Llave`, `Item`) en explicaciones y starters, con una NOTA arriba aclarando que la convención profesional es `T`/`K` y hay que aprender a LEER ambas. Starters "flojos" otra vez (sin portero / retorno `unknown` / clave `string`) para resolver todos de nuevo. Decisión del usuario: "Reemplazar exercise-02" + "Vacíos para resolver" (aceptó perder las soluciones previas).
    - **Lo que destrabó la lectura** (registrar para FASE 2 React+TS): (a) un genérico es un HUECO que se RELLENA al LLAMAR (T = la forma del objeto que pasas, K = el nombre exacto de la llave); (b) analogía del VESTUARIO — objeto = casilleros; la LLAVE es la ETIQUETA (nombre), el VALOR es lo guardado dentro; `keyof Objeto` = lista de etiquetas, `Objeto[Llave]` = tipo de lo guardado; (c) `keyof T` NO es `string`, es un MENÚ cerrado de literales ("patata" se rechaza) — conecta con drills 14–15; (d) puedes renombrar los genéricos como quieras (no son palabra reservada). Cuesta especialmente: distinguir LLAVE (nombre) vs VALOR (contenido).
    - **Estado tras el reinicio: drills 1–13 APROBADOS (bloque `extends` completo, jun 2026), 14–36 PENDIENTES.** El usuario resolvió 5–13 SOLO entre sesiones, incluidos los dos con truco (7 `areaRect` portero con DOS campos, 8 `presentar` portero con MÉTODO `{ saludar(): string }`), y reutilizó bien el alias `Identificable` en 3 funciones. Dos correcciones menores en la revisión: un typo (`18Va`) y un comentario que decía `false` donde la llamada devuelve `true` (`tieneContenido("Hola buenas tardes")`) — al preguntarle, razonó correcto ("length es 18 y 18 > 0") y lo corrigió él, añadiendo además el caso de contraste `tieneContenido([]) → false`. **Drills 14–36 APROBADOS — BLOQUE F CERRADO (jun 2026), exercise-02 COMPLETO.** Hitos del cierre 28–36: (a) 28 `igualA` (`Objeto[Llave]` en PARÁMETRO): primer intento confundió el tipo del ARGUMENTO (`"treinta"` = string) con el tipo del PARÁMETRO (`valor: number`), y mezcló rechazo de tipos con "devolver false" → se separaron las DOS CAPAS (rechazo en compilación vs comparación en runtime: `25` compila y da false; `"treinta"` ni corre); en el 2º intento aplicó la escalera de sustitución perfecto. (b) 29: la palabra **CONTRATO** hizo clic (la firma define cantidad+tipos; las llamadas se adaptan, no al revés — propuso añadir `c[clave]` para encajar una llamada rota de 4 argumentos y se le corrigió la dirección). La bonus (¿`Llave` se gana su sueldo?) la esquivó ~7 turnos y dijo "no entiendo" → se destrabó con las firmas del 24 vs 29 lado a lado + traza de hover (¿cambia algún tipo al cambiar la llave?); respondió bien "b, sobra porque el retorno siempre es boolean", y la inversa también (28 sin `Llave` → `valor: unknown` = el starter flojo). (c) 30–34: los 5 porteros a la primera (gesto automatizado). PATRÓN a vigilar: cuando el 👉 dice "portero + RETORNO" entrega solo el portero (pasó en 30/33/34 y de nuevo en 35) — darle el check mental "① puerta ② salida". En 34 reincidió en escribir el RESULTADO a mano (`string[]`, mismo error que 18–19) + arrastró un `| undefined` de contrabando del 33; lo corrigió leyendo el error TS2322 (que nombra el tipo correcto en su 1ª línea). Preguntó cómo dedupe el Set → analogía ÁLBUM DE LÁMINAS (lámina repetida no tiene segundo casillero) + 3 pasos map→Set→spread; cerró bien. (d) 35 `dosValores`: la TUPLA costó 3 intentos (unión `A | B[]` → `Objeto[Llave1, Llave2]` → coma faltante) → se enseñó la SIMETRÍA valor↔tipo (`["Nico", 23]` ↔ `[string, number]`) + tabla de los 3 corchetes (`X[]` array / `[X,Y]` tupla / dueño de cada par); pregunta de control bien: con UN hueco compartido TS infiere la UNIÓN y las dos posiciones pierden precisión. (e) 36 capstone `buscarPor`: firma de 3 piezas A LA PRIMERA. Su ejemplo `buscarPor({}, ...)` decía "undefined" pero en realidad NO COMPILA (las dos capas otra vez, espejo del error del 21) — lo corrigió él con un caso runtime real (`[{id:3}], "id", 2` → undefined). Pregunta de control bien: `.find` devuelve el OBJETO COMPLETO (vs `valorDe` que da el contenido del casillero) → por eso `Objeto | undefined`. Nota didáctica del 22: su primer intento trajo el DÚO completo (`<Objeto, Llave extends keyof Objeto>`) — compila, pero es un genérico que "no gana su sueldo" (nadie usa lo que `Llave` captura; se conectó con el criterio D3 del parcial). Se le dio la REGLA DE DECISIÓN del bloque: ¿el retorno depende de la llave? → dúo + `Objeto[Llave]`; ¿retorno concreto (boolean/string/number)? → un solo genérico + `clave: keyof Objeto`. Corrigió a la forma ligera bien. Hitos del cierre del bloque E (24–27, jun 2026): (a) 24 `sonIguales` lo resolvió SOLO entre sesiones aplicando la regla de decisión sin recordatorio, y probó con llaves number Y string. (b) 25–26: firmas bien, pero su modelo verbal de `filter` necesitó TERCERA corrección de LLAVE vs VALOR (insistía en "¿la clave está dentro del objeto?") — lo destrabó el argumento "si fuera existencia de la llave, los dos objetos la tienen → retornaría siempre arr.length, pero retorna 1" + traza peldaño a peldaño de `obj[clave]` (la etiqueta se USA para sacar el valor; `Boolean` evalúa su veracidad). Cerró con frase correcta propia: "saca false porque el VALOR de ok es false". Matiz enseñado: cuenta truthy, no solo `true` literal. (c) La pregunta de control (¿por qué E no necesita `Llave`?) dijo "no sé" DOS veces → se enseñó con escalera concreta (mismas 3 llamadas contra `mostrarValor` vs `valorDe`: ¿cambia el TIPO de salida al cambiar la llave?) + **analogía GUARDARROPA vs FOTOCOPIADORA** (guardarropa = te devuelven LO QUE dejaste → el ticket `Llave` debe recordar el casillero → dúo; fotocopiadora = salga lo que salga es papel/string → salida fija → sin `Llave`). Respondió bien: "fotocopiadora, siempre retorna number aunque cambie la llave". REGISTRAR: la analogía guardarropa/fotocopiadora funcionó — reusarla en bloque F y FASE 2. (d) 27 `valorDe`: el dúo completo a la primera. Además dijo que el 21 fue "el techo" de sintaxis y pidió expandir con más ejercicios tipo 21 → se le mostró que el bloque F (27–36) ES esa expansión; si tras terminar F sigue floja la sintaxis, montarle un bloque G con más plucks. En el 21 la firma salió bien a la primera, pero su llamada de ejemplo pasó UN objeto suelto donde iba `Objeto[]` (TS2353 "'id' does not exist in type 'unknown[]'") — se conectó con la mochila/argumentos y con CÓMO LEER el error ("si TS menciona `X[]` donde veías un objeto, sospecha corchetes"); lo corrigió él. Hitos del tramo 14–20: (a) en 18–19 escribió el RESULTADO a mano (`string`/`boolean`) en vez del acceso indexado — se le exigió la sintaxis `Libro["titulo"]` con el argumento de mantenimiento + "en el 20 no podrás escribir el resultado porque no lo sabes"; corrigió bien. (b) En el 20 tenía la firma correcta pero NO el modelo: preguntó "¿la función retorna Objeto[Llave]?" y creía que la llamada `propiedad({...}, "name")` tenía 3 ARGUMENTOS (contaba las propiedades del objeto inline como argumentos) — se destrabó con: comas dentro de `{}` separan PROPIEDADES vs coma del paréntesis separa ARGUMENTOS (analogía mochila: 2 cosas, no 3) + reescritura `const ana = {...}; propiedad(ana, "name")`. (c) Pidió ver la versión JS → se enseñó type erasure en concreto (la firma es 80% tipos; lo que sobrevive es `function propiedad(obj, llave) { return obj[llave] }` que ya dominaba de JS). (d) En la pregunta de control dijo "el retorno podría ser un objeto" → se destrabó con la ESCALERA DE SUSTITUCIÓN (rellenar huecos = reemplazar texto: `Objeto[Llave]` → `{id:number;tipo:string;activo:boolean}["tipo"]` → drill 18 → `string`); verificó solo la segunda (`"activo"` → boolean). Patrón didáctico que le funciona 2 veces ya: sustitución mecánica peldaño a peldaño.
    - **Terreno conceptual cubierto esta sesión (jun 2026) — registrar para no repetir:** (a) VOCABULARIO afinado: lo de `<>` es un **parámetro de tipo** (paralelo a parámetro de valor `(x)`); lo que entra al llamar es el **argumento de tipo**; TS lo deduce solo = **inferencia**. (b) Es **exclusivo de TS/lenguajes tipados**: JS no tiene tipos, por eso nunca los usó; al compilar se **borran** (*type erasure*). (c) Analogía que funcionó y se CORRIGIÓ: chapa de baño (abre con cualquier cosa) = `<Item>` PELADO; la "llave con diseño" = el `extends`/constraint, NO el parámetro de tipo (él la confundía). Superpoder que la analogía no capturaba: el parámetro de tipo **recuerda qué lo abrió** (captura el tipo para reusarlo en la salida) — por eso brilla cuando el retorno depende de la entrada (`Objeto[Llave]`), y por eso en drill 3 "no ganaba su sueldo". (d) El constraint es un **contrato de doble lado**: tiene que servir al CUERPO (`> 0` pide algo numérico) Y a los CALLERS reales (el `.length` de string/array ES number) — `{length:string}` fallaría por ambos. (e) "¿Para qué sirven en la vida real?" (pregunta suya, hilo de impostor): se aterrizó con casos de SUS proyectos — ya usó genéricos sin saberlo (`useState<Producto[]>`, `useRef<HTMLInputElement>`), `getJSON<T>` (fetch tipado), `sortBy(productos, "precio")` con `keyof` (typo de columna = error en editor), `<Table items={...}>` reutilizable. (f) Frase-resumen que quedó: **genéricos = reutilización SIN perder precisión de tipo** (vs duplicar = preciso pero no reusable; vs `any` = reusable pero tiras la seguridad); y la "seguridad" es en DESARROLLO (editor/CI), no protege el producto en runtime.
  - Notas didácticas clave: tipos literales como subtipo estrecho de `string` (analogía círculos / código de vestimenta), y que el tipo de salida en map/filter lo decide el callback.
- `07-utility-types/` — **CARPETA COMPLETA (10/10 archivos, 72/72 tests, jul 2026).** (Entrada añadida el 12 jul 2026: la carpeta estaba resuelta y verde pero NO figuraba en esta progresión. Los hitos didácticos de la "maratón de utility-types" no quedaron registrados en su momento; se cita de pasada en el 08-discriminated/06 como el origen de su "martillo" del `reduce`.)
- `08-discriminated-unions/` — **CARPETA COMPLETA (10/10 archivos, 62/62 tests, jul 2026).** (Cabecera corregida el 12 jul 2026: decía "08–10 pendientes", desactualizado — el commit `abada` ya los cerró. La escalera C de refuerzo del 07, C1–C5, sigue montada y SIN RESOLVER: es material de repaso disponible, no un hueco.) 01 (antes 08) uniones discriminadas. **02 (refuerzo, jun 2026)** — discriminante-por-PROPIEDAD (mató el reflejo de `typeof figura` que falló en el parcial) + exhaustividad con `never`. 5 drills (A=narrowing por propiedad, B=patrón `never` con 3 y 4 variantes). El usuario hizo clic con el `never`: entendió que es chequeo en COMPILACIÓN (no runtime), que TS borra los tipos, y que `never` = "ya no queda ningún caso por atender". 5/5 tests.
  - **03 (máquina de estados de carga `cargando`/`exito`/`error`) — COMPLETO (5/5 + typecheck limpio, 9 jul 2026).** El patrón estrella de toda petición a API (analogía cartero: no abres la caja hasta que llega). Variantes con CAMPOS DISTINTOS (`usuario` solo en "exito", `mensaje` solo en "error"). Bloque A `estaCargando`/`nombreSiExito`/`edadOcero` (narrowing por `e.estado` antes de tocar el campo exclusivo). Bloque B `mensajeEstado` (switch de 3 casos SIN default) y capstone `resumenEstado` (switch + `default` con guardia `never`). **Contraste enseñado al cierre (buen "por qué"): el drill 4 compila sin `default` ni return final porque la unión CERRADA agota los 3 casos; el `never` del drill 5 no es obligatorio HOY sino red de seguridad para MAÑANA (si añades una 4ª variante y olvidas su `case`, el `const _exhaustivo: never = e` lo grita en compilación con TS2322).** Resuelto entero por el usuario.
  - **04 (máquina de estados `Peticion`, discriminante string `fase`) — COMPLETO (9/9 tests + typecheck limpio, jul 2026).** Unión de 4 fases `inactivo`/`cargando`/`ok`/`fallo` = "estados imposibles, imposibles" (no puedes tener `datos` y `error` a la vez). **Decisión didáctica: la fase inicial se llamó `"inactivo"` en vez de `"idle"`, con NOTA en el archivo de que en React pro (React Query, Redux Toolkit) SIEMPRE es `status: "idle" | "loading" | "success" | "error"`.** Bloque A: `puedeReintentar`, `cantidadDatos`, y `descripcion` (switch EXHAUSTIVO + guardia `const _exhaustivo: never = p` con `return _exhaustivo` en el default — se arreglaron dos slips de sintaxis del starter: `case: "idle"` con dos puntos de más, y el `never` sin cerrar). Bloque B: `desdeBanderas` (drill 4, cadena de `if`-con-`return` por PRIORIDAD: el código gana aunque haya datos/cargando) y capstone `reintentar` (una TRANSICIÓN de estado — germen del reducer del 07). **Se AUTORÓ una escalera C de refuerzo del drill 4** (C1 `primeraActiva` prioridad pura sin objetos / C2 `desdeCodigo` una señal nullable→2 variantes / C3 `desdeCargaODatos` dos señales / C4 `ganaPrimero` EL ORDEN IMPORTA, la trampa exacta `(true,500)→"fallo"`) + sus tests. Concepto clave: `if (x)` con `null` falsy / number truthy, y "el primer `return` que dispara corta los de abajo" (analogía triage).
  - **05 (discriminante BOOLEANO — el tipo `Resultado<T>`) — COMPLETO (5/5 tests + typecheck limpio, jul 2026).** El "tag" no tiene que ser un string en un campo `tipo`: `ok: true`/`ok: false` son literales válidos → `if (r.ok)` narrowea a `{ valor }` y el `else` a `{ error }` (analogía sobre del banco con sello PAGADO/DEVUELTO). Bloque A leer: `esExito` (el discriminante ES la respuesta, sin if), `valorODefecto` y `mensajeError` (ternario sobre `r.ok`). Bloque B producir: `dividir` (errores como DATO, no excepción) y capstone `mapResultado` (transforma el valor de éxito con `f`, deja el error intacto — antesala de `andThen`/`secuenciar` del 06).
  - **06 (errores como DATOS: `andThen` + `secuenciar`) — COMPLETO (8/8 tests + typecheck limpio, 9 jul 2026).** Cerrado EN SESIÓN. Bloque A `parseNumero`/`raiz` (fábricas de Resultado), B `andThen` (encadena: si ok aplica `f`, si error lo deja pasar sin llamar a `f`) y `primerError` (recorre + corta al primer `!r.ok`). **Escalera C de refuerzo del capstone (autorada): C1 `por10` acumulador puro (cesta del súper), C2 `soloPositivos` acumular+CORTAR (short-circuit con `return null`), C3 `valoresSiTodoOk` (C2 pero cortando por `!r.ok` y acumulando `r.valor`), y capstone `secuenciar` (C3 envuelto en Resultado).** **ARCO DE LA SESIÓN (registrar — es anti-impostor puro): abrió con "el C3 no lo sé resolver, no entiendo" y cerró resolviendo el capstone `secuenciar` ÉL SOLO.** El bloqueo real del C3 NO era el concepto (tenía C1 y C2 verdes) sino la HERRAMIENTA: fue al `reduce` (su martillo de la maratón de utility-types) y se estrelló → **lección grande que quedó: `reduce` acumula pero NO sabe frenar a media lista; un `return` dentro del callback solo cambia el acumulador del siguiente turno, no sale de la función. Para short-circuit hace falta `for...of`, donde `return` sí aborta todo.** C3 se resolvió como EJEMPLO GUIADO (a petición suya, "resuélvelo tú para entender"), comentado línea a línea, anclando el "aha" del narrowing: puedes escribir `r.valor` en el push SOLO porque el `if (!r.ok) return` de arriba ya descartó la rama de error → TS sabe que lo que queda es `{ ok: true; valor }`. **Buena pregunta de comprensión suya (señal de que entró):** conectó sola `if (!r.ok)` con el ejemplo `[{ok:true},{ok:false}]→null` = "aunque muchas sean true, si UNA es false se corta todo y retorna null" (regla todo-o-nada). En el capstone `secuenciar` aplicó los DOS cambios sobre C3 sin que se cayera ninguno (`return null`→`return {ok:false,error:r.error}` y `return salida`→`return {ok:true,valor:salida}`); micro-nota dada: el corte podía ser `return r` a secas (narrowing → `r` YA es el sobre rojo), ambas válidas. Ver [[feedback_aprende_con_analogias]], [[feedback_animo_evidencia_progreso]].
  - **07 (unión de acciones — el patrón `reducer`) — DRILLS 1–5 COMPLETOS (5/5 + typecheck limpio, 9 jul 2026); escalera C de refuerzo MONTADA y PENDIENTE de resolver.** Es LITERALMENTE `useReducer` de React (FASE 2, exercise 11): `Accion` = unión de eventos (`{ tipo: ... }`), `aplicar(estado, accion)` = reducer con `switch(accion.tipo)` + guardia `never`, estado nunca mutado. Analogía cajero. Drills 1–3 (`aplicar`/`etiquetaAccion`/`esDestructiva`) ya estaban. **Drill 4 `aplicarTodas` (reduce con carry, reusa `aplicar`): reincidió el slip "calculo y tiro el resultado"** — puso el `reduce` PERFECTO (callback + valor inicial `estado`, la pieza que antes olvidaba) pero devolvía `return estado` (el original), tirando el resultado del reduce (gemelo del `secuenciar` sin `return` de ayer). **Lo cazó y corrigió él solo** en una pasada (`return acciones.reduce(...)`). Capstone `aplicarConHistorial` (estado RICO: objeto `{ contador, historial }`, actualización inmutable reusando `aplicar` + `etiquetaAccion` + `[...historial, etiqueta]`): **lo escribió LIMPIO de una pasada, sin ningún slip** — el patrón `{ ...viejo, campo: nuevo }` ya es gesto. **PERO al cerrar fue SINCERO: "el test pasa pero no entiendo la lógica del capstone" (todo el bloque foggy, respondió "todo" al AskUserQuestion de dónde drillar).** Excelente actitud (verde ≠ comprensión, frenó en vez de seguir). **Respuesta del coach: se AUTORÓ un BLOQUE C de refuerzo (5 drills) que descompone `aplicarConHistorial` pieza a pieza, analogía CUENTA BANCARIA (contador=saldo, historial=extracto):** C1 `leerContador` (sacar un campo `estado.contador`), C2 `agregarEtiqueta` (`[...vieja, nueva]` sin mutar), C3 `nuevoEstado` (construir `{ contador, historial }`, params `n`/`lista` distintos de los campos para forzar el mapeo), C4 `avanzarManual` (combinar C2+C3 con valores dados = la FORMA del capstone), C5 `aplicarConHistorialBis` (capstone reconstruido, ahora calcula con `aplicar`/`etiquetaAccion`). Verificado protocolo: soluciones 10/10 verde + typecheck limpio → cuerpos vaciados → 5 rojos por diseño. **PENDIENTE: el usuario resuelve C1→C5 en orden la próxima sesión.** Ver [[feedback_drills_en_escalera]], [[feedback_aprende_con_analogias]], [[feedback_slip_map_noop_y_tipo_retorno]].

- `09-react-props/` — **✅ CARPETA COMPLETA (10/10 archivos, 171/171 tests, `tsc -b` limpio, 25 jul 2026).** 01–04 cerrados el 20-21 jul; **05–08 resueltos por el usuario entre sesiones** (llegaron en verde, sin coaching intermedio); **09 y 10 cerrados en sesión** el 24-25 jul. Primera carpeta `.tsx`. **Tesis de la carpeta: tipar props NO es nada nuevo** — un componente es una función con UN parámetro que es un objeto, así que tipar props = tipar un parámetro-objeto (reusa 04-objetos entero). Alcance decidido: props estrictas **+ los 3 huérfanos de React básico** (render condicional, listas/keys, composición) que no tienen carpeta propia (10=eventos, 11=state, …); NO se adelantan tipos de eventos del DOM (eso es del 10). Densidad: 10 drills/archivo como en FASE 1.
  - **Convención NUEVA de FASE 2 (documentar y reusar):** la "línea de trazado" ejecutable de FASE 1 **NO funciona en `.tsx`** — un `<Componente />` suelto a nivel de módulo solo construye un descriptor que se descarta, no ejecuta nada (ni TS, ni ESLint, ni los tests lo ven). Su equivalente aquí es un **ejemplo de uso comentado con `//`**. Además el andamiaje de starters usa `{}` (props e patrón vacíos) → cada archivo lleva un bloque `eslint-disable` de `no-empty-object-type`+`no-empty-pattern` que el usuario BORRA al cerrar (su warning "unused directive" es la señal de que ya no quedan `{}` sin tipar). Ver [[feedback_trace_lines_comentadas]], [[feedback_starter_cuerpo_en_blanco]].
  - **exercise-01 (props como objeto tipado) — CERRADO EN SESIÓN (20 jul 2026).** 10 drills: B0 componente=función que retorna JSX; B1 una prop (`props: { nombre: string }`); B2 desestructurar (mismo lío del `=`/`:` del 01/exercise-07 — lo resolvió A LA PRIMERA sin pista, el error de `typeof` ya no lo comete); B3 varias props + opcional `?`+`??` + unión de literales (`variante: "info"|"alerta"`, verificada con `@ts-expect-error`→TS2578); B4 capstone `ListaUsuarios` (`Usuario[]` por prop + `.map`→JSX + `key`); B5 `children: ReactNode`; B6 prop-función `onAccion: () => void` (la CAFETERA de 02-funciones/06 aguantó el salto: `onClick={onAccion}` entrega, `onClick={onAccion()}` ejecuta — verificado con espía `vi.fn()` que NO debe llamarse antes del clic); B7 capstone `Panel` (dato+contenido+función juntos). **SLIPS de la sesión (registrar, son los de siempre en piel nueva):** (a) **"segundo punto de una corrección de 2 puntos"** — 2 veces (drill 5: le dije "el problema es DÓNDE está `deshabilitado`" y cambió su VALOR con `?? ''` dejándolo en el sitio malo; drill 8: le dije "falta `className` en el div" y lo puso en el `<p>` de la línea de trazado MUERTA). Diagnóstico: lee el feedback, identifica el símbolo correcto, y lo escribe en el primer sitio plausible en vez de en el señalado. Antídoto dado: pregunta "¿esta línea la ejecuta alguien?" antes de tocar. (b) el `.map` de FASE 1 con JSX (drill 7) salió LIMPIO — el slip histórico `.map(x=>x)`+tipo-retorno NO apareció, primera vez con JSX de por medio. **Conceptos-clave que se afianzaron:** las MISMAS llaves `{}` significan 3 cosas según posición (tipo en la firma / expresión en JSX / bloque a nivel de sentencia — este último lo tocó al comentar mal la traza); `ReactNode` es un `type` (unión) que MIRÓ en `@types/react` con F12/Ctrl-clic (hábito nuevo: los tipos de React son `.d.ts` legibles, no magia) y su miembro `boolean` explica por qué `{deshabilitado}` no pintaba nada en el drill 5; `void` = "el que recibe no mira el retorno" (analogía TIRADOR DE ESPALDAS), NO "no puede devolver" (eso sería `undefined` / pistola de fogueo — verificado con `tsc`: `()=>number` encaja en `()=>void` pero no en `()=>undefined`); render condicional (cambiar QUÉ se pinta) ≠ cambiar un atributo (el botón siempre está). **Pendiente conceptual: la pregunta "¿por qué `key` no va en las props?" se le hizo 3× y la esquivó; se respondió por el coach (React la intercepta antes de construir props, canal lateral) y se convirtió en drill entrenable del exercise-04.** Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_aprende_con_analogias]], [[project_ts_mindset_shift]].
  - **exercise-02 (props opcionales + valores por defecto) — CERRADO (18/18 tests, 20 jul 2026).** B0 opcional=`T|undefined` por dentro; B1 defecto con `??` en el cuerpo; B2 defecto en la firma (`{ tamano = 'medio' }`); **B3 el CORAZÓN: `??` vs `||`** (el bug del `0`/`""` falsy-pero-válido, con `PrecioRoto`/`PrecioBien` lado a lado); B4 capstone `Tarjeta` (3 opcionales con defaults coherentes). Verificado: 18/18 con solución, 16 rojos al vaciar (2 passers de runtime que el typecheck sí caza).
  - **exercise-03 (renderizado condicional — huérfano nº1) — CERRADO (14/14 tests, 21 jul 2026).** El drill 1 se cerró en la sesión del 20 jul; los 9 restantes los resolvió el usuario por su cuenta entre sesiones (llegaron ya hechos y en verde, sin coaching intermedio — no hay narrativa de slips que registrar). Nota de estilo suya: en el capstone `Notificacion` resolvió el texto con `mensaje || "Sin novedades"` donde el enunciado pedía ternario; funciona, pero ojo al matiz `||` vs `??` que ya trabajó en el 02 (con `mensaje=""` el `||` cae al defecto y el `??` no). Corrige el error de nombrar "render condicional" a un atributo. B0 `return null`=no pintar; B1 ternario (texto y elemento entero); B2 `&&` pinta-o-nada; **B4 la TRAMPA del `&&` con números** (`{lista.length && <X/>}` pinta un `0` fantasma; conecta con `number` es ReactNode legal → ni TS ni React protestan; `CarritoRoto`/`CarritoBien`); B3 early return + estado vacío; capstone `Notificacion`. Verificado: 14/14 con solución, 12 rojos al vaciar.
  - **exercise-04 (listas y keys — huérfano nº2) — CERRADO EN SESIÓN (12/12 tests, 21 jul 2026).** B0 map de strings; B1 map de objetos key=id; **B2 por qué `key` NO va en props** (React la intercepta, canal lateral, analogía DORSAL del corredor) + id>índice; B3 lista vacía; **B4 capstone = la FAMILIA del slip histórico** (filter→map→sacar UN campo, ahora devolviendo `<li>`; `Escaparate` + `NombresEnStock` con test que caza el no-op). El usuario llegó con los drills 1–9 hechos; solo quedaba el 10.
    - **🏁 EL SLIP HISTÓRICO, MUERTO. `NombresEnStock` es el QUINTO gemelo del patrón filter→map→sacar-un-campo, y salió LIMPIO A LA PRIMERA**, sin pistas y sin las 2-3 pasadas de rigor. Comparativa del arco completo: #1 `nombresActivos` (01/05) dos capas; #2 `nombresPorRol` (01/08) tres pasadas; #3 `bienPagados` (01/09) falló incluso tras pre-aviso explícito; #4 `ofertasDe` (01/10) tres ediciones, una pieza buena por edición; **#5 aquí: cero.** Bonus: **reusó el nombre `producto` en el `filter` y en el `map` sin dudar** — la misconception del "choque por repetición de nombre" que corrigió en 01/10 (ámbitos HERMANOS, no anidados) está desmontada de verdad, no solo entendida.
    - **Duda suya que valió una mini-lección de sintaxis:** para invertir el filtro escribió `producto.!enStock`. El `.` exige un IDENTIFICADOR detrás, así que eso es error de parseo (del que tumba el archivo entero y mata el tooling, como ya vivió en 01/05 y 01/07). Va `!producto.enStock`: el `!` no forma parte del nombre de la propiedad, se aplica AL RESULTADO de la lectura (analogía: el `.` es el "de" del castellano → *"no (el enStock de producto)"*, no *"el ¡no-enStock de producto"*). Se cerró con la precedencia: `.` liga más fuerte que `!`, así que NO hacen falta paréntesis; `(!producto).enStock` sí cambiaría el significado.
    - **Apunte de CALIDAD levantado por el coach (tests verdes ≠ código limpio): drills 7 y 9 tenían el mismo reflejo — "hay dos casos → escribo dos returns" — pero con arreglos distintos.** En el 7 (`Contador`) las dos ramas del ternario producían HTML idéntico (si `length === 0`, `{items.length}` YA pinta `0`) → sobraba la condición entera. En el 9 (`Escaparate`) las ramas sí diferían, pero solo en el DATO → se decide la lista arriba y se pinta UNA vez, en vez de duplicar `<ul>`/`<li>`/`key`. Regla que quedó: **ante un ternario, mírale las dos ramas y pregunta en qué se diferencian; si es "en nada", bórralo.**
    - **⚠️ FEEDBACK DEL USUARIO — el coach se pasó de la raya.** Pidió "arréglalos tú" y en `Escaparate` le cambié, de paso, su `if` + early return por un `const` + ternario. Rechazó la edición: *"¿Por qué me cambias mi sintaxis?"*. Tenía razón: el encargo era la duplicación, no el flujo de control (y el early return es SU estilo desde el 03). Se rehízo respetando su `if` (`let visibles = productos; if (soloEnStock) visibles = productos.filter(...)`). **Regla vigente: al arreglar, se toca el defecto y nada más; los cambios de estilo se OFRECEN, no se aplican.** Ver [[feedback_no_cambiar_estilo_al_arreglar]].
  - **Escalera 05–10 — MONTADA Y VERIFICADA (22 jul 2026); RESUELTA ENTERA (25 jul 2026).** Protocolo de FASE 1 aplicado a los cuatro nuevos (07–10): solución escrita → **74/74 tests verdes + typecheck limpio** → cuerpos vaciados → **confirmado rojo (56 fallos + 116 errores de typecheck)**. Los 18 tests que siguen verdes con el starter vacío son los de tipos puros (`expect(x).toBeTruthy()` sobre `{}`), que sí caza el typecheck — el "verde ≠ tipos" de siempre.
    - **05 composición** (children vs slots nombrados; elemento `<X />` vs componente `X`) — 14 tests.
    - **06 `interface`+`extends`** en props + derivar con `Pick`/`Omit`/`Partial` (+ la trampa de `Omit` con la clave mal escrita) — 15 tests.
    - **07 props nativas del DOM**: `ComponentProps<'button'>` + rest `{...resto}` + **el orden del derrame decide quién gana** (`CajaFija`/`CajaAbierta`) + `Omit` para prohibir/estrechar props nativas — 17 tests.
    - **08 unión discriminada en props**: arranca enseñando el PROBLEMA (`BotonRoto` con opcionales, cuyo test documenta los dos agujeros: ni-una-ni-otra y las-dos-a-la-vez) → discriminante + narrowing → el operador `in` → guardia `never` → capstone `Campo` (3 formas, una con `.map`) — 19 tests.
    - **09 props-función CON argumentos**: el envoltorio `() => onSeleccionar(id)`, aislado primero SIN JSX en `hacerManejador` (fabricar ≠ ejecutar) → dentro del `.map` (cada fila recuerda su id) → callback opcional con `?.()` → **una prop-función que SÍ devuelve valor** (`formatear: (n)=>string`, contraste con `void`) — 18 tests.
    - **10 capstone árbol**: `PaginaPedidos → Panel → Contenido → TablaPedidos → FilaPedido → {EtiquetaEstado, Dinero}`. Junta las nueve herramientas; única pieza nueva, el **acceso indexado a tipos** (`Pedido['estado']`) — 20 tests.
  - **📌 Hallazgo verificado al montar el 08 (registrar, corrige una creencia común):** una unión SIN discriminante **NO impide que te manden las dos mitades a la vez**. `{ texto, segundos, onCerrar }` contra `A | B` COMPILA, porque contra una unión TS solo rechaza claves que no estén en NINGÚN miembro. Con discriminante sí se cierra: TS elige el miembro por el literal y luego revisa contra ese. Se descubrió porque un `@ts-expect-error` salió `TS2578` (no sobraba error: no había error). El test 6c quedó documentando el agujero en vez de fingir que no existe.
  - **exercise-05 a 08 — RESUELTOS por el usuario entre sesiones (22-24 jul 2026).** Llegaron ya en verde y sin narrativa de slips que registrar: 05 composición (14/14), 06 `interface`+`extends`+`Pick`/`Omit`/`Partial` (15/15), 07 `ComponentProps` + rest (17/17), 08 unión discriminada en props (19/19). Solo consta el resultado.
  - **exercise-09 (props-función CON argumentos) — CERRADO EN SESIÓN (18/18, 24 jul 2026).** Llegó con los drills 1–8 hechos; en sesión se cerraron el 9 (tipo `ListaTareasProps`) y el 10 (`ListaTareas`). **El tipo estaba en `= {}` y su test VERDE de mentira** — contra `{}` cualquier objeto encaja en runtime, y el `@ts-expect-error` que lo vigila solo lo caza el typecheck. Dos rojos en el capstone: (a) faltaba el early return del estado vacío; (b) **el botón "Borrar" se ocultaba con `onBorrar && <button>`**, cuando el enunciado pedía condicionar la LLAMADA y no la EXISTENCIA del botón → `onBorrar?.(id)`. Diagnóstico que le sirvió: la lógica no estaba mal pensada sino mal COLOCADA, y lo delataba que el test 10e (con callback) siguiera verde y solo cayera el 10d (sin callback).
  - **exercise-10 (CAPSTONE — el ÁRBOL de componentes) — CERRADO EN SESIÓN (20/20 + `tsc -b` limpio, 25 jul 2026). CIERRA LA CARPETA.** `PaginaPedidos → Panel → Contenido → TablaPedidos → FilaPedido → {EtiquetaEstado, Dinero}`, sin un `any` ni un `as`. Los datos bajan por props y los avisos suben por callbacks: `onVer` viaja PELADO cuatro niveles y vuelve como `onVer(7)` desde la fila que sabe su id. Nada se copió del dominio (`Pedido['estado']`, `Pick<Pedido,…>`, `ComponentProps<'span'>`).
    - **🔧 HALLAZGO DE TOOLING, el más importante de la sesión: `pnpm exec tsc --noEmit` NO COMPRUEBA NADA en este repo.** El `tsconfig.json` es de tipo *solution* (`"files": []` + `references`), así que **sin `-b` tsc no mira ni un archivo y sale con código 0**. El coach estuvo media sesión —y un mensaje de commit— diciendo "typecheck limpio" leyendo ese silencio. **El comando válido es el del script: `pnpm typecheck` = `tsc -b --noEmit`.** Resuelve además el misterio de la deuda técnica del 21 jul (ver sección de abajo).
    - **Drill 2 `EtiquetaEstado` — un `default` "hueco en blanco" ANULA la exhaustividad.** Resolvió primero con ternario anidado (con `: 'Entregado'` de cajón de sastre) y después con `switch`… pero `default: return <span></span>`, que es el mismo agujero con otra ropa. Verificado añadiendo una 4ª variante al dominio: **ni el `switch` sin `default` ni el `default` hueco producen error alguno**; solo la guardia `const _exhaustive: never = estado` da `TS2322` señalando la línea exacta. **Matiz NUEVO respecto a FASE 1: en un COMPONENTE la guardia no es opcional.** Allí el retorno era `string` y el hueco se notaba en el tipo; aquí un componente que se cae del `switch` devuelve `undefined`, `undefined` es un `ReactNode` legal y el tsconfig no tiene `noImplicitReturns` → silencio absoluto.
    - **Drill 3 `Dinero` — el derrame con pasajero de más.** `<span {...props}>` colaba `cantidad` al DOM como atributo. Lo arregló con `{ cantidad, ...resto }` **sosteniendo las dos piezas a la vez** (firma nueva + cuerpo ajustado a `cantidad` pelado), sin dejarse el `props.cantidad` viejo. Matiz verificado: **el spread en JSX NO comprueba claves de más** (`<C {...dato} />` con un campo extra compila), pero el atributo escrito a mano SÍ (`TS2322`) — el spread es cómodo y más permisivo.
    - **❓ SU MEJOR PREGUNTA (drill 4): "¿de qué sirve el `Pick` si en realidad trae todo? ¿no bastaría el `extends`?".** Tenía razón: `Pick<Pedido, las-4-claves>` **es** `Pedido` (verificado: asignables en ambos sentidos). Lo que compra el `Pick` no es un recorte hoy sino un **contrato congelado en lo que uso**: el día que el dominio gane un campo, `extends Pedido` obliga a TODOS los llamadores a fabricarlo (`TS2322`) y el `Pick` ni se entera. Se le dio la escalera de tres diseños (prop-objeto `pedido={p}` > `Pick` > `extends Pedido`) y se reconoció el smell: **un `Pick` que lista todas las claves parece un no-op**, y en revisión de código preguntarían lo mismo que él.
    - **⚠️ CORRECCIÓN DEL COACH (drill 8): se le dijo que desestructurar `({ estado, onVer })` rompía el narrowing. ERA FALSO.** Verificado con tres variantes: (A) sacar `estado` entero del objeto de props narrowea perfectamente — la prueba es que la guardia `never` compila; (B) lo que NO se puede es desestructurar **la unión** en sus campos (`({ fase, mensaje }: E)` → `TS2339`: sobre una unión solo existen las propiedades COMUNES), y eso es lo que avisaba el enunciado; (C) narrar por alias (`const { fase } = estado` y luego `estado.mensaje`) también compila. **El usuario leyó el aviso mejor que el coach.** Además escribió la guardia `never` sin que se la pidieran — en el drill 2 hicieron falta dos pasadas.
    - **🔁 EL PATRÓN DE LA SESIÓN — "mete la pieza nueva y deja el andamio viejo puesto": el drill 7 (`Panel`) costó TRES pasadas.** Las dos ramas del `if/else` eran idénticas salvo una línea (14 duplicadas para decidir 1). (1) Quitó el `else` → cero duplicación eliminada. (2) Borró el segundo `return` entero → **REGRESIÓN: el test 6, que estaba VERDE, se puso rojo** porque sin `acciones` el componente ya no devolvía nada… **y `tsc` no dijo ni una palabra** (la lección del drill 2 mordiéndole el mismo día). (3) Añadió el `&&` correcto pero dejó el `if (acciones)` de fuera, con la condición escrita DOS veces. Cerró a la cuarta. **La pieza nueva la escribió bien las tres veces; lo que falló fue retirar lo que sustituía.** Regla que quedó: *cuando metes la pieza nueva, la pregunta de cierre es "¿qué queda ahora de más?"*. Es hermano del slip histórico de FASE 1 (cuerpo nuevo + tipo de retorno viejo).
    - **Drill 9 `resumen` — el tipo de retorno otra vez, ahora por AUSENCIA.** Cuerpo correcto a la primera (early return + `reduce` **con valor inicial**, la pieza que antes olvidaba), pero se saltó el ⚠️ del enunciado y no anotó `: string`. Se explicó **inferir vs anotar**: sin anotación TS te informa de lo que el cuerpo produjo (espejo, siempre tiene razón); con anotación COMPRUEBA el cuerpo contra tu intención (contrato, y el error salta EN la función). Daño concreto en este archivo: `resumen` se interpola en JSX, así que si una rama pasara a devolver `number` **no se enteraría nadie** — `number` es `ReactNode` legal.
    - **Duplicación otra vez en el capstone final (drill 10):** dos `<Panel>` completos que difieren solo en el `<footer>`. Se ofreció `{estado.fase === 'listo' && <footer>…</footer>}` y **se verificó antes de proponerlo que el narrowing funciona dentro de la propia expresión `&&`**. Quedó como mejora opcional, no defecto: los tests aprueban su versión.
    - **📌 Recordatorios estilo `04-objetos` traídos a FASE 2 (petición suya).** Pidió el mismo bloque que le montó la carpeta de objetos pero con `Pick`/`Omit`. Se montó una cabecera **idéntica (verificada por hash) en los 10 archivos de la carpeta**: `Pick`/`Omit`/`Partial` + acceso indexado + `ComponentProps` y el rest, con analogía (foto de carnet: `Pick` recorta, `Omit` tapa, `Partial` no exige, el indexado saca una pieza sin el marco) y dos avisos — claves entre comillas, y **`Omit` NO protesta si escribes mal la clave** (`Omit<Usuario,'emial'>` compila y no quita nada). Ver [[feedback_type_reminder_local]], [[feedback_comentarios_didacticos]].
    - **Pendientes de trámite al cerrar: ✅ HECHOS (26 jul 2026).** Borrado el `eslint-disable` de andamiaje (`no-empty-object-type` + `no-empty-pattern`) de `exercise-09` y `exercise-10` — su warning *"unused directive"* era la señal prometida de que ya no quedaba ningún `{}` sin tipar, y al borrarlo desapareció. Borrada también la copia comentada de `Pedido` que había sobre el drill 4: el tipo real vive arriba en el bloque EL DOMINIO y a la copia no la vigila nadie (el día que el dominio cambiara, ese comentario mentiría).
  - **⚠️ Arruga de lint nueva en FASE 2 (07–10):** los drills "sin JSX" (`partirUsuario`, `describirBoton`, `etiquetaDe`, `hacerManejador`, `resumen`) disparan `react-refresh/only-export-components` — regla que exige que un `.tsx` solo exporte componentes, y que existe por el hot-reload de Vite. En un archivo de ejercicios no aplica: lleva `// eslint-disable-next-line` con el porqué escrito al lado. El resto de errores de lint en los starters (imports `ComponentProps`/`ReactNode` "sin usar", params sin usar en los cuerpos vacíos) son andamiaje: **desaparecen al resolver**, igual que en el 05.

- `10-eventos-formularios/` — **REHECHA DESDE 0 POR SEGUNDA VEZ el 8 ago 2026, a petición suya.** Segunda carpeta de FASE 2. **Cadencia: archivo a archivo** (se monta el siguiente cuando el anterior está cerrado), decisión suya sostenida en las dos reconstrucciones.

  **📚 TEMARIO PUBLICADO POR DELANTE — los 10 archivos, 1 concepto cada uno.** Se publica aquí *antes* de escribir nada, y el archivo lo repite en su `🗺️ MAPA`: es el antídoto directo contra su queja de *"estoy avanzando a ciegas"*. Un temario visible convierte cada archivo en un escalón localizable en vez de en una sorpresa.

  | # | Concepto | Al terminar sabrá | Estado |
  |---|---|---|---|
  | 01 | Entregar ≠ ejecutar (sin React, es `.ts`) | pasar una función sin llamarla | 🟢 **14/14 en test** (11 ago) — pendiente de revisar el razonamiento |
  | 02 | El evento llega solo: tipado contextual | leer `e` sin anotarlo | ✅ **CERRADO 6/6** (8 ago) |
  | 03 | Sacar el manejador del JSX y anotarlo | `MouseEvent<HTMLButtonElement>` | ✅ **CERRADO 6/6** (9 ago) |
  | 04 | Ponerle nombre al tipo | alias `type` + los de fábrica (`MouseEventHandler<T>`) | ✅ **CERRADO 12/12** (9 ago) — 6 drills + escalera T |
  | 05 | El manejador llega por props | quién lo define vs. quién lo monta | ✅ **CERRADO 12/12** (12 ago) — 6 drills + escalera P |
  | 06 | `onChange` y el texto del campo | `ChangeEvent<HTMLInputElement>`, `e.target.value` | ✅ **CERRADO 6/6** (13 ago) — 1 sola pista pedida |
  | 07 | `target` vs `currentTarget` | por qué no son lo mismo y cuándo duele | ✅ **CERRADO 6/6** (13 ago) — montado y resuelto el mismo día |
  | 08 | `onSubmit` + `preventDefault` en `<form>` | `FormEvent<HTMLFormElement>` | ✅ **CERRADO 12/12** (13 ago) — 6 drills + escalera S |
  | 09 | El manejador que traduce | evento → dato de dominio; la API no filtra el DOM | ✅ **CERRADO 6/6** (14 ago) — sin una sola pista |
  | 10 | CAPSTONE: formulario controlado | estado tipado + los 9 anteriores juntos | 📍 **montado 13 ago** (257 líneas) |

  **Dos cambios respecto al temario de la v1**, los dos por el mismo motivo (*un concepto por archivo*, que la v1 incumplía justo donde él chocó): (a) el **04 se parte en 04 + 05** — mezclaba *alias de tipo* y *manejador por props*, dos conceptos; (b) **`preventDefault` se va del 03 al 08**, que es donde de verdad se usa. Del 09 en adelante entra `useState`, formalmente de la carpeta 11: aquí se entrena el TIPO, no el hook.

  - **🔴 POR QUÉ SE REHIZO LA SEGUNDA VEZ — la v1 recortó lo que no tocaba.** Su queja: *"los enunciados de los ejercicios no los entiendo, necesito algo más académico, estoy avanzando a ciegas"*. La v1 (29 jul) arregló el problema real de entonces —un `exercise-01` de 475 líneas con 6 conceptos apilados— imponiendo un techo de 40 líneas de cabecera. Pero al recortar **se cayó la teoría, no el ruido**, y quedaron cuatro defectos concretos: (1) los enunciados describen un **defecto**, no un **objetivo** (*"El starter hace DOS cosas mal, una de cada archivo"* — para leerlo hay que saber ya la respuesta); (2) el vocabulario del enunciado es **metáfora pura** (sello, molde, ventanilla, "la caja"/"quien la abre") y el término técnico vive en 3 palabras de `🗣️ CÓMO SE LLAMA ESTO` sin volver a aparecer donde se usa; (3) **referencias cruzadas obligatorias** (*"es el `entregarPelado` del 01 otra vez"*) que obligan a sostener 4 archivos en la cabeza; (4) **faltan datos necesarios para resolver** — la propia v1 lo admitía del drill 4 del 03: *"saber que el de React hay que importarlo — el enunciado no lo dice en ninguna parte"*. **Referencias de lo que SÍ le funciona, y que fijan la v2:** `02-funciones/exercise-07.ts` (la cafetera) y `09-react-props/exercise-05.tsx`, los dos con **teoría intercalada de verdad** (sintaxis escrita + término técnico + ejemplo ejecutable) antes de pedir **construir**.

  - **📏 ESPECIFICACIÓN DE ESTILO v2 — ⛔ SUPERSEDIDA el 11 ago 2026 por [`docs/AUTORIA-DRILLS.md`](docs/AUTORIA-DRILLS.md) (v3).** Se conserva aquí como histórico: explica de dónde vienen los campos del enunciado que la v3 retira. Lo que sigue vigente de ella —cabecera de 40 líneas, bloques de teoría intercalados, un concepto por archivo, starters rotos, forma del objeto dibujada— está recogido en la v3; lo que muere son los campos del **enunciado** (`QUÉ CONSTRUIR`, `🔧` con el error literal, `📎`, `→ resultado`). Se conserva todo el "FUERA" de la v1 —cajas ASCII de dibujo, inventarios de propiedades, códigos de error en la cabecera, diagramas de más de una rama, enunciados escritos como firma de tipos, bloques de vocabulario largos— y cambia el "DENTRO":
    - **Cabecera: sigue con techo de 40 líneas.** La teoría extra NO engorda la cabecera, baja a los bloques. Orden: `📌 RECORDATORIO` (≤16 líneas, solo lo que ese archivo usa; si manipula un objeto, su FORMA dibujada) + **`🎯 AL TERMINAR SABRÁS` (NUEVO** — 2-4 viñetas comprobables, en infinitivo) + `🟢 ¿POR QUÉ ESTE ARCHIVO?` (2-4 frases, segunda persona) + **`🗺️ MAPA DEL ARCHIVO` (NUEVO** — `TEORÍA 1 → drills 1-2 · TEORÍA 2 → drills 3-4 …`) + `▸ EJERCICIO` (prohibido `any`/`as` + comando del test).
    - **Bloques de teoría INTERCALADOS: 2 o 3 por archivo, ~20-25 líneas, cada uno pegado a los drills que lo usan.** Estructura fija: `DEFINICIÓN` (una frase, en términos técnicos) · `SINTAXIS` (la forma escrita, con las piezas señaladas) · `EJEMPLO` (código mínimo ejecutable + su resultado) · `🧠 ANALOGÍA` (una, **de APOYO — ya no sustituye a la definición**) · `🗣️ LAS PIEZAS` (pieza → nombre técnico) · `⚠️ TRAMPA` (el error concreto que va a cometer, y por qué).
    - **Enunciados: orden invertido respecto a la v1.** Primero **QUÉ CONSTRUIR**, en términos técnicos y con las piezas por su nombre; después, y **anunciado con `🔧`**, qué hace mal el starter y qué error verá. Nunca al revés.
    - **Reglas duras que la v1 incumplía:** cero referencias cruzadas obligatorias (si un drill repite un patrón de otro archivo va como nota al margen, jamás como el enunciado) · **si un drill obliga a un import nuevo, el enunciado lo dice** (regla pendiente desde el 03, ahora normativa) · los códigos de error van en su drill, nunca en la cabecera · trace lines comentadas bajo cada función.
    - **Techo de archivo: sube de 160 a ~230 líneas**, que es lo que cuesta la teoría intercalada. El techo que importa no era el del archivo sino el de **densidad por concepto**, y ese se respeta mejor que nunca: 1 concepto por archivo, partido en 2-3 bloques con sus drills al lado.

  - **🧊 CONVENCIÓN CONSERVADA DE LA v1 (pedida por él el 2 ago 2026): la FORMA del objeto se dibuja en el `📌 RECORDATORIO` de cada archivo que lo manipule.** Salió de un fallo suyo en el 02: a *"¿de qué tipo es `e`?"* contestó *"string, porque el valor era `click`"* — respondió por `e.type` (el campo) creyendo responder por `e` (la caja). El material tenía la culpa: listaba propiedades sueltas sin enseñar nunca **la caja que las contiene**. Formato, ~9 líneas: `e = { … }` con una flecha `←` por campo y la primera marcando *"la caja entera es `e`"*. **Reglas para no reincidir en el inventario de 30 propiedades (que sigue PROHIBIDO):** solo los campos que ese archivo usa, valores de ejemplo reales, y un `(recortada, trae ~25 campos)` que diga la verdad. **Distinción preservada a propósito:** el dibujo enseña la **forma en runtime** (valores), NO el **nombre del tipo** — ese sale del hover, que es la pregunta de razonamiento.

  - **🎓 STARTERS ROTOS A PROPÓSITO — se mantienen, pero ANUNCIADOS (decisión suya, 8 ago 2026).** El patrón de la v1 era bueno y el compilador es el mejor profesor de la casa: el starter del drill 2 del 01 devuelve la receta donde pedían el plato (`TS2322 "Type '() => string' is not assignable to type 'string'"`) y el del 3 hace justo lo contrario. **El mensaje de TS ES la lección.** Lo que cambia en la v2 no es el starter, es **quién lo anuncia**: en la v1 el defecto iba escondido tras un `👉` que se lee como pista opcional y que además *hacía de enunciado*; en la v2 el enunciado dice primero qué construir y el `🔧 STARTER ROTO A PROPÓSITO` avisa después. Ventaja de diseño que se conserva: los starters USAN sus parámetros, así que no hay `no-unused-vars` que silenciar.

  - **⚠️ HALLAZGO DE DISEÑO QUE SE ARRASTRA A LA v2: del 03 en adelante los tests dejan de bastar.** En el 01 y el 02 los 6 starters salen rojos; a partir del 03 no puede ser, porque **un tipo mal puesto no rompe nada al ejecutar**. Solución adoptada, no ocultarlo: cada archivo afectado lleva en la cabecera qué drills salen **verdes de mentira** y cuántos errores levanta `pnpm typecheck`, con la orden de correr **los dos** comandos. **Al montar cada archivo, comprobar drill a drill que su starter tiene señal en ALGÚN sitio** — en la v1 el drill 5 del 03 salió con la solución escrita, y el 4 del 04 no tenía ni test rojo ni error de tipos (mirror de tipo de retorno: **`(e) => string` SÍ es asignable a un manejador `=> void`**; se cambió a un parámetro de más, que sí da `TS2322 "Target signature provides too few arguments"`).

  - **📖 Protocolo de verificación de cada archivo (sin cambios desde la v1, funciona):** solución completa escrita → `pnpm test:run <archivo>` **6/6 verde** + `pnpm typecheck` exit 0 + `pnpm lint` 0 → cuerpos vaciados a los starters rotos → **rojos**, con mensajes autoexplicativos → comprobar que los errores de typecheck del starter son **exactamente** los que anuncia cada `🔧`, ni uno más. ⚠️ `pnpm typecheck` es `tsc -b`; `tsc --noEmit` a secas no comprueba nada y miente con código 0 (ver [[project_05_typecheck_comando]]).

  - **exercise-01 v2 (entregar una función no es ejecutarla) — MONTADO 8 ago 2026, 6 drills, 250 líneas, starter listo, pendiente de resolver.** Sigue siendo `.ts`, sin React, a propósito: la extensión cuenta la verdad y así el archivo no necesita **ni una línea de `eslint-disable`** de andamiaje. Estructura v2: `📌 RECORDATORIO` (el gesto en dos líneas + la forma de `{ type: "click" }` dibujada, que es la caja del drill 6) · `🎯 AL TERMINAR SABRÁS` (3 viñetas) · `🗺️ MAPA` · **TEORÍA 1** la función es un VALOR (`f` vs `f()`, el tipo de cada uno) → drills 1-3 · **TEORÍA 2** el CALLBACK: quién llama y quién pone el argumento, encajar pelado vs. envolver → drills 4-5 · **TEORÍA 3** cuando lo que llega es un OBJETO → drill 6, que cierra con un `🔭 LO QUE VIENE` apuntando al 02. Los seis drills de la v1 se conservan (la escalera era buena); lo que cambia es el enunciado y el reparto de los starters rotos.
    - **✅ Protocolo verificado (8 ago 2026), con los números exactos.** Solución escrita → `pnpm test:run` **6/6 verde** + `pnpm typecheck` **exit 0** + `pnpm lint` **0** → cuerpos rotos a los starters → **6/6 rojos** con mensajes autoexplicativos (`expected "vi.fn()" to not be called at all, but actually been called 1 times` · `expected [Function] to be 'café'` · `TypeError: fn is not a function` · `expected "vi.fn()" to be called with arguments: [ 5 ]`), **7 errores de typecheck** y **lint sigue en 0 sin ningún `eslint-disable`**.
    - **Los 6 starters rotos, cada uno con su señal** (todos rojos por test **y** por tipos, que en este archivo aún se puede): 1 `[receta()]` guarda el retorno → `TS2322 string` no es `() => string` · 2 `return receta` devuelve la función donde piden el retorno → `TS2322` · 3 `return receta()` **el espejo exacto del 2**, con los dos lados cambiados · 4 `llamaConTexto(avisar())` → **el único con DOS errores en la misma línea** (`TS2554 Expected 1 arguments, but got 0` + `TS2345 'void'` donde se pedía la función), y es literalmente el `onClick={avisar()}` del 02 · 5 `llamaConTexto(avisarLargo)` pelada sin encajar → `TS2345` con el subrayado que importa, `Types of parameters 'n' and 't' are incompatible` · 6 `avisar(suceso)` **la caja entera donde piden el campo** → `TS2345 '{ type: string; }'` no es `string`, que es **su confusión objeto-vs-propiedad puesta a propósito en el último drill**.
    - **✅ CERRADO 6/6 el mismo día que se montó (8 ago 2026), typecheck 0, lint 0, sin una sola pista pedida.** Resolvió los 6 de corrido. **El formato v2 se validó sobre la marcha por la vía que importaba: el archivo creció 35 líneas durante la sesión porque él preguntó tres cosas que el material no contestaba**, y las tres eran defectos reales, no dudas suyas: (1) la `DEFINICIÓN` de orden superior decía solo *"recibe otra función"*, con lo que `entregar` —que la devuelve— no encajaba; (2) las firmas de los ayudantes no estaban al lado de los drills que las necesitan (**se dio cuenta él solo: se copió `llamaConTexto` comentada junto al drill 4** — es [[feedback_type_reminder_local]] aplicado por su cuenta, y ahora las tres firmas van en su `📎` dentro del enunciado); (3) faltaba **por qué el callback tiene que ser una función y no el dato ya calculado** — el bloque `⏳` nuevo: cuando escribes `llamaConTexto(…)` el `"click"` todavía no existe, nace dentro después, así que no hay nada que calcular y lo único entregable es una instrucción con un hueco. Archivo final: **285 líneas** (el plan decía ~230; se le avisó del desvío y de que se recorta si al releerlo le pesa).
    - **➕ BLOQUE R DE REFUERZO (8 drills más, 7→14), pedido por él tras cerrar los 6.** Petición literal: *"expandir este archivo con ejercicios de `llamado((t) => llamadoDos(t.loQueSea))`"*, y **nombró él mismo sus dos techos: `void` en un proyecto real y "entender una función de arriba a abajo"**. Se comprobó qué había ya: `02-funciones/exercise-05` cubre `void` —**y su `🔧 POR DENTRO` ya trae la regla exacta de asignabilidad, en UNA línea y sin un solo drill que la practique**, por eso no cuajó— y `02-funciones/exercise-06` cubre callbacks, pero ahí **el gatillo lo aprieta él (`fn(x)`) o el callback transforma-y-devuelve (`.map`)**. La forma que pedía —el envoltorio que **enruta una pieza hacia otra función**— no está en ninguna carpeta. **Los dos techos son el mismo concepto:** `void` es lo que permite que el envoltorio trague cualquier retorno, y por eso el compilador no avisa cuando te equivocas dentro. Por eso el refuerzo va en el 01 y no en archivo aparte (ver [[feedback_drills_en_escalera]]).
      - **Escalera del bloque R:** 7 transformar (`.toUpperCase()`) · 8 sacar campo de un objeto · 9 **el mismo objeto, otra pieza — la firma de destino decide cuál** · 10 campo anidado (dos puntos; el drill 6 un nivel más abajo) · 11 combinar dos campos · 12 usar los dos argumentos que pasa el llamador · 13 **declarar MENOS parámetros de los que te pasan es legal** · 14 **`void` acepta cualquier retorno y por eso no te protege**. Añade `type Usuario` y dos ayudantes: `llamaConUsuario` y `llamaConDosDatos`.
      - **Novedad de diseño: `▸ TEORÍA R` enseña el PROCEDIMIENTO de leer una firma en 4 pasos**, con la regla que responde a su techo — *cuando un parámetro es una función, no sigas leyendo en horizontal: baja un nivel y vuelve a empezar. Una firma no es una línea, son capas.*
      - **⚠️ Y aquí el typecheck deja de bastar por primera vez en el archivo:** de los 8 starters nuevos solo 3 dan error de tipos (8, 9, 10); los otros 5 fallan por LÓGICA y los caza solo el test. Va avisado en la cabecera, y es a propósito porque es el tema del drill 14.
      - **🔁 El paso 4 del protocolo volvió a cazar mentiras, y esta vez tres.** Los starters de los drills 12, 13 y 14 dejaban parámetros sin usar → `TS6133` + 2 errores de `lint` de ruido, y **dos `🔧` anunciaban "typecheck calla" cuando no callaba**. Se rediseñaron los tres (se intercambiaron 12 y 13 para que la escalera fuera *usar los dos → poder declarar menos*, que además es mejor orden didáctico). **Verificación de la versión resuelta hecha en un par de archivos temporales `_verify-refuerzo.*` en vez de mutando su archivo**, porque estaba editándolo en vivo: 8/8 verde, typecheck limpio, y borrados después.
      - **🗑️ SE TIRÓ `llamaConDosDatos` Y ENTRÓ `.forEach` DE VERDAD (12 y 13), y el detonante fue él enfadándose.** Dijo *"función culia, puro relleno"* al llegar al 13 — **y tenía media razón: el ayudante era un juguete inventado, y cuando el que llama es de mentira el drill parece de mentira.** El concepto NO era relleno (es literalmente `.map(parseInt)`), pero el envase sí. Cambio: `avisarRepetido`/`avisarSoloElTexto` → **`listarConPosicion`/`avisarCadaColor` sobre `COLORES.forEach`**, que pasa `(valor, índice, arrayCompleto)`. Ahora el 12 usa dos de los tres (y el starter falla por el off-by-one real: `.forEach` cuenta desde 0, la posición que lee una persona empieza en 1) y el 13 declara **uno solo**, con un `💡` que conecta explícito: *esto es lo que arregla tu bug de julio*. **Regla que deja el episodio: si un drill necesita un "llamador", usar uno REAL del lenguaje antes que inventarse un ayudante.** Verificado igual que antes, en temporales: 12 y 13 resueltos 2/2 verde y tipando limpio.
      - **🔴 Su comentario de estudio en el drill 7 estaba conceptualmente mal, y era LA misconception.** Escribió: *"Primero se ejecuta llamaConTexto, que **retorna** "click", y se pasa a avisar que **retorna** "CLICK""*. Ninguna de las dos retorna: **las dos son `void`**; lo que hay son tres LLAMADAS y cero retornos. Es el *"retorna"* usado para lo que en realidad **llega**, de [[project_05_diccionario_vocabulario_ts]] — y esta vez **escrito en sus propios apuntes**, donde lo releería dentro de un mes creyéndoselo. Se le corrigió a petición suya con las tres llamadas numeradas y la frase *"aquí nadie retorna, todos llaman"*. **Conexión que se le hizo explícita: si todo "retorna", `void` no puede significar nada — o sea que su techo del `void` y su vocabulario son el mismo problema.**
      - **✅ Los `📎` de firmas están ya en LOS 14 DRILLS (pedido suyo, 8 ago).** Nacieron porque **se copió `llamaConTexto` comentada junto al drill 4**, y volvió a hacerlo dos veces más en el bloque R: tres veces el mismo gesto. **Formato: `← lo que se PIDE` / `← lo que TIENES`, las dos firmas enfrentadas.** En los drills 1-3, donde no hay ayudante externo, el `📎` enfrenta el **parámetro contra el tipo de retorno** — que es exactamente la comparación de papel-vs-plato. En los que usan `Usuario` se repite la forma del tipo entera, y en el **14 el `📎` lleva la lección dentro**: *"el parámetro casa, el retorno NO casa — y da igual, porque `void` no mira"*. **Regla nueva para los archivos 02→10: si un drill necesita comparar dos firmas, las dos van en el enunciado; nunca obligar a subir a buscarlas.**
      - **📏 El archivo queda en 444 líneas** — a 31 del `exercise-01` de 475 que provocó la primera reconstrucción. **La diferencia es real y hay que sostenerla o partir el archivo:** aquel tenía **6 conceptos apilados** y 99 líneas de referencia antes de la primera línea de código; este tiene **1 concepto**, 4 bloques de teoría intercalados y 14 drills. Aun así se le avisó del número y se le ofreció partirlo — **decisión suya pendiente**.
    - **🎓 Preguntas suyas de esta sesión, las tres para reusar.** (a) *"`entregar(() => "café")()` ¿qué nombre tiene esto?"* — **pidió la ETIQUETA, que es justo lo que se le estaba señalando que le faltaba**: llamadas encadenadas, dos operadores de llamada, y `entregar` es de orden superior por devolver función. Puente que funcionó: es la forma de `multiplicador(3)(5)` de `02-funciones/exercise-07`, que ya había escrito. (b) *"¿qué diferencia hay entre `llamaConTexto(avisar)` y `llamaConTexto((t) => avisar(t))`?"* — aquí ninguna funcional; la diferencia es **control sobre lo que llega**, y la regla no es "pelada mejor": se cerró con **su propio `["10","10","10"].map(parseInt)` → `[10, NaN, 2]`**, el caso donde pelar traiciona porque `.map` pasa tres argumentos. (c) *"¿por qué no me deja `llamaConTexto(dato.length)`?"* — **la mejor de las tres**, y es su pregunta de julio (*"¿de dónde sale ese 5?"*) por el otro lado: no es que el tipo esté mal, es que **el dato aún no ha nacido** cuando escribes esa línea.
    - **📌 Cierre de la confusión objeto-vs-propiedad, con evidencia.** En el 02 de la v1 contestó *"string, porque el valor era `click`"* al preguntarle el tipo de `e`. En el drill 6 de la v2 escribió `avisar(suceso.type)` a la primera, con el starter dándole la caja entera delante. **Mismo error, mismo sitio, resuelto.**
    - **⚠️ Los `🔧` se corrigieron contra la salida real del compilador, no al revés.** Dos no coincidían con lo que escupe `tsc`: el del drill 4 anunciaba un solo error y son dos, y el del 5 tenía los parámetros en el orden equivocado (`'t' and 'n'` cuando `tsc` dice `'n' and 't'`). **Es el paso 4 del protocolo y hay que repetirlo en los 9 archivos restantes:** si el `🔧` no cita el error literal, el archivo vuelve a mentirle.

  - **exercise-02 v2 (el evento llega solo — TIPADO CONTEXTUAL) — MONTADO 8 ago 2026, 6 drills, 223 líneas.** Primer `.tsx`. `📌 RECORDATORIO` con **los dos `e` dibujados** (el de `onClick` y el de `onKeyDown`, para que se vea que `key` solo lo trae uno). **TEORÍA 1** el tipo lo pone el HUECO —definición de tipado contextual, y el dato que quita la magia: *está declarado en `@types/react`*— → drills 1-3 · **TEORÍA 2** cada hueco trae SU evento, y `e` es un ENVOLTORIO (`e.nativeEvent`) → drills 4-6. Escalera: pelado · `e.type` · `onDoubleClick` · `onKeyDown`→`e.key` · `e.nativeEvent` (**los dos homónimos cara a cara**) · envolver para combinar props + evento. **Verificado:** resuelto 6/6 verde + typecheck 0 + lint 0 → starters 6/6 rojos con **4 errores de tipos** (los drills 3 y 6 fallan solo por lógica, y la cabecera lo dice).
    - **✅ CERRADO 6/6 el mismo día que se montó (8 ago), typecheck 0, lint 0, sin pistas hasta el drill 6.** En el 6 se atascó y la pista que lo desbloqueó fue **señalarle los paréntesis vacíos del envoltorio** (`onClick={() => …}`) y conectarlos con el drill 13 del 01 al revés: *allí aprendiste que puedes declarar menos parámetros de los que te pasan; aquí has declarado cero, así que se descarta el evento entero*. Lo resolvió nombrando el parámetro **`evento`** en vez de `e` — y eso mismo **demuestra la `⚠️ TRAMPA` del archivo: el tipo no viene del nombre, viene del sitio.**
    - **🎓 Se le contestó por fin QUIÉN tipa `e`** (pregunta abierta desde el 02 de la v1, donde dijo "no lo sé", y que se saltó dos veces más en esta sesión). **No se le dio como definición sino como sitio abrible:** ctrl+clic en `onClick` → `onClick?: MouseEventHandler<T>` en `DOMAttributes<T>`, y `type MouseEventHandler<T> = (event: MouseEvent<T>) => void`. **Regla de material que confirma: cuando la respuesta es "está declarado en algún sitio", dar el sitio, no la frase.**
    - **⚠️ AVISO DE MATERIAL PARA TODOS LOS `.tsx` DEL BLOQUE: las trace lines en `.tsx` NO son como las del `.ts`.** Descomentó tres (`<BotonAvisaTipo avisar={…} />`) esperando salida, y **no imprimen nada**: escribir la etiqueta solo fabrica un objeto que describe el elemento, el componente no se llama, y ni `lint` ni `typecheck` protestan porque no está mal escrito — simplemente no hace nada. **Es `avisar` vs `avisar()` un piso más arriba**, y esa equivalencia (`<Boton />` es la receta; renderizar es cocinar) hay que **escribirla en la cabecera de los `.tsx`**, no dejarla en el `📝` de una línea que solo dice "coméntalas".

  - **exercise-03 v2 (el manejador FUERA del hueco) — MONTADO 8 ago 2026, 6 drills, 236 líneas.** Analogía conservada: **la ventanilla**. **TEORÍA 1** fuera no hay contexto → anotas tú, **y el `import type { MouseEvent, KeyboardEvent } from 'react'` va en la sección SINTAXIS, no como nota al pie** (deuda saldada de la v1: el drill que costó cuatro pasadas por no decirlo). **TEORÍA 2** el argumento de tipo dice sobre QUÉ elemento, con la trampa del `<T = Element>` **planteada como experimento suyo, no como afirmación**. Escalera: sacar y anotar (`TS7006`) · `<a>`→`HTMLAnchorElement` · teclado (**el enunciado avisa de que exige tocar el import**) · el de fuera pide 2 cosas → envolver EN el hueco · `e.currentTarget.value` **sin argumento de tipo** (la trampa, como drill) · dos elementos con dos carteles. **Detalle real que salió montándolo:** el drill 5 se cambió de `onKeyDown` a `onKeyUp` porque **en el `keyDown` la tecla aún no ha entrado en el campo** y `currentTarget.value` va una letra por detrás — el test de la solución lo cazó. **Verificado:** resuelto 6/6 verde → starters con **7 errores de tipos y solo 2 tests rojos**; los otros 4 salen VERDES con el cartel mal puesto, avisado en cabecera con la orden de correr los dos comandos.
    - **✅ CERRADO 6/6 el mismo día que se montó (8 ago), typecheck 0, lint 0, sin pistas. Y con el episodio que justifica el archivo entero.** Al llegar al drill 6 tenía **`test: 5 passed` y `typecheck: 2 errores`** — o sea, **uno de sus cinco verdes era mentira**: el drill 5 pasaba el test con `KeyboardEvent` sin argumento de tipo. Se le mostró la discrepancia entre los dos comandos como dato, no como regaño (*"si hoy solo hubieras corrido el test, habrías dado por bueno un drill que está mal"*), y al arreglarlo **los dos comandos volvieron a señalar el mismo drill** — esa convergencia se le dio como señal de que lo anterior estaba realmente curado. **Además lo arregló POR LA CAUSA** (rellenar `<HTMLInputElement>`) y no silenciando (quitar el `.value`), que era la otra salida que también dejaba el error en cero.
    - **🎓 Tres preguntas suyas de este archivo, las tres de aplicación real y ninguna en el guion.** (a) *"`<button>` es para movimientos internos de la App y `<a>` para redirigir fuera"* → **medio correcto y el fallo importa:** el eje no es dentro/fuera sino **acción vs. navegación**; el contraejemplo lo tenía en su propio drill 2 (`<a href="/inicio">`, ruta interna) y en el `<Link>` de React Router, que renderiza un `<a>`. Se cerró con lo que se rompe al usar un botón para navegar (ctrl+clic, abrir en pestaña nueva, copiar dirección, el anuncio del lector de pantalla) y la regla *¿cambia la URL? → `<a>`*. (b) *"`onKeyUp` salta cuando el usuario sale del input"* → **eso es `onBlur`**; son las dos mitades de la MISMA tecla, y entre ellas el navegador inserta el carácter — de ahí que el valor vaya una letra por detrás en `keyDown`. (c) **La mejor:** *"para una app de traductor se usaría `onKeyDown`, para tener la respuesta lo más rápido posible"* → se le dio la respuesta larga porque es material de entrevista: con `keyDown` traduces **siempre el estado anterior**, y **te pierdes el pegado, el dictado y el autocorrector**; lo que se usa es **`onChange` + debounce**, y sin debounce aparece la **race condition** (la respuesta de "hol" pisando la de "hola"). Regla que se le dio: *el evento decide cuándo te enteras; el debounce decide cuándo actúas*.
  - **exercise-04 v2 (ponerle NOMBRE al tipo) — MONTADO 8 ago 2026, 6 drills, 255 líneas.** Analogía conservada: **el sello de goma**. **TEORÍA 1** el alias de tipo, con el hallazgo que lo hace valer la pena: **al poner el alias en el `const` vuelve a haber CONTEXTO, así que la `e` se tipa sola otra vez** — el tipado contextual del 02, pero con un contexto que escribió él. **TEORÍA 2** los alias de fábrica, con **la regla del nombre como la pieza que se lleva: `XEvent<T>` es el evento, `XEventHandler<T>` el manejador; la terminación `Handler` es toda la diferencia**, y vale para la familia entera. Escalera: tallar el alias · uno por elemento (`<a>`) · el del teclado · el de React · la regla del nombre aplicada él solo · capstone mezclando el suyo y el de React para ver que son intercambiables. **Detalle bueno que salió de la verificación: al usar alias, los mensajes de error pasan a decir `Type 'ManejadorDeClic' is not assignable to…` — o sea que ponerle nombre a un tipo también se lo pone a los errores.** Se le señala en el drill 1, y en el 2 la ironía de que el alias se *llame* `ManejadorDeEnlace` y por dentro diga botón. **El drill 5 exige añadir un import él mismo** (primera vez en el bloque), avisado en el enunciado. **Verificado:** resuelto 6/6 verde → starters con **11 errores de tipos y solo 2 tests rojos** (1, 2, 4 y 5 salen verdes).
  - **exercise-05 v2 (el manejador llega por PROPS) — MONTADO 8 ago 2026, 6 drills, 238 líneas.** Analogía: **el enchufe y el aparato** — el hijo pone la toma y no sabe qué le conectas; el padre trae el aparato. **TEORÍA 1** una prop cuyo valor es una función (y el alias del 04 es lo que se escribe en su tipo) · **TEORÍA 2** cuando el hijo tiene algo que aportar (envolver para añadir su `id`). Escalera: recibir y entregar pelada · otro elemento, otro alias · el hueco correcto · envolver para añadir lo suyo · dos manejadores por props · capstone. **Verificado:** 6/6 verde → starters con **6 errores de tipos y 5 tests rojos**; el único verde de mentira es el drill 2.
    - **🪜 PRIMER PELDAÑO DE LA ESCALERA DEL `useState`, y funciona como se diseñó.** El drill 6 trae un padre **ya escrito y marcado como intocable** (`PanelDeConteo`) que guarda un número con `useState` y le pasa al hijo una función que lo sube; él solo escribe el hijo. El test renderiza **el padre** y comprueba que tras tres clics pone "Total: 3". Así el `useState` **se ve pasar sin estudiarse**, que era exactamente lo que él pidió.
    - **🎯 El starter del drill 6 es el mejor del bloque hasta ahora:** `onClick={() => alPulsar}` — entrega la función en vez de llamarla, así que al pulsar no pasa nada. **`typecheck` se queda CALLADO**, porque el hueco es `=> void` y ahí cualquier retorno vale, incluido devolver una función. Es **el drill 14 del `exercise-01` reapareciendo dentro de un componente real**, y el enunciado lo dice: *la permisividad de `void` es la que te deja sin red*.
    - **🔁 El paso 4 volvió a cazar mentiras en los dos archivos.** En el 02: el `TS2322` real dice `'MouseEventHandler<HTMLButtonElement> | undefined'` (el `| undefined` porque `onClick` es opcional) y yo había escrito el tipo sin él. En el 03: el drill 3 da **dos** errores, no uno. **Y en los dos archivos un starter dejaba una prop sin usar** (`id`), metiendo un `TS6133` + error de lint que no pintaba nada — se arregló dándole al elemento su propio `id={id}`, que además es lo natural. **Patrón ya confirmado tres veces: cuidado con los starters que dejan props huérfanas.**

  ### Sesión del 9 ago 2026 — se cierran el 03 y el 04

  **Resultado: bloque de 26/38 tests y 14 errores de tipos → 35/44 y 6.** Lint 0 todo el rato. Los 6 errores que quedan son **todos del `exercise-05`**, que sigue intacto. Falta también el bloque R del `01` (drills 11-14).

  - **`exercise-03` — CERRADO 6/6, typecheck 0.** Solo quedaba el drill 6, y era de tecleo, no de concepto: escribió `` `Boton:${e.type}` `` con mayúscula donde el test pedía `boton:`. Los dos manejadores ya estaban bien tipados y cada uno colgado de su elemento. **Cerró el archivo entero sin una sola pista de código.** Las 6 líneas de trazado se comentaron al cerrar (queda una sin su resultado, la del `BarraFuera`, a propósito para que la rellene él).

  - **⚠️ EL TABLERO DE TESTS MINTIÓ Y YO ME LO CREÍ.** Abrí la sesión diciéndole que tenía cerrado el drill 2 del `04` porque `vitest` lo daba verde — pero el primer `pnpm typecheck` que corrí venía truncado con `tail -30` y me perdí los errores de cabecera. Con la lista completa, el `04` estaba en **1/6 real contra 4/6 aparente: tres de los cuatro verdes eran falsos**. Corregido en caliente. **Lección de método para el coach, no para él: nunca truncar la salida de `typecheck` con `tail` antes de contar; usar `grep -E "^src/.*error TS"`.**

  - **`exercise-04` — CERRADO 12/12, typecheck 0.** Los drills 2, 3 y 4 en sesión; **el 5 y el 6 los cerró él solo mientras yo explicaba teoría de más** (incluido añadir el import de `KeyboardEventHandler`, que era la primera vez del bloque que le tocaba a él). Conceptos que articuló con sus palabras, sin que se los diera: **type erasure** (*"a la hora de compilar, la etiqueta desaparece"*, que era el porqué de los verdes de mentira), la **regla de aridad** (declarar menos parámetros de los que te pasan es legal; más, no) y la **regla del nombre** (`XEvent<T>` el evento, `XEventHandler<T>` el manejador).

  - **➕ ESCALERA T (6 peldaños, `T1`–`T6`), montada en sesión dentro del propio `exercise-04`.** Detonante: dijo **"está complicado"** después de que yo le soltara la anatomía de `const manejar: MouseEventHandler<HTMLButtonElement> = (e) => avisar(e.type)` con tabla, analogía y dos variantes equivalentes de golpe. **El diagnóstico no era el tema, era mi densidad — otra vez.** La escalera aísla una sola frase: *la etiqueta del `const` es la que le dice al parámetro qué es*. **T1–T4 sin React, sin eventos y sin JSX** (`doblar`/`triplicar`/`gritar`/`repetir`: números y textos) para ver la maquinaria desnuda; **T5–T6 devuelven el evento** para comprobar que no había cambiado nada. **T2 es el contraste que hace la escalera:** mismo trabajo que T1 pero con la información en el parámetro en vez de en la etiqueta — una de las dos, nunca las dos. **T6 se sembró como verde de mentira** (`const` desnudo → `TS7006`, test verde) y es el único peldaño que solo caza `typecheck`. **Los resolvió los 6**, el T6 con pista estrecha (se le acotaron los 4 nombres del import a uno con dos preguntas, sin darle la línea).

  - **🗣️ AGUJERO DE VOCABULARIO CONFIRMADO Y TRABAJADO (era el pendiente de [[project_05_diccionario_vocabulario_ts]]).** Salió de dos comentarios que escribió él en el T4: *"El type Repetidor es una función"* y *"Repetir es una variable que llama a la Función Repetidor"*. **El código estaba perfecto; los nombres, no** — describían una máquina que no existe (un alias no se puede llamar: desaparece al compilar, cosa que él mismo había explicado media hora antes). Se le enseñó la tríada con las tres líneas al lado: `type X = …` **alias de tipo** · `const f: X = …` **constante** · `f(arg)` **llamada**, con la señal de que **una llamada lleva paréntesis con algo dentro** — que es literalmente el `exercise-01` de este bloque, entregar ≠ ejecutar, en vocabulario. **Drill de nombrar piezas con banco de palabras: acertó 4/5.** El fallo fue el par de siempre: llamó *parámetro* al `"Ana"` de `saludar("Ana")`. Regla dada, puramente de sitio: **parámetro = el hueco, en la declaración; argumento = lo que metes, en la llamada** (la casilla en blanco contra la tinta).
    - **Pregunta suya excelente, y generaliza:** *"¿una prop para un componente es un argumento?"* Respuesta con el desazucarado delante: `<Saludo nombre="Ana" edad={30} />` → `Saludo({ nombre: "Ana", edad: 30 })`. **React llama al componente con UN solo argumento, que es un objeto**; las props son **propiedades** de ese objeto y el hueco donde aterriza es el **parámetro** (por eso `({ avisar })` es un parámetro desestructurado). Cierra el trío parámetro/argumento/propiedad y enlaza con la trampa objeto-vs-propiedad (`e` vs `e.type`) que apareció **tres veces el mismo día en tres sitios distintos**.

  - **🔧 CAMBIO DE CONFIG: `eslint.config.js` gana un bloque de override para `src/exercises/**`** que apaga `react-refresh/only-export-components`. Lo pidió la escalera T (exporta funciones normales —`doblar`, `gritar`…— desde un `.tsx` que también exporta componentes), pero **el proyecto ya venía apagando esa misma regla a mano en 7 sitios** (`09-react-props/exercise-07/08/09/10` y `00-evaluacion/parcial-02/03`), con exactamente el mismo razonamiento escrito en el comentario. El override centraliza lo que ya era la práctica y **se borraron las 7 directivas, que quedaban muertas**. Distinción que se le explicó, porque roza lo que se le predica todo el rato: **silenciar un error que señala un defecto real es trampa; apagar una regla en los archivos donde su premisa no se cumple es configurar** — estos ejercicios no se montan nunca en la app, solo los importa `vitest`, así que no hay hot reload que proteger.

  - **📏 DEUDA: `exercise-04.tsx` se fue a ~380 líneas** con la escalera dentro, muy por encima del techo de ~230. Es el mismo caso que el `exercise-01` con su bloque R (492 líneas), y sigue pendiente la misma decisión: **partir en `04` + `04b`**. Anotado, no hecho.

  - **📌 PATRÓN DE LA SESIÓN, para el coach: arregla y no explica.** Cuatro drills seguidos entregó el código corregido sin contestar la pregunta conceptual; **cuando se le repetía, la contestaba bien y sola**. O sea que el concepto estaba: lo que no hace es sacarlo si no se le pide dos veces. Se le nombró una vez, con el encuadre útil (*un arreglo de una palabra se acierta por eliminación y desde fuera no se distingue de haberlo entendido; en una entrevista el que se lleva el puesto es el que dice por qué estaba mal*) y con las preguntas reformuladas en versión barata (huecos de una palabra) para que contestar saliera casi gratis. **Funcionó mejor que insistir.** Ver [[feedback_responde_porque_salta_campo]].

  ### Sesión del 11 ago 2026 — se arregla el GENERADOR, no lo generado (spec v3)

  **Queja suya, y es la tercera vez que el material se rompe por el mismo sitio:** *"los enunciados se han vuelto demasiado robóticos, técnicos y explícitos; no estoy resolviendo el problema, estoy intentando descifrar qué quiere el autor"*. Pidió explícitamente **no arreglar los ejercicios sino el sistema que los genera**.

  - **🔍 DIAGNÓSTICO — el trinquete.** Cada campo del enunciado nació como parche a un fallo real y **ninguno se retiró jamás**: `→ resultado` (de *"avanzando a ciegas"*), `QUÉ CONSTRUIR:` (de *"describe un defecto, no un objetivo"*), `🔧 STARTER ROTO` + error literal de `tsc` (de *"el defecto iba escondido tras un 👉"*), `📎` (de *"faltan datos para resolver"*), `⚠️ verde de mentira` nombrando el drill. Cinco parches razonables uno a uno = **un enunciado de 14-18 líneas con tres fuentes redundantes de la misma respuesta**.
  - **🔍 SEGUNDA CAUSA, estructural: la spec vivía dentro de este README.** 536 líneas / 221 KB de bitácora, con la spec v2 en 6 viñetas enterradas. Releerla es caro, así que el método real al montar un archivo acababa siendo **imitar el último escrito** — y el último siempre acumula más campos que el anterior. El trinquete se retroalimentaba solo.
  - **💡 Los dos spoilers que hacían casi todo el daño.** (1) El `🔧` con el error literal: el paso 4 del protocolo *obligaba* a citar la salida de `tsc`, pero ese mensaje nombra lo que tienes **y lo que se esperaba** (`Type 'ManejadorDeClic' is not assignable to type 'MouseEventHandler<HTMLAnchorElement>'`) — o sea, es la solución escrita, **y encima `pnpm typecheck` la iba a imprimir igual**. Spoiler a precio completo por cero información nueva. (2) El `📎` (`<button> → HTMLButtonElement` / `<a> → HTMLAnchorElement`) es literalmente la sustitución que pide el drill.
  - **💡 Y la causa de fondo: no había canal de pistas.** El contrato dice "pistas en 4 niveles, solo a petición", pero eso vive en el chat y **el archivo es lo único que él lee mientras resuelve**. Cada miedo del autor a que se atascara se descargaba en el único sitio disponible: el enunciado.
  - **📐 La prueba de que el formato bueno ya existía está en su propio repo.** `02-funciones/exercise-07.ts` (drills 4-8) y `09-react-props/exercise-05.tsx` —los dos que él marcó como *"esto sí me funciona"*— resuelven el enunciado en **3 líneas** (nombre · qué hace · resultado de ejemplo) y **no tienen ninguno de esos cinco campos**. El formato no había que inventarlo: se había perdido al añadir parches.
  - **📄 ENTREGA: la spec sale del README.** Se crean **[`docs/AUTORIA-DRILLS.md`](docs/AUTORIA-DRILLS.md) (v3, fuente de verdad del formato)**, **[`CLAUDE.md`](CLAUDE.md)** en la raíz (se autocarga cada sesión y apunta a la spec — es lo que rompe el ciclo de imitar el último archivo) y **[`docs/PLANTILLA-pistas.md`](docs/PLANTILLA-pistas.md)**. Este README queda **explícitamente degradado a bitácora** con un aviso en la cabecera.
  - **🧩 QUÉ CAMBIA EN EL ENUNCIADO.** Plantilla de **3-7 líneas sin etiquetas**, en prosa, con cuatro cosas en orden: **situación · tarea · resultado esperado · restricciones**. Y el **test de la frontera** como regla de gobierno: información *necesaria* (la que no puede obtener de ningún sitio: textos, props, valores arbitrarios del test, forma de una API externa, aviso de import nuevo) va al enunciado; información *reveladora* (la que puede deducir: expresión final, hueco concreto, operador, envoltura, tablas, errores de `tsc`) va a las pistas. Regla de bolsillo: **si al leerlo puedes teclear la solución sin pensar, es reveladora.**
  - **🧩 QUÉ NO CAMBIA.** Starters rotos a propósito, teoría intercalada por bloques, `📌 RECORDATORIO` con la forma del objeto dibujada, `🗺️ MAPA`, un concepto por archivo, techos de 40/230 líneas, analogías de apoyo, trace lines comentadas. **El problema estaba en el enunciado, no en la teoría** — y esa distinción es justo la que la v1 falló (recortó la teoría y dejó el ruido).
  - **🔧 El `🔧` hacía TRES trabajos y se reparten:** *"hay algo roto"* → una frase en la cabecera, una vez, para todo el archivo; *"este drill pasa el test con el fallo dentro"* → cabecera **en número, sin nombrar drills** (decisión suya: saber que no puede fiarse del verde sin que le señalen dónde); *el error literal de `tsc`* → **Pista 3**. Ganancia: ~5 líneas menos por drill y **cero información perdida, solo movida**.
  - **🪜 Canal de pistas nuevo: `exercise-NN.pistas.md`**, archivo hermano, con cada pista dentro de un `<details>` para que el preview de Markdown las muestre **plegadas** — abrirlas tiene que ser una decisión, no un accidente de scroll. Cuatro niveles con trabajos distintos: **1** conceptual (no nombra la pieza) · **2** concreta (nombra el mecanismo, sin escribirlo) · **3** el error literal del compilador · **Solución**.
  - **✅ El paso 4 del protocolo NO se elimina, se muda.** *"Cita el error literal que escupe `tsc`, ni uno más"* ahora se verifica sobre la **Pista 3**. El chequeo que impide que el material mienta sigue en pie; cambia dónde se guarda esa verdad. **Y se añade un paso 6, auditoría de spoiler:** leer cada enunciado tapando starter y test y preguntarse si basta para saber *qué* construir, y si dice algo que el compilador o el test ya dicen.
  - **📌 REGLA QUE GOBIERNA A TODAS LAS DEMÁS, para que no haya v4:** cuando un enunciado falle, **arréglalo, no le añadas un campo**. Si de verdad hace falta uno nuevo, hay que retirar otro. Los dos síntomas y su lectura: *"no sé qué quiere el autor"* → falta información necesaria; *"esto me lo estaba diciendo"* → falla la frontera.
  - **📊 Medición base antes de tocar `src/`: 44/44 tests verdes y 1 error de typecheck** (`exercise-05.tsx(225,36)`, suyo, sin cerrar). El retrofit de enunciados debe dejar ese recuento **idéntico**, y su diff no puede contener una sola línea de código.

  - **✅ RETROFIT DE LOS 5 ARCHIVOS MONTADOS — HECHO (decisión suya: los 5, no solo los pendientes).** Resultado verificado: **44/44 y 1 error de typecheck, idéntico a la base**, lint 0, y el diff de comentarios no tocó una sola línea de su código. **−182 líneas** en total: `01` 492→433 · `02` 244→204 · `03` 260→226 · `04` 380→357 · `05` 255→229. Los cinco llevan ya su `exercise-NN.pistas.md` con 4 niveles por drill. **Cero `TS####` en los enunciados** (queda 1 en todo el bloque, el `TS2315` de la `⚠️ TRAMPA` del `03`, que cumple la excepción de la §3 de la spec: el mensaje ES la lección y no es respuesta de ningún drill).
    - **La spec se corrigió a sí misma dos veces mientras se aplicaba, que es la prueba de que sirve.** (1) Se le añadió la **excepción de teoría** para los mensajes de compilador, después de ver que borrar el `TS2315` del `03` habría destripado la lección de "silenciar ≠ arreglar". (2) Al medir, el `TS2322` de la `⚠️ TRAMPA` del `01` **incumplía esa misma excepción recién escrita** —era literalmente el error del drill 2, tres líneas más abajo— y se reescribió sin el literal. La regla se aplica también a quien la escribe.
    - **🔎 Defecto de material encontrado de paso en el `02`: las seis trace lines estaban SIN comentar** mientras la cabecera del propio archivo explicaba, en ocho líneas, por qué van comentadas. El archivo se contradecía a sí mismo desde que se montó (8 ago) y estaba así en el commit. Comentadas. Es el ritual de cierre de [[feedback_trace_lines_comentadas]], que se saltó al cerrarlo.
    - **La escalera T del `04` casi no se tocó**, y eso también es dato: sus enunciados ya eran del formato bueno (nombre · qué hace · `👀` pregunta socrática · resultado de ejemplo). Solo se le quitó la etiqueta `QUÉ CONSTRUIR` y el `TS7006` del T6. **El formato v3 no es nuevo: es el que ya salía cuando el material se escribía sin miedo a que se atascara.**
    - **DEUDA que el retrofit NO salda:** `exercise-01` (433) y `exercise-04` (357) siguen por encima del techo de ~230. Recortar los enunciados no bastó — lo que pesa son los 14 drills y la escalera T, o sea el contenido. La decisión de partir en `01b`/`04b` sigue abierta.

  - **🆕 `exercise-06` (onChange y el texto del campo) — MONTADO 11 ago 2026, PRIMER ARCHIVO NATIVO v3, 220 líneas, pendiente de resolver.** `📌 RECORDATORIO` con la forma del `ChangeEvent` dibujada (`e.target.value`, dos pisos). **TEORÍA 1** el evento que trae el texto —`onChange` dispara con cada tecla, `value` es el campo entero y **siempre `string`**— → drills 1-3 · **TEORÍA 2** el campo CONTROLADO, con `useState` dado y el circuito en dos mitades → drills 4-6. Analogías: la portería (el aviso no es la carta) y la pizarra de la cocina. **Métrica v3 clavada: enunciados de 3 a 5 líneas, cero `TS####`, cero etiquetas.**
    - **🪜 Segundo peldaño del `useState` cumplido:** el `useState` viene dado y **él escribe la primera llamada a `setX`** (drill 4). Del 5 en adelante monta el circuito entero: `value` + `onChange`.
    - **🎯 EL MEJOR STARTER DEL BLOQUE HASTA AHORA, y salió por accidente al verificar.** Drill 2, `<input type="number">` con `avisar(e.target.value * 2)`: **el test PASA** porque JavaScript coacciona `"21" * 2` a `42` por su cuenta, y typecheck lo rechaza con `TS2362`. Es la demostración más limpia de todo el bloque de que un verde no es una aprobación — y con `+` en vez de `*` ese mismo apaño habría dado `"212"`. Recogido en su Pista 3.
    - **🔁 El paso 4 volvió a cazar una mentira, esta vez del recuento:** la cabecera anunciaba **1** verde de mentira y son **2** (drills 2 y 3). Corregido contra la salida real, no al revés.
    - **🔧 Y el paso 4 cazó también el patrón reincidente por CUARTA vez: starters que dejan variables huérfanas.** Los del 5 y el 6 levantaban `TS6133` (`texto` sin leer, `e` sin usar), lo que (a) señalaba con el dedo dónde estaba el fallo y (b) **desmentía la cabecera**, que promete que esos dos typecheck no los caza. Rediseñados: el 5 gana un `<p>{texto}</p>` —que además hace el fallo más didáctico, porque el estado SÍ sale en mayúsculas mientras el campo no— y el 6 pasa a `onChange={() => setNombre(nombre)}`, **sin declarar el parámetro**, apoyándose en la regla de aridad que él dedujo en el 01. Cero ruido y typecheck mudo de verdad.
    - **Señal comprobada drill a drill:** 4 errores de tipos (1, 2, 3, 4) y 4 tests rojos (1, 4, 5, 6) → **cada drill tiene señal en algún sitio, y en dos sitios distintos según el drill**. Es el archivo que mejor justifica la orden de correr los dos comandos.

    - **✅ CERRADO 6/6 el 13 ago 2026** — typecheck 0, lint 0, script de `verificar-ejercicio` sin problemas mecánicos, **con UNA sola pista pedida en todo el archivo** (nivel 1 del drill 5). **Primer archivo nativo de la v3 resuelto entero, y el formato aguantó por la vía que importa: no hubo que explicarle ni un enunciado en el chat.** Todo lo que se habló fue conceptual o de barrido, nunca *"¿qué me estás pidiendo aquí?"* — que era literalmente la queja que provocó la segunda reconstrucción de la carpeta.
      - **El recuento de la cabecera se cumplió tal cual, y él lo vivió:** 2 starters verdes con el fallo dentro (2 y 3) y 2 rojos con typecheck mudo (5 y 6). Se le entregó al cierre el mapa completo drill × comando. **Los dos comandos cazaron 4 cosas cada uno y solo coincidieron en 2.**
      - **🔴 HALLAZGO DIDÁCTICO DE LA SESIÓN — la avería por AUSENCIA descarrila, y hay que nombrarla.** En los drills 1-4 la avería era siempre *una línea mal escrita*, y él montó el reflejo de **buscar el error**. El 5 no tiene ninguna línea mala: le **falta** el `value=`. Al no encontrar nada torcido, "arregló" las dos líneas que sí funcionaban — movió el `.toUpperCase()` del `onChange` al `<p>` y dejó el hueco intacto. Test igual de rojo. **En código real la mayoría de los fallos son de esta clase**, así que el 07-10 debe repetir la distinción explícitamente: *no algo torcido, sino algo que nadie puso*.
      - **🎓 Y el descarrilamiento resultó ser el mejor material del archivo.** Su versión descartada pintaba `HOLA` en el `<p>` igual que la buena, así que la pregunta de cierre fue: *si un botón envía esto, ¿qué texto viaja en cada caso?*. La respondió sin ayuda y con las palabras exactas: *"lo que hice en el `<p>` fue solo un **maquillaje del dato para el render**, no afecta al **dato base**"*. Se le devolvió el matiz que faltaba —**transformar al pintar no es un pecado** (precios, fechas, truncados); el error es no haber DECIDIDO dónde vive la verdad—, y ese par *dato base / maquillaje al render* es vocabulario reutilizable para el 09 y el capstone.
      - **🔁 Patrón reincidente, esta vez EN ESPEJO.** El registrado era *contesta el razonamiento y se salta el campo mecánico*; aquí pasó al revés y tres veces: **entregó los seis drills correctos y esquivó tres preguntas de porqué**, siempre con el test ya en verde ("pasemos al 6"). Se sostuvo el contrato —no aprobar con el verde solo— y las contestó todas, las tres bien. **La conclusión útil no es que falle el razonamiento: es que da el archivo por terminado en cuanto la barra se pone verde.**
      - **🧹 Y el mismo sesgo en el barrido:** dejó sin arreglar la 111 y la 129 dos mensajes seguidos después de señaladas, y al arreglarlas sembró el fallo en un sitio nuevo. **Dos slips de comentario, los dos instructivos:** (a) escribió *"`e.target.value` retornará un string"* — `value` es una **propiedad**, no se llama y no retorna nada (ítem para [[project_05_diccionario_vocabulario_ts]], mismo par que *imprime/retorna*); (b) comentó una traza a nivel de módulo con `{/* … */}`, que **fuera del JSX no es un comentario sino un bloque vacío** — pasa typecheck y pasa lint (ESLint ignora los bloques con comentario dentro), así que no se queja nadie. **Es la misma lección del drill 3 en otro disfraz: código que se ejecuta sin protestar y no dice lo que crees.** Cerró el loop él solo en el drill 6, poniendo un `{/* … */}` correcto **dentro** del JSX.
      - **Corrección de vocabulario del cierre:** escribió *"convierte el input en un **componente** controlado"* → es **campo** controlado. El componente es quien controla; controlado está el `<input>`. Importa porque un mismo componente puede tener tres campos y solo uno controlado.

  - **🆕 `exercise-07` (`target` y `currentTarget`) — MONTADO 13 ago 2026, 202 líneas, pendiente de resolver.** `📌 RECORDATORIO` con el `<ul>/<li>` dibujado y las dos señas apuntando a elementos distintos. **TEORÍA 1** quién es quién y el burbujeo → drills 1-3 · **TEORÍA 2** por qué no están tipados igual —`currentTarget` es `EventTarget & T`, `target` es `EventTarget` pelado— → drills 4-6. Analogía única y continuada: la conserjería (el telefonillo del 4ºB suena abajo, y del de abajo tienes la ficha).
    - **🎯 Cierra el cabo suelto que dejó abierto el 06:** por qué allí `e.target.value` compiló seis veces. Porque `ChangeEvent` es **la excepción** — es el único tipo donde React tipa también `target` con tu elemento (los propios `@types/react` lo marcan con un `TODO: This is wrong … kept for backward compatibility until React 20`). Va en la `⚠️ TRAMPA` de la TEORÍA 2, con el aviso de que la costumbre no se trasplanta.
    - **La tesis honesta del archivo, y sale de los tipos, no de la opinión:** `currentTarget` es el que puedes LEER; a `target` solo puedes preguntarle **dónde** pasó. Leerle una propiedad exigiría estrecharlo con `instanceof`, y `as` está prohibido — así que el archivo se resuelve entero **eligiendo bien dónde vive el manejador**. De ahí el drill 3 (delegar en la `<ul>` no tiene salida tipada: hay que mover el `onClick` a cada `<li>`) y el drill 6 (`e.target === e.currentTarget`, comparar sin leer, que es el uso típico de `target` en código real).
    - **➕ Clase de avería NUEVA, sembrada a propósito tras el descarrilamiento del 06: la avería de UBICACIÓN.** El drill 3 no tiene ninguna línea mal escrita —`e.currentTarget.id` es correcto y la `<ul>` tiene `id`—; lo que está mal elegido es **el elemento que lleva el manejador**. Lleva en el enunciado el aviso explícito *"en este drill no hay ninguna línea mal escrita"*, que es la lección del 06 convertida en material.
    - **Señal comprobada drill a drill:** 4 errores de tipos (1, 2, 4, 5) y 3 tests rojos (2, 3, 6) → **cada drill tiene señal en algún sitio**. Recuento de la cabecera cuadrado contra la salida real: **3 pasan el test con el fallo dentro** (1, 4, 5) y **2 fallan con typecheck mudo** (3, 6); el 2 falla por los dos lados. Los drills 1 y 2 comparten **el mismo mensaje de `tsc`** y solo el test los distingue — recogido en su Pista 3, porque es la demostración más limpia del archivo de que los dos comandos no son redundantes.
    - **Protocolo completo:** solución escrita → 6/6 verde + typecheck 0 + lint 0 → starters rotos → señal verificada + cero `TS6133` (el starter del 6 no declara el parámetro, regla de aridad). **Auditoría de spoiler (paso 6): cazó cuatro fugas mías** en el primer borrador — el enunciado del 1 anunciaba que su test pasa (eso va en la cabecera, en número y sin nombrar drills, §4), el del 4 decía que la anotación estaba *"tan genérica"*, el del 5 decía cuál de las dos mitades fallaba y el del 6 decía que hacían falta las dos señas a la vez. Las cuatro bajaron a las pistas; los enunciados quedan en 2-4 líneas.

    - **✅ CERRADO 6/6 el 13 ago 2026, el mismo día que se montó** — typecheck 0, lint 0, **sin una sola pista pedida**. Segundo archivo nativo de la v3 y segundo que no necesita que se le explique ningún enunciado en el chat.
      - **🔴 EL HALLAZGO DE LA SESIÓN, y hay que tratarlo como misconception con nombre: CAMBIA EL MOLDE EN VEZ DE LA PIEZA.** Tres veces en dos archivos, siempre con la misma forma — cuando algo no encaja, modifica lo que *rodea* al problema en lugar del problema. (a) `06` drill 5: movió el `.toUpperCase()` al `<p>` en vez de añadir el `value=`; (b) `07` drill 3: dejó el manejador en la `<ul>` y le añadió `closest()` + un `as` para compensar; (c) `07` drill 5: cambió el hueco `onChange` → `onKeyDown` para que encajara con la anotación que tenía, en vez de arreglar la anotación. **Las tres "funcionan" de alguna manera y las tres esquivan justo lo que el drill entrenaba.** Se le enseñó la tabla de las tres juntas, que es lo que lo hizo visible. Traducción a código real que se le dio: cambiar la firma de una función ajena para que acepte lo que le estabas pasando mal.
      - **⚠️ Y un `as HTMLElement` con `closest('li')` en el drill 3, que además viola la restricción de la cabecera.** No era su estilo (punto y coma final, `closest()` no ha salido en ningún archivo del cuaderno, comentario en otro registro), así que **se le preguntó directamente si lo había escrito él**. No contestó por chat: **lo reescribió él mismo**, que es la respuesta que valía. Se le explicó por qué `as` está prohibido aquí y no es capricho: no convierte ni comprueba nada, es *"confía en mí"* — cambias un error de compilación por una explosión en producción, y este archivo va precisamente de **elegir bien para no tener que mentir**. La ruta tipada de esa misma idea es `instanceof`, y queda sembrada para más adelante.
      - **🎓 SU MEJOR APORTACIÓN DEL DÍA, y era una crítica al material:** *"este tipo de código es inmantenible; a medida que crezcan los `<li>` no se puede mantener a mano"*. **Tenía razón desde vanilla JS y estaba importando esa intuición a React.** Respuesta en tres partes: (1) en código real los `<li>` se mapean, así que el manejador se escribe UNA vez y da igual que sean 2 o 2.000; (2) con el `.map` el evento sobra —`onClick={() => avisar(t.id)}`, el dato ya lo tienes en la variable y no hace falta ir a preguntárselo al DOM, que es *dato base vs. maquillaje* otra vez—; (3) **`onClick` en el JSX no registra un listener por elemento**: React pone uno en la raíz y reparte, así que ya estás delegando lo escribas como lo escribas, y el argumento de rendimiento contra el manejador por `<li>` es de una época anterior a React. Lo que queda en pie de su crítica: si el marcado no es tuyo (HTML de terceros, contenido inyectado), delegar sí hace falta.
      - **El drill 5 le regaló un bug de los que se cuelan en producción.** Al cambiar `onChange` por `onKeyDown` el typecheck se puso a 0 y el test cazó `"he"` donde esperaba `"hey"`: **`onKeyDown` salta ANTES de que la tecla llegue al campo**, así que `value` va siempre un carácter por detrás. Es el buscador que filtra con la penúltima letra. Quedó nombrado así.
      - **El drill 6 se cerró en tres pasadas y la escalera rankeada fue lo que lo desbloqueó** (formato [[feedback_jerarquia_opciones_rankeada]]): (1º) `e.target === e.currentTarget` —la tarjeta decide por sí misma, no toca el evento, nadie más se entera—; (2º) `stopPropagation()` —válida y muy usada, pero **mata el evento para TODOS los ancestros**: el ejemplo que le hizo verlo fue el menú que se cierra al hacer click fuera y que deja de cerrarse por una línea escrita meses antes en otro componente—. Llegó solo a la 2ª; la 1ª la escribió después de que se le pidiera explícitamente, **y esa era la única pieza del archivo que faltaba: los seis drills los resolvió eligiendo UNA de las dos señas (`currentTarget` cinco veces, `target` ninguna), y el 6 existe para usarlas JUNTAS.** Argumento que lo convenció: *"si te preguntan en una entrevista para qué sirve `e.target`, tu respuesta honesta ahora mismo sería 'para nada, siempre uso el otro'"*. Dejó su `stopPropagation` comentada al lado como alternativa, con su porqué.
      - **🗣️ Pregunta del drill 4, contestada al tercer aviso y con el principio bueno detrás:** `HTMLElement` **no era mentira** —un `<button>` lo es— y aun así no valía. Contestó *"HTMLElement no tiene value, solo lo tienen los campos"*, correcto, y se le cerró con la regla general: **la anotación no describe tu botón, es el LÍMITE de lo que TypeScript te deja hacer con él**; un tipo más ancho abarca más casos y por eso te deja hacer menos. Analogía que se queda: *pedir "un vehículo" y luego querer abrir el maletero — puede venir una moto*. Regla de bolsillo: **anota lo más específico que sepas; ser más general no es ser más flexible, es renunciar a información que tenías gratis.**
      - **🧹 El barrido sigue siendo su punto flojo, y aquí costó una pasada entera:** en el drill 3 puso el manejador en cada `<li>` **sin quitar el de la `<ul>`**, así que `avisar` se llamaba dos veces por click y ganaba la última — el burbujeo mordiéndole en su propio drill. Mismo patrón que las dos líneas sin arreglar del 06.
      - **⚙️ Incidencia de herramienta:** un auto-formato del editor descolocó la sangría del bloque `TEORÍA 2` (líneas 137-164) mientras trabajaba al lado. Sin pérdida de texto; restaurado por el coach. **Es material del archivo, no suyo — se arregla sin preguntar.**

  - **🆕 `exercise-08` (`onSubmit` y `preventDefault`) y `exercise-09` (el manejador que traduce) — MONTADOS LOS DOS JUNTOS el 13 ago 2026, pendientes de resolver.** **Primera vez que se montan dos por delante en esta carpeta**, y fue un trato explícito: cerró el 07 a la primera y sin pistas, así que se le desbloqueó el ritmo. Sigue vigente el techo del contrato — dos por delante, no cuatro; pidió los cuatro que faltaban y se le dijo que no, con el argumento de que el 07 que se montó **no era el que se habría montado el día antes** (lleva dentro la avería por ausencia y su propio vocabulario de *dato base*).
    - **`08` — 223 líneas.** `📌 RECORDATORIO` con el `<form>` dibujado y `preventDefault` marcado como *función, hay que LLAMARLA*. **TEORÍA 1** el envío y el freno —el navegador recarga porque eso hacía antes de que existiera JavaScript— → drills 1-3 · **TEORÍA 2** de dónde salen los datos (del estado, no del DOM) → drills 4-6. Analogías: el muelle de la puerta y la cuña (`preventDefault`), y la comanda del camarero. **Solo 2 de los 6 dan error de tipos y los otros 4 son typecheck mudo** — va anunciado en la cabecera con su porqué: *casi todo lo que se rompe en un formulario es comportamiento, no tipos*. Trae el bug de formularios más común que existe (drill 2): el `<button>` sin `type` dentro de un `<form>` **es** un botón de envío, así que el "Limpiar" recarga la página.
    - **`09` — 198 líneas.** El concepto es **la FRONTERA del componente: las props piden datos de dominio, no eventos del DOM**. `📌 RECORDATORIO` con las dos formas de entregar un manejador juntas (`onChange={f}` vs `onChange={(e) => f(e.target.value)}`), que es el `exercise-01` de la carpeta con consecuencias. Cierra con el paso de `string` a una unión de literales **sin `as`**, comprobando — y la analogía se apoya en la discusión real del 07: *`as` es decir "déjale pasar, que es mayor de edad"; la comprobación es mirarle el carnet*. El drill 3 es el más valioso del archivo y no da error de tipos a propósito: **dos parámetros seguidos del mismo tipo y el orden cambiado — cuando los tipos coinciden, el compilador deja de cubrirte** (de ahí que en código real se pase un objeto).
    - **🔬 HALLAZGO DE AUTORÍA QUE HAY QUE RECORDAR AL MONTAR: React declara sus manejadores con el bivariance hack** (`type EventHandler<E> = { bivarianceHack(event: E): void }["bivarianceHack"]`), **a propósito**. Consecuencia práctica: anotar un evento **más específico** del que toca (p. ej. `ChangeEvent` donde va `FormEvent`) **compila sin una queja**, porque la comprobación de parámetros es bivariante. Un starter del `08` se quedó **sin señal ninguna** por esto y hubo que rehacerlo. **Regla que se saca:** equivocarse de *elemento* lo caza el compilador siempre; equivocarse de *evento* solo cuando los dos tipos son incompatibles en las dos direcciones. El starter final del drill 3 falla las dos piezas a la vez (`ChangeEvent<HTMLButtonElement>`) para tener señal segura.
    - **Protocolo completo en los dos**, con los números: solución escrita → 6/6 verde + typecheck 0 + lint 0 → starters rotos → **señal comprobada drill a drill** (08: tipos en 3 y 4, test rojo en 1, 2, 5, 6 · 09: tipos en 1, 2, 5, 6, test rojo en 1, 2, 3, 4, 5) → recuento de la cabecera cuadrado contra la salida real → Pista 3 con el mensaje literal de `tsc` o, si no hay, el porqué del silencio. Cero `TS6133`. **Auditoría de spoiler:** se retiraron del `08` un enunciado que anunciaba que su test pasa y del `09` una línea que adelantaba el mecanismo del último drill.
    - **🧪 Novedad de test:** el `08` necesita comprobar que el envío se FRENA, y eso no se ve con `userEvent`. Se resuelve con un helper `enviar()` que usa `createEvent.submit` + `fireEvent` y devuelve el evento para mirarle `defaultPrevented`. De paso evita que jsdom escupa su *"Not implemented: HTMLFormElement.prototype.submit"* en cada corrida.

    - **✅ `exercise-08` CERRADO 12/12 el 13 ago 2026** (typecheck 0, lint 0) = 6 drills + **escalera S nueva**. Resolvió el 1, el 3 y el 4 de corrido; **el drill 2 le costó tres intentos, una escalera de seis peldaños y dos mediciones**, y es la mejor sesión de diagnóstico del bloque hasta la fecha.
      - **➕ ESCALERA S (S1-S6) montada a petición suya, y la petición fue literal y perfecta:** *"Creo que ahora mismo el 2 es mi techo. No entiendo la diferencia entre poner el evento en el form o en el button. Hay que hacer drills en escalera"*. **Pidió el andamio él, nombró su techo él y eligió el formato él** — el mismo que ya funcionó en el 01 (bloque R), el 04 (T) y el 05 (P). Aísla una sola frase: **el click y el envío son DOS eventos distintos, en DOS elementos distintos, y uno provoca al otro.** S1 botón suelto (solo hay click) · S2 el botón SIN manejador y aun así se envía · S3 los dos a la vez y **en qué orden** · S4 cortar con `type="button"` · S5 la factura de S4 (sin botón de envío, el Enter deja de funcionar) · S6 cortar con `preventDefault` en el click. Los seis son **de comportamiento puro**: ninguno da error de tipos, y va dicho en su cabecera.
      - **🎯 S4 y S6 son EL diseño del bloque: dan el mismo resultado visible (`['click']`) y ningún test los distingue.** Esa indistinguibilidad es la lección, no un defecto — la diferencia solo aparece en S5, con el teclado. Por eso S6 lleva la restricción *"sin tocar el `type`"*: sin ella el peldaño se resuelve copiando S4 y no enseña nada, **que es exactamente lo que hizo en el primer intento**.
      - **🔬 DOS MEDICIONES CON TEST TEMPORAL, y las dos cambiaron el veredicto.** Su solución del drill 2 (`preventDefault` en el click de "Limpiar") **pasaba mi test** y estaba mal: medido con `userEvent.type(campo, 'Nico{Enter}')` daba `alEnviar: 0 · alLimpiar: 1` — **el formulario se limpiaba cuando el usuario pulsaba Enter para enviarlo**. Causa: el *envío implícito* del HTML dispara un click en el **primer botón de envío**, y "Limpiar" seguía siéndolo. Segunda medición tras la escalera: idéntica, porque había vuelto a la misma vía. **Lección de método que se le dio explícita: mi test también estaba flojo — solo pulsaba botones. Un test verde es un suelo, no un techo, incluido cuando lo escribo yo.**
      - **🗣️ Y lo dijo él al final, que es cuando se sabe que cuajó:** *"cuando pones type button le estás cortando las alas al botón"*. Se afinó a la versión que generaliza: **`type` no le quita nada, le DICE cuál es su trabajo** (submit por defecto · reset · button = ninguno). Y la regla que se lleva: **lo que un elemento ES vale en todos los caminos (ratón, Enter, teclado, lector de pantalla); lo que un manejador HACE vale solo en el suyo.**
      - **🧹 El barrido volvió a costar, tres veces en el mismo archivo:** en S6 añadió el `preventDefault` **sin quitar** el `type="button"` que ya había puesto (con los dos, el freno estaba inerte y el verde no probaba nada — se le dio la heurística: *"quita lo de antes; si sigue funcionando, sobraba"*); en el drill 2 llegó a **borrar el `onSubmit` del `<form>`** y cablear los dos clicks a mano, dejando *"dos botones dentro de una etiqueta `<form>`"*; y en el drill 5 **deshizo el `preventDefault` del drill 1** al editar. Las tres veces el test no se quejaba de lo que había roto.
      - **🎓 Preguntas suyas de esta sesión, las tres para reusar.** (a) *"¿por defecto se actualiza la página al enviar?"* → sí, y no es un refresh: es una **navegación** (recoge los campos, construye la petición, va al `action` y tira el documento), lo que en una SPA mata el estado, el router y el `fetch` sin dar un solo error. (b) *"¿para qué sirve en el mundo real no actualizar?"* → para hacerte cargo tú: validar, `fetch`, spinner, errores al lado del campo. **Con el matiz honesto: si no hay JS encargándose, el comportamiento por defecto es el correcto** — PHP/Django lo quieren, y las server actions de Next se apoyan otra vez en él. (c) Sobre `onSubmit={(e) => { …; …; … }}`: **preguntó por qué van tres cosas entre `{}`** y creía que *"`nombre` es `''` y `setNombre` es el input con el texto dentro"*. Corregido: `nombre` es una VARIABLE con el texto actual (arranca en `''`, no se queda ahí) y `setNombre` es una FUNCIÓN, no el input. Y las dos llaves de esa línea son cosas distintas — la de fuera es el hueco del JSX, la de dentro el cuerpo de la flecha, que es justo lo que le hacía fallar los `{/* … */}` a nivel de módulo.
      - **✅ `exercise-09` CERRADO 6/6 el 14 ago 2026** (typecheck 0, lint 0), **sin una sola pista pedida y de una sentada**. Contraste que vale la pena anotar: el `08` le costó tres intentos en un solo drill y una escalera entera; el `09`, que es más abstracto (fronteras de componente, uniones), lo hizo del tirón. **La dificultad de un archivo no la marca el tema, la marca si toca una misconception suya.**
      - **El drill 6 lo resolvió con `switch`**, no con el `if` encadenado de la pista, y es mejor elección: escala a más opciones sin volverse ilegible. Lo importante es que no le mintió al compilador — cada rama comprueba un valor concreto y llama con él, así que un valor inesperado simplemente no llama a `alElegir`.
      - **Y el archivo terminó con el aviso funcionando:** al cerrar el drill 5 quedaron **6/6 en test y 1 error de tipos** (el drill 6, el verde de mentira anunciado en la cabecera). Es el mejor momento del bloque para enseñarle que la barra verde no es el criterio, porque le pasó con el archivo entero aparentemente terminado.

  - **🆕 `exercise-10` (CAPSTONE) — MONTADO 13 ago 2026, 257 líneas, pendiente de resolver.** **No son seis drills sueltos: es UNA feature completa** —un gestor de tareas con formulario, lista, marcar y borrar— construida de abajo arriba como en un proyecto real. Estado tipado con `type Tarea` + `type Prioridad`, y el reparto de responsabilidades como concepto explícito: `CampoTexto` solo pinta y avisa · `FormularioTarea` junta y entrega · `GestorDeTareas` es el único que tiene la lista. **La `Tarea` nace en el gestor, no en el formulario** (el formulario no inventa ids ni decide si algo está hecho), y ese reparto es la mitad del ejercicio.
    - **TEORÍA 1** el reparto de responsabilidades y elevar el estado → drills 1-3 · **TEORÍA 2** el estado que es una lista, con las tres operaciones inmutables → drills 4-6.
    - **🎯 El drill 6 es el que vale el archivo, y es el fallo más silencioso de todo el bloque:** el starter hace `tareas.push(nueva)` y luego `setTareas(tareas)`. La tarea **se añade de verdad** —se ve con un `console.log`— y la pantalla no se mueve, porque React compara por identidad y el array es el mismo. **Ni typecheck, ni lint, ni consola.** `marcar` y `borrar` van escritos y funcionando como referencia: los tres tienen la misma forma y dos ya son inmutables.
    - **🔧 El script cazó otra vez el defecto reincidente (quinta aparición):** el starter del drill 5 dejaba `alMarcar` y `alBorrar` huérfanas → `TS6133` señalando dónde estaba el fallo. Rediseñado a `tarea={tarea.texto}` — pasa una propiedad donde va el objeto entero, que es **la confusión objeto-vs-propiedad del principio del bloque cerrando el círculo** (`e.target` vs `e.target.value`, ahora con otros nombres).
    - **Verificación:** solución 6/6 + typecheck 0 + lint 0 → starters rotos → **4 errores de tipos (1, 2, 4, 5) y 5 tests rojos (1, 3, 4, 5, 6)** → cada drill con señal; recuento de cabecera cuadrado (1 verde de mentira, 2 typecheck mudo). Enunciados de 2 a 5 líneas.

    - **📏 El `08` queda en 334 líneas** (techo de la spec: ~230). **Es la cuarta vez que una escalera revienta el techo** (01, 04, 05, ahora 08) y ya no es un accidente: **una escalera de refuerzo cuesta ~110 líneas y el techo está pensado para un archivo sin escalera.** Decisión pendiente para la v4 de la spec: o el techo sube cuando hay escalera, o las escaleras se van a un `NNb`. Él pidió explícitamente que vivan en el mismo archivo, así que la segunda opción no se toma sin preguntarle.
    - **Deuda de diseño sembrada a propósito:** los 6 drills usan `e.target` sin justificar por qué no `e.currentTarget`, que es el que usó en el 03. El cierre del archivo lo señala y lo deja abierto para el 07, que es exactamente su tema.

  - **✅ `exercise-05` CERRADO 12/12 (12 ago 2026), typecheck 0, lint 0 — escalera P montada, verificada y resuelta en la misma sesión.** El archivo abrió en 5/12 sin commitear, y el destrozo heredado resultó ser el diagnóstico entero: había "cerrado" el drill 6 **estrechando la firma a `() => void`** —exactamente la trampa contra la que avisa su propia Pista 3— y, como eso rompía al padre, tocó `PanelDeConteo` (marcado *"no lo toques"*) cambiando `alPulsar={sumar}` por `onClick={sumar}`. Es decir: creyó que `onClick` sobre un componente suyo tenía algún poder. De ahí sale la escalera P.
    - **🪜 ESCALERA P (6 peldaños, `P1`–`P6`) — el nombre de la prop.** Tesis única: *el nombre de una prop no hace nada, solo tiene que coincidir arriba y abajo*. `P1`/`P2` sin eventos (props de texto, el contrato desnudo; en `P2` la prop **se llama `onClick` y es un `string`**), `P3`/`P4` el par de contraste (el mismo botón con la prop en castellano y en inglés), `P5`/`P6` montados en un padre de verdad. Tercera escalera del repo tras la R del `01` y la T del `04`, y otra vez **dentro del mismo `exercise-NN`**, no en archivo aparte.
    - **🔧 7 enunciados arreglados por la auditoría de spoiler (§6 de la v3), y el diff sin una sola línea de código.** Los de `P3`/`P4` decían *"recibe la prop pero no la lleva a ningún sitio"* cuando el starter real era un desajuste de nombre entre el destructuring y el tipo: **el enunciado narraba un fallo que no era el del starter.** Fuera también *"el starter intenta usarlo como manejador y por eso no compila"* (`P2`) y *"el que no coincide es el que se queda sin valor"* (`P5`), que eran Pista 1 y Pista 2 metidas en el enunciado. Y la cabecera prometía *"el cuerpo viene mal a propósito"* cuando en `P1`/`P3`/`P4`/`P5` lo que viene mal es **la firma**.
    - **📍 Dato de material que faltaba y ahora está en `P1`: su error de tipos sale en el `.test.tsx`, no en el `.tsx`.** El padre de `P1` es el propio test, así que el compilador apunta a un archivo que él no puede tocar. Sin ese aviso el peldaño se lee como si no tuviera señal — y de hecho preguntó *"¿por qué está malo el P1?"* antes de intentarlo.
    - **🪜 24 pistas nuevas (`P1`–`P6` × 4 niveles), 48 bloques plegados en el archivo.** Las seis Pista 3 citan el error literal de `tsc`; la de `P6` avisa de lo contrario: **el `<p>` sin `{total}` no va a aparecer ahí nunca**, porque pintar de menos no es un error de tipos.
    - **✅ Resolvió los 6 peldaños + el drill 6 en sesión pidiendo UNA pista** (la 1 de `P1`) **y una explicación** (la de `void`). `P3`, `P4`, `P5`, `P6` y el drill 6, sin nada.
    - **🗣️ El mejor momento conceptual, con el vocabulario corregido en caliente.** A *"¿por qué `<span onClick={string}>` protesta y `<Insignia onClick="nuevo" />` no?"* contestó **"porque el span es de React y la Insignia es mía"**: la idea correcta con el nombre equivocado. Corrección — el `<span>` es **HTML**; de React es la **tabla de props** que lo describe, y el `onClick` camelCase **se lo inventó React** (en HTML es `onclick`, y no hay ninguna colisión). La frontera no es *React contra yo*, es **quién escribe el tipo de esa prop**.
    - **🔁 El patrón reincidente, otra vez y por partida doble.** (a) En `P6` arregló la mitad que cantaba el typecheck (`<BotonIngles onClick={sumar} />`) y **se saltó la que solo caza el test** (el `<p>Bilingüe: </p>` sin `{total}`): dio el peldaño por hecho con typecheck en 0 y el test rojo. (b) En la pregunta de cierre contestó las dos primeras partes y **dejó la tercera sin contestar**, que era la buena. Es [[feedback_responde_porque_salta_campo]] tal cual — y (a) es su reverso, el que el material aún no decía en voz alta: **un typecheck limpio tampoco basta**.
    - **🎓 La lección de `void`, que no vio y hubo que darle.** *"¿Por qué typecheck no protesta con `onClick={() => alPulsar}` si devuelve la función en vez de llamarla?"* → **`void` en posición de retorno no significa "no devuelvas nada", significa "devuelve lo que quieras, que no lo voy a mirar"**, y TS lo permite a propósito (sin esa permisividad no se podría escribir `lista.forEach(x => otra.push(x))`). Mini-comprobación A/B/C superada: identificó que `onClick={alPulsar()}` **se ejecuta en cada render** y que es la única de las dos malas que caza el compilador, *"porque devuelve `void` y no una función"*.
    - **📈 Evidencia anti-impostor concreta, para [[feedback_animo_evidencia_progreso]].** El mismo drill 6 que había roto tocando al padre lo cerró con la firma intacta; y en `P5`, con el mismo montaje delante (padre marcado como intocable), **adaptó el hijo sin que nadie se lo recordara**. Es la diferencia exacta entre hacer callar al compilador y arreglar el programa.
    - **📏 DEUDA, tercera vez: `exercise-05.tsx` acaba en 351 líneas** (techo ~230) con la escalera dentro. Mismo caso que el `01` (433) y el `04` (357): las tres escaleras de refuerzo revientan el techo, y las tres a propósito, porque van dentro del archivo por decisión suya.
    - **🔧 GAP DE LA SKILL `verificar-ejercicio`: `verificar.sh` solo parsea drills `N)`, no peldaños `P1)`.** Sus tablas de *señal por drill* y *enunciados* ignoran la escalera entera y le imputan sus errores de tipos al último drill numerado — llegó a marcar el drill 6 con error de tipos cuando es mudo por diseño. Los 6 peldaños se verificaron a mano. **Pendiente: enseñarle al script el patrón de peldaño.**

  - **🗃️ ARCHIVO DE HALLAZGOS DE LA v1 (29 jul – 3 ago 2026) — es el material que siembra las secciones `⚠️ TRAMPA` de la v2.** La v1 se descarta como formato, pero lo que se aprendió sobre **cómo falla él** es lo más caro de este bloque y se conserva entero:
    - **Confusión objeto-vs-propiedad (la más cara, reincidente).** `e` vs `e.type`, en las dos direcciones: respondió *"string"* por el tipo de `e` (02), y al revés en el 03 preguntó si el `e` de dentro del botón era distinto del de fuera → **medio acierto**: variables distintas SÍ, objeto distinto NO, es la misma caja pasando de mano en mano y el tipo es idéntico. Matiz fino que se le dio: **los dos `e` no se tapan** (ninguna función está dentro de la otra), **los dos `id` sí**. Ver [[project_05_diccionario_vocabulario_ts]].
    - **"Silenciar ≠ arreglar" (lo más rentable del bloque).** `TS2315 "Type 'KeyboardEvent' is not generic"` admite DOS lecturas y las dos callan el mensaje: *"quita los `<…>`, que sobran"* (lo que hizo) y *"has cogido el `KeyboardEvent` equivocado"* (lo que decía). Quitó el genérico y el error **no desapareció: se movió** tres líneas abajo. Regla que se le dio y que hay que repetir: **si no entiendes por qué se fue un error, no se fue** — conectada a por qué la carpeta prohíbe `any` y `as`: **son el mismo botón, más grande**.
    - **El verde que no caza NINGÚN comando.** Escribió `e: KeyboardEvent` sin el argumento de tipo y **`typecheck` dio 0 y el test verde**, con el tipo a medias. Motivo: `interface KeyboardEvent<T = Element>` (`@types/react`) — si no rellenas el hueco se rellena solo con `Element`, y un manejador que acepta *cualquier* elemento encaja donde piden uno de `<input>` (parámetro en posición contravariante: quien acepta más, cabe). **No se le afirmó, se le demostró:** meter `e.currentTarget.value` y ver que `.value` no existe sobre `Element`. **Reusar el experimento en el 06 y el 07**, que viven de `.value`.
    - **Los DOS homónimos.** El `MouseEvent`/`KeyboardEvent` global del DOM no es el de React, no es genérico (`TS2315`) y no trae `nativeEvent`. **El global NO es el malo: él ya lo usó BIEN** tipando lo que sale de `e.nativeEvent`. Regla dada: *dentro del JSX, el sobre; fuera del JSX o dentro del sobre, la carta.*
    - **El slip del capstone, reincidente.** En el último drill pone bien la pieza nueva y se le cae una vieja que había escrito perfecta media hora antes (se le olvidó `preventDefault()`). Mismo patrón que el capstone de `06-generics-basicos/exercise-08`: **la atención se va a la pieza nueva y la vieja se cae sola.** Truco dado: si el enunciado enumera tres cosas, contarlas en el código ANTES de correr el test. Ver [[feedback_slip_map_noop_y_tipo_retorno]].
    - **Vocabulario TS: avance medible.** Abrió con *"esto de `MouseEvent<HTMLButtonElement>` me sigue costando, pero con la práctica iré mejorando"* → se le cortó el "ya vendrá con la práctica" (repetir lo que no entiendes construye la costumbre de copiarlo): no era dificultad, eran **piezas sin nombre**. Puentes que funcionaron: **`string[]` ES `Array<string>`** (o sea que ya escribe genéricos a diario) y **`()` para argumentos de valor, `<>` para argumentos de tipo — la misma operación, distinto paréntesis**. Media hora después nombró las tres piezas a la primera: **parámetro / tipo genérico / argumento de tipo**. **Detector reusable: cuando traduce ("un array de strings") lo tiene; cuando repite el nombre en inglés y rellena con lo que sí sabe ("un tipo `FocusEvent` como el de CSS…"), no lo tiene.**
    - **Su mejor pregunta del bloque, para reusar:** *"¿de dónde sale ese 5 si en ningún lado del llamado ingresé texto?"* — **el argumento lo pone quien LLAMA, no quien escribe la función**. Es literalmente `onClick={(e) => …}` con React rellenando el hueco.
    - **Analogías de la v1 que valen y se conservan como APOYO** (ya no como sustituto de la definición): la **receta y el plato** (el papel se entrega, el plato se cocina, los paréntesis son el fuego) → 01 · el **molde** (a la masa no le dices qué forma tiene, se la da el molde) → 02 · la **ventanilla** (rellenas el impreso en la ventanilla y el mostrador ya tiene el cartel; en casa lo escribes tú) → 03 · el **sello de goma** → 04 · la **fotocopia** (`onChange` no canta teclas, te pasa el campo entero) → 06.
    - **Estado de la v1 al descartarla:** 01, 02 y 03 cerrados 6/6 por él; 04 a medias; 05 montado sin resolver. **Sus soluciones quedaron commiteadas** antes de rehacer (`wip(05-typescript): guardar las soluciones del bloque 10 antes de rehacerlo`), así que puede consultar sus propias respuestas mientras rehace.

#### ✅ Deuda técnica del repo (detectada 21 jul 2026, SALDADA 26 jul 2026)

Al cerrar `09-react-props/04` se corrieron `lint` y `typecheck` a nivel de proyecto y salen en rojo — **nada en `09-`**, todo en carpetas ya dadas por cerradas. No se ha investigado el origen:

- `pnpm typecheck` → 3× `TS2345` en `03-arrays/exercise-10.test.ts` (líneas 66-68): `Producto | undefined` no asignable a `Producto`. Huele a `noUncheckedIndexedAccess` sobre un acceso por índice en el test. La carpeta figura como cerrada con typecheck limpio → o se rompió después, o se cerró con otro alcance de `tsconfig`.
  - **🔎 MISTERIO RESUELTO (25 jul 2026): era el COMANDO.** `tsc --noEmit` **sin `-b`** sobre este `tsconfig.json` de tipo *solution* (`"files": []` + `references`) no comprueba **nada** y sale con código 0. Todo cierre "verificado" con esa forma del comando no verificó nada. **Usar siempre `pnpm typecheck` (`tsc -b --noEmit`).**
  - **✅ ARREGLADO (25 jul 2026).** Los tres eran el MISMO fallo: `const pan = tienda[0]` en el bloque R devuelve `Producto | undefined` por `noUncheckedIndexedAccess`, y `elegirCampeon(mejor: Producto | undefined, actual: Producto)` pide un `Producto` pelado en su **segundo** parámetro. Arreglado con `!` en las dos constantes del fixture (índice fijo sobre un array literal de 3: existen), con el porqué escrito al lado. **`pnpm typecheck` limpio en TODO el repo por primera vez desde que se detectó; 778/778 tests verdes.**
- `pnpm lint` → 9 errores: `no-unused-vars` "only used as a type" en `01-tipos-basicos/08` y `/10` (arruga BENIGNA ya diagnosticada en su día: la constante es solo type-source) y `no-unused-expressions` en los tests de `07-utility-types/07` y `/08`.
  - **✅ ARREGLADO (26 jul 2026).** Ninguno era un bug: los 9 marcaban código correcto, así que se silenciaron **en el sitio, con el porqué escrito al lado** (mismo patrón que el `react-refresh/only-export-components` de FASE 2), sin tocar `eslint.config.js` ni la lógica de ningún ejercicio.
    - **Las 4 consts type-source** (`PERFIL_BASE` en `01/07`, `ROLES` y `TALLAS` en `01/08`, `CATEGORIAS` en `01/10`): `// eslint-disable-next-line @typescript-eslint/no-unused-vars` + nota didáctica. **El porqué que quedó escrito: ESLint no cuenta los usos en posición de TIPO como uso del VALOR** — por eso `const X` consumida solo con `typeof X` parece muerta; el valor existe a propósito, es lo que impide que lista y unión se desincronicen. Es exactamente la "arruga benigna" que ya se le explicó en el `01/07`.
    - **Las 5 pruebas de tipo** de `07-utility-types/07` y `/08` (líneas sueltas tipo `vistaPublica(u).password` que solo existen para dar de comer al `@ts-expect-error` de encima): `/* eslint-disable */` **a nivel de archivo**, en la cabecera. **Motivo verificado, vale como lección de tooling: la directiva NO cabe entre el `@ts-expect-error` y su expresión** — TS mira la línea siguiente EXACTA, y un comentario en medio deja al `@ts-expect-error` sin error que cazar (`TS2578`). Tampoco servía un `eslint-disable-next-line` multilínea: ESLint rechaza esa forma en comentarios de bloque.
  - **Estado final verificado (26 jul 2026): `pnpm lint` limpio, `pnpm typecheck` exit 0, `pnpm test:run` 778/778 en 91 archivos.** Las tres capas verdes a la vez por primera vez.

#### Parcial diagnóstico — `00-evaluacion/parcial-01` (EN CURSO, jun 2026)

Examen escrito con autocorrección, nivel criba (~12 ítems). Formato simple: un hueco por ítem (tipos → reemplazar `SIN_RESPONDER`; opción múltiple → letra; código → completar cuerpo/firma; cada uno con su "Por qué" que revisa el coach). Corrección: tipos por `pnpm typecheck`, comportamiento por `pnpm test:run`. A1 va resuelta como ejemplo.

- **A1, A2, A3 (inferencia) — APROBADAS.** widening en objeto, `as const`→literal, y `numerosA[0]` = `number | undefined` (costó: reforzar widening de array + `noUncheckedIndexedAccess`).
- **B1 (`formatear`, narrowing primitivo) — APROBADA.** early return, narrowing por flujo de control.
- **B2 (`area`, discriminated union + `never`) — APROBADA**, pero requirió todo el refuerzo de `08-discriminated-unions/exercise-02` (había salido con `typeof figura`).
- **B3 — APROBADA (jun 2026).** `"b"` + Por qué completo en el archivo (quirk `typeof null === "object"`, quién se cuela, y el chequeo correcto `typeof x === "object" && x !== null` — llegó solo a la forma profesional). Corrección de dirección en su 1ª frase: "object puede ser null" → "null se DISFRAZA de object ante typeof".
- **C1 ✅, C2 ✅, D1 ✅, D2 ✅.** OJO: en D2 añadió una llamada con comentario falso (`columna([...{animal:"perro"}], "numero") // [1,2], perro no cuenta`) — se le corrigió: `.map` NUNCA salta elementos, devuelve `[1, 2, undefined]` (largo 3); "decidir quién cuenta" es de `.filter` → conecta con el bloque E pendiente de `04-objetos`. PENDIENTE verificar que corrigió ese comentario.
- **D3 — APROBADA (jun 2026).** Primero adivinó "c" por desconocer `void` → se enseñó `void` ("no devuelve nada", console.log/handlers) + traducción de `T`/`U` a nombres descriptivos; con eso aplicó SOLO el criterio fotocopiadora del 29 y respondió "b" bien. Vocabulario corregido: dijo "constraint" donde era "parámetro de tipo" (en `imprimir<T>` no hay `extends`). La "firma mínima" costó 3 intentos (escribió una LLAMADA de mapear; luego CÓDIGO VIVO `imprimir(x: number): number {return x+1}` con export default de autocompletado) → se separó FIRMA (declara huecos) vs LLAMADA (los rellena) y se le dio la respuesta: `imprimir(x: unknown): void`; quedó apuntado el contraste `<T>` (recuerda, nadie lo usa = decorativo) vs `unknown` (acepta todo sin recordar = correcto aquí; en los plucks era DEFECTO, aquí es elección).
- **E1 — APROBADA Y CERRADA (13 jun 2026). PARCIAL-01 100% COMPLETO.** El "Por qué" (líneas 169–171) quedó con las DOS mitades: (1) "requiere number para comparar con `>`" + (2) "keyof por sí solo no basta porque no sabe que es un number" (lo resolvió tras aprender el drill 6 de exercise-01 / esPositivo). Pulido del coach: el matiz exacto es que keyof certifica que la etiqueta EXISTE pero no QUÉ guarda; Record<Clave,number> añade la garantía del contenido. Con esto el parcial diagnóstico queda enteramente cerrado. Detalle histórico de la firma: Su solución: `<Objeto extends Record<Clave, number>, Clave extends keyof Objeto>` — MEJOR que la receta del coach (que proponía `Clave extends string` por miedo a circularidad): TS acepta esta referencia mutua y su forma expresa los 2 requisitos literalmente. REGISTRAR la confesión hecha: el chequeo de circularidad de TS es más laxo de lo que el coach pintó. Se enseñó `Record<Llaves, Valor>` (fábrica de formas; puente: es la "llave calculada `[id]`" a nivel de tipos) y la FLECHA INVERTIDA (antes: Objeto manda, Llave del menú; ahora: Clave manda, Objeto debe tenerla con number — necesaria cuando el cuerpo hace matemática: `>`, `+`). Tras la firma dijo "se me hace demasiado complejo" y pidió ejercicios aparte → se montó `07-utility-types/exercise-01` (ver abajo). El "Por qué" de la línea 169 se responde con el drill 6 de ese archivo (el operador `>` exige números; keyof solo garantiza que la etiqueta existe).

#### Parcial de consolidación — `00-evaluacion/parcial-02` (✅ COMPLETO — 30 jul 2026)

Mismo formato que el 01 (un hueco por ítem, `SIN_RESPONDER` para tipos, letra para opción múltiple, `// completa aquí` para código, "Por qué" que revisa el coach; A1 resuelta como ejemplo). **12 ítems, `.tsx`.** Pedido por él con dos condiciones: **nada de la carpeta 10** y que cubra **las demás** (01→09; las 11-16 están vacías).

- **Cobertura:** A inferencia y lectura de tipos (`01`, `07`) · B objetos e inmutabilidad (`04`) · C funciones de orden superior (`02`, `03`) · D genéricos y utility types (`06`, `07`) · E uniones discriminadas (`05`, `08`) · F props de un componente (`09`).
- **Dificultad: un escalón por encima del 01, y apuntada a sus resbalones reincidentes documentados** (no a temas nuevos): **C1** es el quinto gemelo de filter+map+campo con el tipo de retorno a cargo suyo; **C2** (`unirRutas`) sale con la firma equivocada `(trozos: string[])`, que es EXACTAMENTE el bug abierto de `02-funciones/10` drill 3 — el test llama con argumentos sueltos, así que solo pasa con `...trozos`; **A2** exige juntar lectura de tipo de fuera hacia dentro + `noUncheckedIndexedAccess` (`((t: string) => boolean) | undefined`); **A3** apila `typeof` como operador de tipo + `Partial` + acceso indexado; **D2** es la trampa documentada de que `Omit` NO valida la clave mal escrita; **B1** obliga a copiar sin mutar; **E1** pide la guardia `never`.
- **⚠️ Reparto de corrección, igual que en el 01: hay "verde de mentira" de fábrica.** Con el examen en blanco, `pnpm test:run` da **9 rojos y 5 verdes**, y esos 5 verdes NO están bien: son A1 (el ejemplo) y los **ítems de TIPO** (A2, A3, D1, F1c), cuyas comprobaciones (`expectTypeOf`, `@ts-expect-error`) se borran en runtime. La nota real de esos sale de **`pnpm typecheck`**, que arranca con **31 errores**.
- **✅ CERRADO (30 jul 2026): 14/14 tests, typecheck 0, lint 0, los 11 ítems aprobados.** Los 3 que faltaban (D2, E1, F1) cayeron en una sola sesión, frente a la semana larga y los 4 archivos de refuerzo que costó el parcial-01. **Andamiaje retirado** al corregir: el `@typescript-eslint/no-unused-vars` de la cabecera (queda solo el `react-refresh`, que sigue haciendo falta) y el `type SIN_RESPONDER` comentado por él.
  - **D2 (la trampa de `Omit`) — letra suya, mitad del "Por qué" mía.** Acertó `"b"` **sondeando**, no adivinando: escribió el `type` a mano y miró cuál no se ponía en rojo. Antes de responder **cazó el `emial` mal escrito y paró a preguntar si era una errata mía** — el reflejo correcto, solo le faltó el paso siguiente ("¿y si TS tampoco se da cuenta?"). Cerró bien la mitad 🅱 (qué vale `X`: `Usuario` intacto, no se omite nada). **La mitad 🅰 la escribí yo** (`Pick<T, K extends keyof T>` vs `Omit<T, K extends keyof any>`: a `Pick` le exiges una llave real, a `Omit` solo un string) porque no llegó a comparar las firmas en `lib.es5.d.ts` tras pedírselo dos veces. Va marcada como tal dentro del archivo. Dos correcciones registradas: trajo una explicación del autocompletado que sonaba bien y era falsa ("Omit sólo la omite" — no omite NADA), y **reincidió en el resbalón de vocabulario "objeto" por "tipo" un mensaje después de corregírselo**.
  - **E1 (`describir`) — 3 `case` correctos a la primera, guardia fallida y arreglada sola.** Primer intento: `default: return "never"` — devolvió la PALABRA en vez del TIPO, y un `default` que retorna un valor normal anula el chequeo. **El test de E1 estaba VERDE con esa versión**: la rama `default` no se ejecuta nunca con solo 3 fases, así que ningún test de runtime puede cazarlo. Se le demostró con una sonda aparte (añadir una 4ª fase `"cancelado"` a un archivo suelto y pasar `tsc`): su versión, silencio; la correcta, `TS2322`. Lo arregló solo releyendo su propio `08-discriminated-unions/exercise-02.ts:113-116`, y la sonda repetida ya cazaba la fase nueva. **Contraste con el parcial-01: el B2 equivalente lo resolvió con `typeof figura` y obligó a construir un ejercicio de refuerzo entero.**
  - **F1 (`Tarjeta`) — correcto a la primera**, tipo + firma desestructurada + `&&` para el `<span>` condicional.
  - **⚠️ Corrección de dirección que hice mal yo:** al presentar E1 le dije "sin `default`", y es inexacto — el `default` **sí va**, es donde vive la guardia; lo que mata el chequeo es que ese `default` devuelva un valor normal en vez de contener `const _exhaustivo: never = p`.
  - **Ítems escritos por el coach, NO cuentan como suyos:** el "Por qué" de **A3** (el paso del `["edad"]` que extrae), la letra y el "Por qué" completo de **B2**, y el `...` de la firma de **C2**. Todo lo demás es suyo.
  - **🏆 C1 (`nombresBienPagados`) — QUINTO GEMELO del slip histórico filter+map+campo, y el primero a la PRIMERA.** Las tres piezas juntas (doble condición, `.nombre` extraído, `: string[]` anotado), sin pista, en examen. Y es literalmente la misma función que falló en `01/09` (`bienPagados`) **tras un pre-aviso explícito**. El músculo está hecho. Ver [[feedback_slip_map_noop_y_tipo_retorno]].
  - **✅ DOS AGUJEROS EN MI PROPIO TEST — SALDADOS (30 jul 2026).** El test de D1 pasaba en verde con dos versiones defectuosas: (a) con el cuerpo cambiado a `valor || reserva` (ninguno de los 4 casos usaba un valor *falsy* en la 1ª posición); (b) con la firma `<T>(valor: T, reserva: T): T`, que **devuelve `string | undefined`** en el caso `porDefecto(undefined, "vacío")` del propio enunciado. Parcheado con 3 casos *falsy* (`porDefecto(0, 99)` → `0`, `porDefecto("", "reserva")` → `""`, `porDefecto(false, true)` → `false`) y `expectTypeOf(porDefecto(undefined, 'vacío')).toEqualTypeOf<string>()`. **Verificado que ahora SÍ cazan**: con `||` el runtime devuelve `99`/`"reserva"` (rojo), y la firma floja da `TS2322 Type 'string | undefined' is not assignable to type 'string'` en sonda `tsc` aparte.
- **✅ Protocolo verificado (29 jul 2026):** respuestas escritas → `pnpm test:run` **14/14 verde** + `pnpm typecheck` exit 0 + `pnpm lint` 0 → huecos vaciados → **9/14 rojos** + 31 errores de typecheck, con `pnpm lint` todavía en **0** (el archivo lleva su bloque `eslint-disable` de andamiaje con `react-refresh` y `no-unused-vars`, y el porqué de cada uno escrito al lado; **se borra al corregir**). El import de `ReactNode` queda "sin usar" a propósito: es la pista del ítem F1.

#### Parcial 03 — `00-evaluacion/parcial-03` · CAZADOR DE BUGS (MONTADO 30 jul 2026, pendiente de resolver)

**Formato NUEVO, y es el punto del examen.** Los parciales 01 y 02 daban un hueco y él lo rellenaba. Este **no tiene huecos: las 11 funciones COMPILAN** (`pnpm typecheck` sale en 0 sobre el archivo tal cual) **y todas están mal.** Su trabajo es encontrar por qué.

- **Por qué este formato y no un parcial-02 bis.** Se comprobó al montarlo: entre `01`→`09` hay 90 ejercicios y **los dos parciales anteriores ya los examinaron**; la `10` tiene 1 solo ejercicio sin resolver y de la `11` a la `16` están vacías. **No hay temario nuevo que examinar.** Un tercer examen de rellenar huecos mediría lo mismo por tercera vez. Este mide otra habilidad: leer código que el compilador aprueba y no fiarse. Es la que le falló tres veces el mismo día (el test verde de E1, el `Omit` de D2, el autocompletado convincente).
- **Cómo corrige — mecanismo nuevo, reusable.** Cada ítem le pide **una PRUEBA, no una opinión**: rellena una constante `P3_NN_...` con la entrada que destapa el fallo, y el test la ejecuta contra la función rota comprobando que efectivamente miente, revienta o ensucia. No vale acertar de palabra. Más el `// Por qué:` que reviso yo. **Ventaja sobre el menú de letras (a/b/c) de los parciales anteriores: no hay nada que adivinar ni que le regale el diagnóstico.**
- **Los 11 bichos, todos fallos suyos documentados o aparecidos corrigiéndole** (ninguno es tema nuevo): 01 `!` que miente con `[]` *(ejemplo resuelto)* · 02 `||` en vez de `??` *(el agujero de mi propio test de D1)* · 03 `Omit` con la clave mal escrita *(D2 del parcial-02, ahora en código vivo)* · 04 `default` que tapa un `case` que falta *(E1 del parcial-02)* · 05 `.map(parseInt)` *(el callback recibe TRES argumentos)* · 06 `reduce` sin valor inicial *(su slip documentado 3×)* · 07 `.sort()` que muta el original · 08 predicado de tipo que MIENTE (`x is number` con `typeof x === "string"`) — TS no verifica el cuerpo de un predicado · 09 spread en orden invertido, el parche nunca gana · 10 `.includes` sobre objetos, compara identidad no contenido *(B2 del parcial-02)* · 11 React: `{cantidad && <span>}` pinta un `0` suelto *(se le enseñó al corregir F1)*.
- **✅ Protocolo verificado (30 jul 2026), en las dos direcciones:** starter → **10 rojos + 1 verde** (el verde es el ejemplo 01) con `pnpm typecheck` en **0** *(condición de diseño: el examen TIENE que compilar)* y `pnpm lint` en 0 → soluciones aplicadas → **11/11 verde**, typecheck 0, lint 0 → revertido al starter → 10 rojos otra vez. Copia resuelta de referencia guardada fuera del repo.
- ⚠️ **El aviso del "verde de mentira" va escrito en la cabecera**, porque aquí es más resbaladizo que nunca: varios tests pasan con el examen en blanco solo porque la constante tiene un valor del tipo correcto. La nota sale de que la prueba REVIENTE la función.
- **✅ CERRADO el 31 jul 2026 — 11/11**, `typecheck` 0, `lint` 0. Los tres parciales del proyecto quedan completos.
  - **02 (`||` vs `??`) — aprobado, pero costó 4 rondas y NINGUNA fue por el concepto.** Encontró el `0` pronto y explicó bien el falsy. Las 4 rondas se fueron en el **campo mecánico**: primero borró la constante `P3_02_ENTRADA` y la sustituyó por una línea de trazado (rompió el import del test entero, TS2724), luego la repuso **sin `export`**, y las correcciones de texto que se le pidieron no se aplicaron. **Patrón a vigilar, ver [[feedback_responde_porque_salta_campo]].** Cerró con la definición de `??` correcta y con las dos ramas ("¿es null o undefined? sí → derecha; no → izquierda"). Pendiente de que la pegue en el archivo, junto con `operando` y `falsy` en la línea 71.
  - **03 (`Omit` con la clave mal escrita) — aprobado, y por encima de lo pedido.** Añadió por su cuenta una inferencia que nadie le dio: *"si en un futuro el type incluye la propiedad `cuerop`, esta se va a omitir; por ahora sale el type completo sin omitir nada"*. Es decir, entendió que `Omit` no está roto — obedece sobre una llave que no existe, y **el fallo es que nadie valida la llave**. Esa es exactamente la mitad 🅰 que en el D2 del parcial-02 (esa misma mañana) tuvo que escribirle el coach. Corregido el vocabulario: "sale el type completo" → "el tipo resultante es idéntico a `Articulo`".
  - **04 (`default` que anula la exhaustividad) — aprobado.** Entrada correcta a la primera. Su "Por qué" se quedó en el SÍNTOMA (falta el case → entra el default) sin nombrar al culpable (el `default` es lo que apaga el aviso de compilación). Se le señaló como gemelo del E1 del parcial-02 con otra ropa: allí devolvía la palabra "never", aquí devuelve `"sin datos"`, que es peor porque suena verosímil.
  - **05 (`.map(parseInt)`) — CERRADO POR EL COACH (31 jul), a petición suya.** Venía de destapar el TERCER agujero de un test mío: respondió `["a", "b"]`, el test se puso VERDE y no valía — ese `NaN` no lo causa el bug, lo causa la `"a"`; corriendo su entrada contra las dos versiones (rota y correcta) el resultado era **idéntico**, y una entrada que se comporta igual con el código bueno y con el malo no prueba nada. **Mismo error de método que tenía mi test de D1 del parcial-02.** Test apretado (textos que sean números válidos por sí solos + más de uno). Se le enseñaron los dos conceptos que le faltaban, porque **ninguno lo había estudiado**: (a) **entregar una función no es llamarla** — `.map` la llama siempre con `(valor, índice, array)`, así que el índice aterriza en el hueco del `radix`; es literalmente el concepto de `10-eventos-formularios/exercise-01`, sin resolver. (b) **`radix` es la BASE**: válidas 2–36, el `0` significa "decide tú". **Escalera de 6 drills de `parseInt` en el chat: acertó 4/6.** Falló `parseInt("7", 0)` (dijo `NaN`, es `7`) y no supo `parseInt("2", 2)`. **MISCONCEPTION REINCIDENTE Y NOMBRADA: cree que la AUSENCIA de base produce `NaN`** — apareció 3 veces el mismo día ("como no hay radix sale NaN", "faltan argumentos", "base 0 → NaN"). Es al revés: **la ausencia es el caso cómodo; el `NaN` lo produce una base PRESENTE y mala.** Entrada elegida por el coach `["10","10","10"]` porque enseña los DOS modos de fallo: base 1 → `NaN`, base 2 → `"10"` leído en binario → **`2`, un número verosímil, peor que el `NaN`**.
  - **06 (`reduce` sin inicial) — aprobado, y el ítem más revelador de la sesión.** **Encontró el bug él solo** mirando una llamada de una línea (el slip que se le escapó 3 veces en `07-utility-types`). Pero acto seguido **ARREGLÓ la función**: añadió `, undefined`, violando la regla del examen ("no arregles las funciones, son las pruebas del delito") y **rompiendo el typecheck de 0 a 2 errores** — su arreglo reprodujo de paso el OTRO slip fichado de aquella sesión (falta `reduce<Producto | undefined>` explícito + portero del primer turno). **Reflejo de programador: encuentra el bug y la mano va sola a repararlo.** Revirtió rápido cuando se le señaló. La entrada `[]` sí costó: bajó de 3 a 2 productos sin llegar al vacío; se destrabó **ejecutando en node las cuatro listas (3/2/1/0) y viendo el `TypeError: Reduce of empty array with no initial value` real en pantalla** — con él, cero metáforas. **VOCAB WIN: usó "contrato" por su cuenta** ("sin el valor inicial no se cumple el contrato de devolver o un producto o un undefined"), correcto. **CAUSALIDAD INVENTADA CAZADA (lo más valioso del ítem):** escribió *"…no se cumple el contrato, **es por ello que** el compilador ni siquiera nos avisa"*. Falso: TS calla porque **no modela las excepciones**, no porque el contrato se incumpla. Pegó dos hechos ciertos con un "por lo tanto" que no existe, y sonaba convincente — que es exactamente el fallo que este parcial persigue.
  - **07 (`.sort()` que muta) y 08 (predicado que miente) — entradas SUYAS y correctas; los "Por qué" los redactó el coach al cierre**, a elección suya (ver diagnóstico abajo). En el 07 eligió dos productos con los precios invertidos respecto al orden de los ids —justo la lista que hacía falta— y **nombró solo el arreglo `[...ps]`**; en el 08 acertó `"Hola"` a la primera. Lo que no llegó a escribir en ninguno fue el "por qué TS no lo caza".
  - **🧭 DIAGNÓSTICO DE LA SESIÓN (31 jul) — leer antes de retomar.** Arrancó diciendo **"estoy frío"** y aun así **cazó los cuatro bichos**: la mitad de ENCONTRAR la aprueba limpia. Lo que se atascó fue **REDACTAR**: seis rondas de "revisa de nuevo" con movimiento casi nulo en los `// Por qué:`. **Y la causa apareció al final, y NO era desidia:** preguntó *"¿Se supone que te debo responder esas 3 preguntas aquí en el chat?"* — llevaba rondas creyendo que contestar por chat ya contaba. **⚠️ Matiza [[feedback_responde_porque_salta_campo]]: parte de lo que parecía saltarse el campo mecánico era no saber DÓNDE iba la respuesta. Decirlo explícito desde el primer ítem.**
  - **🧰 HERRAMIENTA NUEVA QUE FUNCIONÓ — la plantilla de 3 partes del "Por qué", reusable en todo el parcial:** **① MECANISMO** (qué hace la función, literalmente) · **② POR QUÉ ROMPE CON ESTA ENTRADA** (la cadena concreta hasta el fallo) · **③ POR QUÉ TYPESCRIPT NO LO CAZA** (qué ve el compilador y por qué le parece bien). **La ③ es el examen entero y es la que omitía sistemáticamente** en los 8 ítems. Escrita como modelo dentro del ítem 06 del archivo; las etiquetas son andamiaje, el contenido es lo obligatorio.
  - **Conceptos enseñados que quedan fichados:** TS **no modela excepciones** (no existe `throws` en un tipo) · `.sort()` **ordena en el sitio y devuelve el MISMO array** — en `ordenarPorPrecio` hay UNA lista con tres nombres, no dos; la única defensa del sistema de tipos es `readonly Producto[]`, que hace que TS **rechace** el `.sort()` · **TS no verifica el cuerpo de un predicado de tipo** · la familia "confía en mí" = **`as` + `!` + `x is T`**, las tres apagan al compilador (el ítem 01 es el `!`, el 08 es el predicado).
  - **Dos preguntas suyas muy buenas (su modo natural, le rinde):** (a) *"¿Alguna vez TypeScript actualizará esto para que no pase en desarrollo?"* → por qué no habrá `throws` (lanzar no es local y contaminaría toda la cadena de llamadas; en JS lanza casi todo; Java lo probó con excepciones comprobadas y se considera mala idea), qué **sí** hicieron (`unknown` en el `catch` desde TS 4.4 con `strict`), y la escalera de qué hacer en su lugar: **① devolver en vez de lanzar ② `Resultado<T>` con unión discriminada** (= su `08-discriminated-unions` aplicada a errores) **③ Zod en el borde ④ try/catch** como último recurso para código ajeno. (b) *"`esNumero` la considero una evaluación estúpida"* → concedido (está a lo bestia a propósito), y se le dio **la versión con corbata**: un `esUsuario` que comprueba 2 de 3 campos y ninguno de los tipos, parece código responsable y está igual de roto — **ese es el que escribirá de verdad en `13-fetch-tipado`**, y el motivo por el que allí la respuesta será Zod.
  - **09 (spread en orden invertido) — aprobado, y el mejor ítem suyo del parcial.** Entrada `{ tema: "oscuro" }` correcta, y **nombró el mecanismo Y el arreglo a la primera**: *"el orden del spread; si se quiere pisar la base debería ser `{...base, ...parche}`"* — su propia regla de `04-objetos/exercise-02` ("lo que se escribe después pisa") aplicada en sentido inverso, de leer un orden a deducir la consecuencia. **Lo que se corrigió fue una hipótesis DE MÁS, no de menos:** dio una segunda razón, *"AJUSTES_BASE es una const"*, que es falsa por tres motivos —con `let` el bug es idéntico (se ejecutó en node para aislarlo), `const` NO congela el contenido (solo impide reasignar la variable; `BASE.tema = "otro"` funciona), y `fusionar` nunca ESCRIBE en la base, solo la lee—. Queda anotado como "descartado" dentro del archivo para que no lo vuelva a dudar en frío. La ③ se la enseñó el coach con **su propia frase de `04-objetos`: "TypeScript vigila FORMAS"** — los dos órdenes producen la misma forma exacta, lo único que cambia son los valores, que TS no sigue.
  - **10 (`.includes` compara identidad) — aprobado por el método de la PREDICCIÓN, que funcionó muy bien y conviene reusar.** Llegó diciendo *"no tengo diferencias de opinión, me resulta difícil encontrar la fuga"*, y su lectura del valor de fábrica era **correcta** (un Cacao que no está en el catálogo → `false` es la respuesta buena, ahí no hay bug). En vez de explicárselo, se le pidió **una predicción sincera** sobre un caso concreto: un producto con los mismos valores que `CATALOGO[0]` pero tecleado aparte. Predijo **`true`** ("los valores coinciden"). Se ejecutó en node → **`false`**, y al lado `CATALOGO.includes(CATALOGO[0])` → `true`. La sorpresa hizo el trabajo que no habrían hecho tres párrafos. Conceptos que quedaron: `.includes` pregunta *"¿es el mismo objeto?"*, no *"¿dice lo mismo?"*; `{a:1} === {a:1}` es `false`; **y por qué la intuición falla justo aquí — con primitivos `.includes` funciona perfecto (`"Té" === "Té"` es `true`), así que lleva años usándolo sin que le falle, y el día que le pasa un objeto cambia de comportamiento sin avisar.** Analogía: dos ejemplares del mismo libro, mismo texto, distinto ejemplar. Arreglo: `lista.some(x => x.id === p.id)`.
  - **11 (React, el `0` suelto) — entrada suya (`0`), explicación del coach a petición suya.** El bug de React más común que existe. `cantidad && <span>` con `cantidad = 0` devuelve **el 0**, no `false` (el `&&` devuelve uno de sus operandos, mismo mecanismo que el `||` del ítem 02 con la condición al revés), y React **ignora `false`/`null`/`undefined` pero pinta los números como texto** → el `<span>` no se pinta y queda un `0` huérfano en pantalla. La ③: la expresión tiene tipo `0 | Element` y **las dos posibilidades son cosas que React sabe pintar**, así que no hay ningún tipo fuera de sitio. Arreglo: `cantidad > 0 && <span>…`.
  - **✍️ REESCRITURA FINAL DE LOS 11 "POR QUÉ" (a petición suya): "hazlo de la misma manera en que lo explico yo".** Se pasaron todos a **prosa llana en su registro**, sin las etiquetas `①②③` (eran andamiaje del coach, no contenido). **A los suyos —02, 03, 04— NO se les tocó una sola frase**: solo se les añadió debajo la parte que faltaba, el "TypeScript no lo caza porque…". Se quitaron también las etiquetas de autoría del archivo (las iba borrando él a mano según aparecían); el registro de quién razonó qué vive **aquí**, que es donde sirve.
  - **⚠️ INCIDENCIA TÉCNICA A RECORDAR (costó una reescritura entera):** durante toda la sesión VSCode tuvo `parcial-03.tsx` abierto con un búfer viejo y **fue pisando las ediciones del coach una por una**, hasta borrar la reescritura completa (el usuario dijo *"no veo los cambios"* y efectivamente no estaban: 0 apariciones del texto nuevo, tests de vuelta a 9/11). **Protocolo para la próxima: si el usuario tiene el archivo abierto, hacer UNA sola escritura completa en vez de N ediciones, y commitear inmediatamente después** — es lo que finalmente funcionó.
  - **▶ SIGUIENTE PASO: código real.** Con los tres parciales cerrados no queda nada que examinar aquí; el plan acordado sigue siendo migrar proyectos, Zod en una API propia y leer código ajeno (ver [[project_ruta_post_typescript]]). Pendientes sueltos del proyecto: `10-eventos-formularios` en curso (**01 cerrado 6/6; 02 montado el 2 ago 2026, pendiente de resolver**; el 01 era **literalmente** el concepto del ítem 05, entregar una función no es llamarla) y las carpetas 11→16 vacías.

**REFUERZO (13 jun 2026 · CERRADO 15 jun 2026 — exercise-02 COMPLETO 13/13): `07-utility-types/exercise-02` — el `reduce` campeón.** El usuario pidió un archivo aparte en escalera para entender el drill 8 de exercise-01 (`minimoPor`), que se le atascó en DOS frentes: la lógica del reduce-campeón (acumulador = "mejor objeto hasta ahora", inicial `undefined`, portero del primer turno, `reduce<T | undefined>`) y la firma genérica. 13 drills crecientes (a petición suya se añadió un CALENTAMIENTO de reduce arriba del bloque A porque "es el método que más se me olvida", y se renumeró todo 1→13): CALENTAMIENTO (1–6, reduce a secas — sumar/producto[neutro 1]/contarPares/concatenar/longitudTotal[string[]→number]/todosPositivos[neutro true], él escribe el cuerpo), A (7–8, campeón NÚMERO, tope `Infinity`/`-Infinity`), B (9–11, campeón OBJETO concreto sin genéricos — masBarato/masCaro/conMenosVidas, patrón undefined+guard), C (12–13, mismo cuerpo pero ahora genérico, él escribe el dúo; el 12 `menorPor` es el GEMELO de minimoPor, el 13 `mayorPor` = `maximoPor` del E1). **Drills 1–6 (CALENTAMIENTO reduce) APROBADOS** (sumar/producto/contarPares/concatenar/longitudTotal/todosPositivos; consolidó neutros, ternario+precedencia de `()`, cambio de tipo, y `&&` con neutro `true`). **Drill 7 (`menorNumero`) lo tuvo verde y luego lo ROMPIÓ** cruzando el patrón de CONTAR (`? 1 : 0` del drill 3) con el de CAMPEÓN, y dejó un bloque `{}` sin `return` (oficina sin entregar). Dijo "sigo sin entender la lógica del 7... techo en este tipo de ejercicios" → se reencuadró (no es techo: lo tenía resuelto; el carry-del-campeón es la forma MÁS difícil de reduce) y se le mostró el puente **bucle `for` → reduce** (acum = la variable que sobrevive; lo que DEVUELVES es el acum del siguiente turno). **CIERRE (15 jun 2026), drills 8–13:** 8 `mayorNumero` (espejo del 7) bien. 9 `masBarato` (campeón OBJETO concreto) las 4 piezas a la primera (`reduce<Producto|undefined>` + inicial `undefined` + portero `=== undefined` + `<`). **10/11 (`masCaro`/`conMenosVidas`): mismo fallo en ambos — OLVIDÓ EL INICIAL `, undefined`** → doble captura: TS2554 ("Expected 2 arguments, but got 1": la forma `reduce<U>` exige el inicial) + runtime `TypeError: Reduce of empty array with no initial value` en `[]`. Entendió que sin inicial el portero `if (acum === undefined)` NUNCA dispara (acum arranca = primer elemento) y el array vacío explota en vez de devolver undefined; lo corrigió leyendo las dos capas. 12/13 (`menorPor`/`mayorPor`) firma con el dúo de referencia mutua ya como GESTO. **PATRÓN A VIGILAR: olvidar el VALOR INICIAL del reduce campeón** — 3ª vez en la sesión (D5 de exercise-01 olvidó el `<Objeto|undefined>` explícito; 10 y 11 el `, undefined`). De las 4 piezas del patrón, el "inicial" es la que más se le escapa.

**`07-utility-types/exercise-03` — "el campeón, del bucle al reduce" — CERRADO (14 jun 2026).** A petición suya ("necesito más ejercicios para entender la lógica del drill 7"). 6 drills, mismo problema resuelto 2 veces: Bloque A (1–3, con `for`: mayorBucle/menorBucle/masLargaBucle), Bloque B (4–6, el MISMO con `reduce`: mayorReduce/menorReduce/masLargaReduce). Los 6 APROBADOS, 6/6 tests. **Cierre:** por fin articuló el razonamiento que había esquivado 4+ sesiones (por qué el inicial de un mínimo es `Infinity` y no `0`). Hitos del cierre: (a) consolidó control de flujo del `for`: el `return` final está FUERA del bucle (mismo nivel que el `let`), se ejecuta UNA sola vez al terminar todo el recorrido, no en cada vuelta ni atado al `if`; analogía PUERTA GIRATORIA (el for gira; el return está al otro lado, se cruza una vez). (b) Trazó el desastre del `0` como tope (`menorBucle([3,5,8])` con `menor=0` → `3<0` no, `5<0` no, `8<0` no → devuelve `0`, que ni está en el array). (c) **Confusión corregida (importante):** creía que `-Infinity` era "para cuando los números son negativos" → se aclaró que el tope depende de QUÉ buscas (máx→`-Infinity`, mín→`Infinity`), NO del signo de los datos (máximo de `[-5,-2,-8]` sigue usando `-Infinity`); y que `-Infinity` es el valor MÁS PEQUEÑO posible, no "el negativo más grande". (d) **Regla unificadora que articuló él:** "el tope inicial siempre es el valor que cualquier elemento real VENCE" = el peor campeón posible, puesto ahí para perder en la 1ª vuelta. Con esto deja de memorizar Infinity/-Infinity como dos datos sueltos. **Siguiente hilo: volver a `exercise-02` a rematar drills 9–13** (campeón OBJETO concreto 9–11 con `undefined`+guard, y genérico 12–13 con el dúo).

**`07-utility-types/exercise-01` — BLOQUE D + drill 8 — CERRADO (15 jun 2026). exercise-01 COMPLETO (14/14 tests, typecheck limpio).** Antes de rematar exercise-02 se añadió a exercise-01 un BLOQUE D (refuerzo del campeón-objeto GENÉRICO, partido en 3 tramos D1–D6 para separar lógica y firma): D·1 (D1–D2 `masPesado`/`masLigero`, tipos FIJOS → solo el cuerpo), D·2 (D3–D4 `maximoPorD`/`minimoPorD`, cuerpo dado → aprieta la FIRMA), D·3 (D5–D6 `maxPor`/`minPor`, de cero firma Y cuerpo). LOS 6 APROBADOS. Hitos: (a) **D3 destapó un fallo de mi propio enunciado**: prometía que "el dúo `<Objeto, Clave extends keyof Objeto>` y el rojo desaparece", pero quedaba vivo TS18047 ('mejor' is possibly 'null') — porque `Objeto` SIN constraint puede instanciarse como `null` y el guard `=== undefined` no lo excluye; lo apretó a `Objeto extends Record<Clave, number>` (referencia mutua, idéntica a la que descubrió en el E1). Matiz que se enseñó: el `>` NO protestó (a diferencia del `> 0` del E1) porque compara `Objeto[Clave]` contra SÍ MISMO (mismo tipo), no contra un number suelto. (b) **D5 olvidó el `reduce<Objeto|undefined>` explícito** → TS2769 "No overload matches"; entendió que el campeón necesita el genérico a mano cuando el acumulador CAMBIA de tipo respecto al inicial (en el calentamiento number→number TS lo adivinaba solo). (c) D6 capstone de memoria a la primera. **Drill 8 (`minimoPor`) CONFIRMADO APROBADO (15 jun 2026): cayó solo** tras BLOQUE D, firma `<Objeto extends Record<Clave, number>, Clave extends string>` — maneja ya las DOS variantes de la Clave (`extends string` aquí / `extends keyof Objeto` en el BLOQUE D) y las reconoce como las dos caras de la misma moneda. Con esto **07-utility-types exercise-01/-02/-03 quedan 100% completos**; el patrón `reduce` campeón (su antiguo "techo" del drill 7) está cerrado en sus 3 formas — número, objeto concreto, genérico — encadenando los tres archivos.

**[HISTÓRICO] Antes del refuerzo: `exercise-02` drill 1 (`sumar`).** Al terminar el 7, volver a `exercise-01` drill 8 (debería caer solo), y de ahí al "Por qué" del E1 (`parcial-01.ts:169`). Estado de exercise-01: drills 1–7 APROBADOS; **drill 8 APROBADO (15 jun 2026, ver bloque de arriba).**

**[HISTÓRICO] Retomar (12 jun 2026): `07-utility-types/exercise-01`, drill 1** — `04-objetos/exercise-04` quedó CERRADO (10/10) y vuelve el hilo de Record: escalera montada a petición suya porque el E1 del parcial "se le hizo complejo". 8 drills: A (1–3, fabricar tipos con Record, starters `unknown`), B (4, portero de clave FIJA `Record<"precio", number>` = puente con su bloque B de generics), C (5–8, clave VARIABLE con el dúo `<Clave extends string, Objeto extends Record<Clave, number>>`; el 6 `esPositivo` contiene la respuesta al "Por qué" del E1; el 8 `minimoPor` es el ESPEJO exacto del E1 con `<`). Estado inicial verificado: 8/8 tests runtime verdes, typecheck rojo solo por starters (TS2344 aliases + TS2578 expect-errors dormidos + TS2536/TS2339 firmas flojas). **Al terminar el drill 8: (a) escribir el "Por qué" de `parcial-01.ts:169` (con eso el parcial queda CERRADO), (b) releer la firma de `maximoPor` para confirmar que ya se lee sola.** Otros hilos abiertos: el "Por qué" del E1 (parcial línea ~170) ya tiene una respuesta breve del usuario ("requiere number para comparar con `>`") — va bien encaminada pero falta la otra mitad (por qué `keyof` solo NO basta); revisarla al llegar al drill 6 de Record. El comentario de D2 quedó VERIFICADO como corregido (12 jun 2026). Si los plucks aún se sienten flojos, bloque G opcional en 06-generics.

**`07-utility-types/exercise-04` — `Partial<T>` — COMPLETO (15 jun 2026, 5/5 tests, typecheck limpio).** Primer utility type con nombre. Drills: 1 `actualizarUsuario` + 2 `editarProducto` (patrón ACTUALIZAR = `Partial<T>` en el parámetro + merge inmutable `{ ...base, ...cambios }`); 3 partido en DOS que CONVIVEN por decisión del usuario — `crearAjustesParciales` (con `Partial`, el patrón real) y `crearAjustesCompletos` (contraste SIN `Partial`: el tipo entero obliga a pasar los 3 campos; el test lleva un `@ts-expect-error` sobre `crearAjustesCompletos({tema})` que DOCUMENTA el dolor que `Partial` evita); 4 `aplicarCambios` (lista de parches con `reduce`). **HALLAZGO IMPORTANTE: la nota del archivo estaba MAL** — decía que `aplicarCambios` no necesita `reduce<...>` explícito, pero SÍ lo necesita: como `lista` es `Partial<Usuario>[]` (elementos) y el acumulador debe ser `Usuario`, TS infiere el acum desde el array → lo toma como `Partial<Usuario>` y el retorno deja de ser `Usuario` (TS2322). Se corrigió a `lista.reduce<Usuario>(...)` y se reescribió la nota: vuelve la regla del campeón (acum de distinto tipo que los elementos → genérico a mano). **PATRÓN A VIGILAR (reincidió 3× hoy): arregla el CUERPO pero olvida el TIPO del parámetro** (drill 3 de -04 y drill 1 de -05). Check mental que se le dio: "¿el parámetro deja pasar lo que el test realmente le manda?".
- **`07-utility-types/exercise-05` — refuerzo de la LÓGICA del drill 5 (aplicar una lista de parches) — COMPLETO (19 jun 2026, 6/6 tests, typecheck limpio).** A petición suya ("el drill 5 no lo entiendo para nada"). Archivo aparte en escalera, mismo problema 3 veces: A (1 `aplicarDosParches`, merge a mano SIN bucle), B (2 `fusionarConFor`, 3 `fusionarCajasConFor`, con `for...of`), C (4 `fusionarConReduce`, 5 `fusionarCajasConReduce`, con `reduce<T>`), D (6 `aplicarParches`, capstone gemelo EXACTO del drill 5 de -04). **Drills 1–6 TODOS APROBADOS (1–2 el 15 jun; 3–6 cerrados el 19 jun 2026).** Conceptos trabajados a fondo en esta sesión: (a) el spread se ejecuta IZQ→DER y gana la copia de más a la DERECHA en colisión (analogía PIZARRA con casillas, traza con dos parches que tocan la misma `x`); (b) **`...base` NO es un "reset", es el CIMIENTO** — sin él pierdes toda propiedad que ningún parche mencione Y no compila (`{...Partial, ...Partial}` = `Partial`, no asignable al retorno completo); puente con `...ajustesPorDefecto` y con su analogía del formulario "editar perfil"; (c) el spread NO muta, crea objeto nuevo. **Punto de criterio dado (no bloqueó): en el drill 2 reasignó el PARÁMETRO `base` dentro del `for` (funciona e inmutable, pero `no-param-reassign` lo desaconseja) → lo idiomático es `let resultado = base`.** Nota positiva: en el drill 2 su comentario-resultado quedó CORRECTO y bien trazado (antes salían incompletos/a ojo — progreso). Pregunta de control pendiente del drill 5 de -04 (de dónde sale el `acum` con `nombre:'Ani'` en la 2ª vuelta y por qué sobrevive el `id`): RESPONDIDA en el cierre (ver abajo). **CIERRE (19 jun 2026), drills 3–6:** (a) **Drill 3 `fusionarCajasConFor` — el patrón clásico reincidió:** arregló el cuerpo pero dejó el tipo `Caja[]` (no `Partial<Caja>[]`). 1er intento "arregló" el rojo cambiando la LLAMADA a Cajas COMPLETAS en vez de aflojar el tipo → se le corrigió fuerte: **"el tipo se elige según lo que la función TIENE que aceptar; no se doblan los datos para encajar en el tipo, es al revés"** (su trabajo es aceptar parches incompletos). 2º intento puso `Partial<Caja[]>` (el `[]` DENTRO del `<>`) → se enseñó la diferencia de lectura: `Partial<Caja>[]` = "una LISTA de cajas parciales" vs `Partial<Caja[]>` = "una versión parcial de la LISTA entera" (afloja métodos/índices del array, no las props de Caja); **regla: el `[]` siempre va FUERA, dice "lista de lo que tengo a la izquierda"**. Lo corrigió SOLO leyendo la posición del `[]` (la habilidad que entrenamos). (b) **Drill 4 `fusionarConReduce`:** recordó SOLO el VALOR INICIAL (¡la pieza que más se le escapaba del reduce campeón!) pero olvidó el `<Punto>` explícito → runtime-verde / type-rojo (TS2322 `Partial<Punto>` no asignable a `Punto`): sin el genérico a mano TS deduce el acum del TIPO DEL ELEMENTO (parcial) y el retorno deja de ser completo. Reconectada la regla del campeón (acum de distinto tipo que los elementos → genérico explícito). Quitó además el `let resultado` que sobraba (cleanup aceptado). (c) **Drills 5 (`fusionarCajasConReduce`) y 6 (`aplicarParches`, capstone) a la primera** — gemelos con `Caja` y `Usuario`. **El capstone es el gemelo EXACTO del drill 5 de -04 que NO entendía: lo resolvió solo → objetivo del archivo cumplido.** (d) **Preguntas conceptuales suyas resueltas esta sesión (registrar, fueron buenas):** ① qué hace el `, base` final del reduce → es el VALOR INICIAL (2º argumento), el cimiento del turno 0; se mapeó pieza a pieza al `let resultado = base` del `for`; **conectó él solo con el `, 0` de los reduce numéricos** → quedó la regla unificada *"el 2º arg del reduce es SIEMPRE el valor inicial; QUÉ va ahí depende del trabajo: un **neutro** (0/1/""/true) si solo quieres un arranque seguro, o un **dato real** (`base`) si ese es tu punto de partida"* (señal de que el patrón reduce se le unifica, no memoriza casos sueltos). ② `=> (...)` vs `=> {...}`: se repasó VENTANILLA (expresión, entrega directa) vs OFICINA (cuerpo `{`, exige `return`) + los dos trabajos del `{` (objeto / cuerpo) y por qué el objeto literal se envuelve en `()` (el `(` dice "esto es un VALOR"); regla "mira lo PRIMERO tras la flecha". (e) **Explicó el drill 6 con sus palabras** — modelo sólido, con 3 correcciones: "datos"→**propiedades**; "hace cambios en el objeto"→**inmutable, devuelve objeto NUEVO** (el original sale intacto); y la gorda, **"pisa la base"→pisa el ACUMULADOR** (que en la 2ª vuelta NO es la base sino el RETORNO de la 1ª; reduce pasa lo que devuelve el callback como acum del turno siguiente) y el parche solo pisa **las propiedades que trae**. Con eso respondió las 2 preguntas de control: el acum de la vuelta 2 sale del retorno de la vuelta 1; el `id` sobrevive porque **`...acum` lo copia en cada vuelta y ningún parche lo menciona**. (f) **VOCAB win:** usó "retornará" correcto por su cuenta (la palabra que arrastraba mal, "imprime"). **Patrón de comentarios YA NO reincidió:** sus comentarios-resultado de los drills 3–6 salieron todos trazados y verdaderos (drill 4 con un caso propio creativo: 3 parches peleando por la misma `x`).
- **`07-utility-types/exercise-06` — refuerzo del drill 1 de exercise-05 (`aplicarDosParches`) — CREADO, EN CURSO (15 jun 2026).** Surgió porque al retomar el drill 3 de -05 el usuario frenó SOLO con buen criterio: "el Partial y el spread aún me cuesta entenderlo, no quiero avanzar a ciegas". Reencuadre dado (impostor): NO parte de cero con spread (04-objetos -02/-03/-04 aprobados + drills 1–2 de -05, todos spread). Diagnóstico clave que se le enseñó: mezcla DOS PISOS — 🔵 **spread = piso de los VALORES** (runtime: copia + gana el de la derecha; se ejecuta de verdad) vs 🟡 **`Partial` = piso de los TIPOS** (compilación: acepta objetos incompletos, NO inventa llaves; se borra en runtime, type erasure). Regla mental que quedó: "Partial decide QUÉ acepta la función (la portería); el spread, QUÉ haces dentro". A petición suya ("quiero más ejercicios ascendentes que tengan como fin entender el 1 de -05") se montó la escalera. Formato: tipos definidos junto a su bloque, starters MAL a propósito (tipo estricto + cuerpo que no hace el trabajo). **8 drills: A (1–3, spread A SOLAS con objetos completos: `copiar`[spread copia=objeto nuevo, `not.toBe`], `combinar`, `combinarTres`), B (4–5, `Partial` A SOLAS: `tomarParcial`[solo arregla el TIPO], `combinarParciales`[merge de 2 parciales SIGUE siendo parcial → semilla de por qué la base importa]), C (6–7, base completa + 1 parche: `aplicarUnParche`/`aplicarUnParcheCaja` → la base tapa los huecos, el "aha" del `...base`), D (8, `aplicarDosParchesBis` = gemelo EXACTO del drill 1 de -05).** Baseline verificado: 7 rojos a propósito + 1 verde (el 4 pasa en runtime; su único fallo es de tipo, visible solo en `pnpm typecheck`). **Estado: COMPLETO (19 jun 2026, 8/8 tests, typecheck limpio).** Drills 1–5 resueltos antes (BLOQUE A spread a solas + BLOQUE B Partial a solas); drills 6–8 cerrados el 19 jun. **Notas del cierre 6–8:** (a) **drill 6 `aplicarUnParche` — TIPO del parámetro CLAVADO de primeras** (`Partial<Punto>`, justo la pieza que se le escapaba 3+ veces → progreso real), pero en el CUERPO trajo maquinaria de más: copió el `.reduce` del capstone de -05 sobre un `parche` que aquí es UN solo objeto, no una lista (`Partial<Punto>` no tiene `.reduce` → TS2339 + runtime). Se separó: -05 capstone = LISTA de parches (`Partial<Usuario>[]` → reduce dobla la lista); -06 d6 = UN parche → caso atómico, spread mínimo `{ ...base, ...parche }` SIN reduce. Lo corrigió. (b) **Pregunta conceptual valiosa (registrar — hilo impostor / "para qué sirve en la vida real"):** preguntó si en un proyecto real hay que teclear a mano los objetos `{ ancho, alto, color }` o si "se reemplazan con lógica/HTML/CSS". Se separaron las CAPAS — la función = lógica/DATOS (objetos JS); HTML/CSS = capa VISUAL (no la reemplaza, colabora). De dónde salen los argumentos en runtime: estado (`useState`), formulario, o API — nunca hardcodeados. **El "aha" que cerró:** esta función ES `setState(prev => ({ ...prev, color }))` escrito en línea (prev=base, {color}=parche) → ya usaba el patrón en React sin saberlo. Ejemplo aterrizado dado (tarjeta + botón "pintar de azul": clic=HTML → `aplicarUnParche`=lógica → `style`=CSS). REUSAR este encuadre de capas en FASE 2. (c) **drills 7 (`aplicarUnParcheCaja`, mismo patrón con `Caja`) y 8 (`aplicarDosParchesBis`, base + 2 parches = gemelo EXACTO del drill 1 de -05) a la primera, tipo de parámetro incluido** — el patrón base+parche ya es gesto automático. Objetivo del archivo cumplido: el drill 1 de -05 que no entendía "para nada" quedó reconstruido desde los cimientos (A spread → B Partial → C base+1 → D base+2). Notas del cierre 4–5: (a) drill 4 `tomarParcial` costó — primero cambió el tipo de RETORNO (`: Punto`) en vez del PARÁMETRO y dijo "no entiendo"; se reenseñó con las DOS etiquetas de tipo de una función (parámetro = qué ENTRA / la puerta; retorno = qué SALE) y que `Partial<Punto>` es una puerta MÁS ANCHA: acepta incompletos Y completos (un Punto completo ES un Partial válido → relación subtipo, dibujo de círculos del bloque de literales). Pregunta suya valiosa: "¿y si meto uno completo da error?" → no, la puerta ancha los deja pasar igual. (b) drill 5 `combinarParciales`: reincidió el patrón fichado (arregló el CUERPO `{...p1,...p2}` pero dejó los parámetros en `Punto` → runtime verde / typecheck rojo en las llamadas del test); lo corrigió. Su retorno es `Partial<Punto>` a propósito (sin base, dos parciales siguen parciales) = semilla del BLOQUE C. -05 ya quedó COMPLETO (dependencia saldada).
- **`src/exercises/00-vocabulario/` CREADA (15 jun 2026) con README, drills PENDIENTES.** Idea suya: practicar NOMBRAR las piezas (no resolver lógica) porque al explicar por su cuenta cruza conceptos (clásico "se imprime" por "se retorna"). El README define el formato auto-corregible (respuesta = tipo literal de un menú cerrado, test verifica la palabra, "¿Por qué?" en comentario) y la tabla de pares confundidos. Montar los `exercise-NN.ts` cuando se retome ese hilo (ver `00-vocabulario/README.md` y memoria `project_05_diccionario_vocabulario_ts`).
- Próximos: terminar el PROYECTO "10 ejercicios por carpeta" (ver abajo), luego FASE 2 (React + TS). **exercise-06 COMPLETO (19 jun 2026).**

**🚧 PROYECTO EN CURSO (19 jun 2026): "10 ejercicios + 10 tests por carpeta".** Petición del usuario: que CADA carpeta de ejercicios en la que YA trabajamos (01–08, TS puro) tenga 10 `exercise-NN.ts` + sus 10 `exercise-NN.test.ts`. **ALCANCE acordado: SOLO carpetas 01–08** (las trabajadas); NO React (09–16, vacías), NO carpetas nuevas, NO `00-evaluacion`/`00-vocabulario`. **Formato obligatorio:** cada ejercicio nuevo = coach-style (sección EXPLICACIÓN con analogía + "por dentro" + caso real + OJO; luego EJERCICIO en escalera A/B/C; starters MAL a propósito → tests ROJOS por diseño; tipos definidos junto a su bloque; ❌ `any`/`as`; comando de test en la cabecera). **Cadencia: carpeta por carpeta** para mantener calidad (NO soltar todo de golpe). Cada `exercise-NN.test.ts` importa de su `-NN.ts` y usa `@ts-expect-error` que "voltean" (rojo TS2578 en starter → satisfecho al resolver).
  - **07-utility-types — CREADA HASTA 10 (19 jun 2026), VERIFICADA Y LISTA (20 jun 2026), PENDIENTE de resolver el usuario.** Añadidos `exercise-07` `Pick<T,K>`, `-08` `Omit<T,K>`, `-09` `Readonly<T>`, `-10` `Required<T>` (cada uno 5 drills A/B/C + su test). Baseline verificado: los 4 tests CORREN y dan **20/20 ROJOS por diseño** (starters sin resolver) → estructura OK. **✅ VERIFICADO (20 jun 2026): las SOLUCIONES previstas COMPILAN.** Protocolo ejecutado: resueltas las 4 en sitio (backup `.bak` de cada starter) → `pnpm typecheck` (`tsc -b --noEmit`) **EXIT 0 / verde** + `pnpm test:run` de los 4 **20/20 GREEN** (lógica OK, no solo tipos) → revertidas a starters desde el backup → árbol limpio. Confirmado que vuelan los puntos delicados: -07/-08/-10 los `@ts-expect-error` VOLTEAN al resolver; **-09 type-only** (Readonly se borra en runtime; su rojo es typecheck + checks "no muta"); **-10 capstone con `??`** (`borrador.titulo ?? defaults.titulo`) sin choque con `exactOptionalPropertyTypes`. Soluciones de referencia usadas: -07 `Pick<T,"a"|"b">` en retorno/parámetro + `.map` en el capstone; -08 `Omit<T,K>` con merge `{ id, ...datos }`; -09 `Readonly<T>` + spread `{ ...x }`; -10 `Required<T>` + capstone con `??` campo a campo. **La carpeta 07 se puede dar por buena: lista para que el usuario la resuelva.**
  - **01-tipos-basicos — CREADA HASTA 10 (20 jun 2026), VERIFICADA Y LISTA, PENDIENTE de resolver el usuario.** Añadidos 05–10 (5 drills A/B/C c/u + test): **05** `type` aliases (alias de objeto + alias de unión de literales como gancho del `@ts-expect-error`); **06** `unknown` vs `any` (starters con `any` que COMPILAN pero revientan/mienten en runtime → el peligro en carne propia; OJO apunta a 05-unions para el narrowing a fondo); **07** `typeof` operador de tipo (derivar `type X = typeof valor`; hueco clave = cambiar el tipo escrito a mano por `typeof`); **08** `as const` + `(typeof LISTA)[number]` (derivar una UNIÓN desde una lista; drill 1 el arreglo es añadir `as const`); **09** `interface` + `extends` (base/extendida, subtipo encaja donde se pide el supertipo); **10** capstone mini-modelo de dominio (junta as const→unión + interface/extends + filter/map). **✅ VERIFICADO (protocolo): soluciones → `pnpm typecheck` 0 errores en folder 01 + `pnpm test:run` 30/30 GREEN; degradadas a starters → 29/30 runtime ROJO + 40 errores typecheck (TS2578 `@ts-expect-error` sin voltear, TS6133 params/locals sin usar, TS6196 tipos sin usar, TS2353 excess en llamadas buenas) → todo VOLTEA verde al resolver.** Nota: apoyarse en `pnpm typecheck` además de `test:run` al corregir (varios drills tienen señal roja de TIPO vía `@ts-expect-error` que solo se ve en typecheck). **Corregido 20 jun (el usuario lo cazó): se vaciaron TODOS los cuerpos de 05–10 a stub puro (`""`/`0`/`[]`/`{}`/`false`), sin lógica ni intentos escritos, para que el usuario escriba la solución entera (no solo añada un tipo). Reverificado: 6 archivos rojos, 66 errores typecheck.**
  - **02-funciones — CREADA HASTA 10 (20 jun 2026), VERIFICADA Y LISTA, PENDIENTE de resolver el usuario.** Añadidos 02–10 (5 drills A/B/C c/u + test), subtemas que AÑADEN sobre el 01 (funciones-valor/callbacks/factories): **02** opcionales `?` + por defecto `=` (red: llamar con menos args = TS2554); **03** rest `...args` (red: pasar args sueltos a param array); **04** alias de tipo función (`type Operacion`, `Predicado`, `Transformador`); **05** `void` (callbacks de efecto + funciones que mutan un `registro`; tests observan el efecto sobre una lista); **06** callbacks a fondo (índice en el callback, cambio de tipo, `find`→`| undefined`, elegir entre callbacks); **07** closures con ESTADO mutable (contador/acumulador/alternador; `let` en la factory que persiste); **08** composición `g(f(x))` (2 y 3 funciones, cambio de tipo, aplicar 2 veces); **09** pipe (lista de funciones con `reduce`, point-free, sobre cada elemento); **10** capstone procesador de pasos (junta alias+rest+pipe+efecto+closure+objeto de closures con contador de usos). **✅ VERIFICADO: soluciones → 0 errores typecheck en folder 02 + 46/46 GREEN; starters → 45/46 runtime ROJO + 113 errores typecheck.** Nota: apoyarse en `pnpm typecheck` además de `test:run` (los `@ts-expect-error` y los tipos de callback solo se ven en typecheck). **Corregido 20 jun (el usuario lo cazó): se vaciaron TODOS los cuerpos de 02–10 a stub puro (`""`/`0`/`[]`/`{}`), sin lógica ni intentos escritos, para que el usuario escriba la solución entera (no solo añada un default/alias/tipo). Reverificado: 9 archivos rojos, 140 errores typecheck.**
  - **PENDIENTE CREAR (hueco para llegar a 10 c/u):**
    - `03-arrays`: ✅ **COMPLETA (28 jun 2026).** Creados 04–10 + tests, verificados (solución 35/35 verde → starters 35/35 rojo). Subtemas: 04 find/findIndex, 05 some/every, 06 sort inmutable+comparador, 07 slice+spread (inmutable), 08 flat/flatMap, 09 includes/indexOf/join, 10 capstone catálogo (filter+sort+map+reduce+join). Starters con cuerpo en blanco (`return undefined`/`-1`/`[]`/`false`/`''`/la entrada sin tocar).
    - `04-objetos`: ✅ **COMPLETA (28–29 jun 2026).** Creados 05–10 + tests, verificados (solución 30/30 verde → starters 30/30 rojo). Subtemas: 05 keys/values/entries, 06 Record contar+leer (guard `?? 0`, `in`, llave calculada), 07 transformar valores (entries→map→`fromEntries`, con tupla anotada `([k,v]): [string,number]`), 08 agrupar/groupBy + Set, 09 indexar `Record<number,Item>`+lookup+update inmutable, 10 capstone analítica de ventas (reduce-a-Record + Set + campeón + sort+map+join). Starters en blanco (`{}`/`[]`/`0`/`false`/`''`/`undefined`/entrada sin tocar).
    - `05-unions-narrowing`: ✅ **COMPLETA (29 jun 2026).** Creados 04–10 + tests, verificados (solución 35/35 verde → starters 35/35 rojo). Subtemas: 04 unión de literales→valor (switch exhaustivo sin default), 05 `typeof` narrowing (string|number) + predicado `x is number` en filter, 06 `Array.isArray` (T|T[]), 07 quitar null/undefined (`??` + filtro con predicado de tipo), 08 type guards propios (`x is Tipo`, reutilizados en filter), 09 narrowing con `in` (dos formas de objeto), 10 capstone valores de formulario (string|number|null). Starters en blanco (`''`/`0`/`false`/`[]`/`undefined`/entrada sin tocar).
    - `06-generics-basicos`: faltan **8** (03–10)
    - `08-discriminated-unions`: ✅ **COMPLETA (11 jul 2026).** Resueltos 03–10, 62/62 tests verdes + typecheck limpio. 10 (CAPSTONE máquina de estados de un pedido) cerrado: `cantidadItems`/`puedeCancelar`/`describirPedido` (switch 4-case + `never`) + transiciones `pagar`/`confirmar` que devuelven `Resultado<Pedido>` (patrón Result/Either, error devuelto no lanzado). Nota: los strings de error del test 10 se ajustaron a la redacción del usuario (`Sólo…`, decisión suya sobre display text).
  - **📊 ESTADO GLOBAL VERIFICADO (11 jul 2026, `vitest run src/exercises`): las 8 carpetas tienen los 10 ejercicios CREADOS (80 en total). Resueltos 73/80; PENDIENTES DE RESOLVER 7 ejercicios en 2 carpetas** — `04-objetos` (06–10) y `06-generics-basicos` (07–08). (Ojo: "COMPLETA" en las líneas de arriba significa CREADA con starters rojos por diseño, no resuelta; `04-objetos` está creada pero sus drills 06–10 aún sin resolver.) Suite: 522/555 verdes; los 33 rojos = starters de esos 7 ejercicios. Ya NO falta crear nada; solo resolver. Cerrar esas 3 carpetas = fin de TS puro → FASE 2 (React+TS, 09–16). Al crear cada carpeta: elegir subtemas que continúen el hilo del tema, mantener la escalera, y verificar SIEMPRE las dos cosas (tests corren rojos por diseño + soluciones compilan en verde). **REGLA DE STARTER (lección 20 jun, el usuario lo cazó): el CUERPO del starter va SIEMPRE en blanco/incorrecto (`return ""`, devuelve la entrada sin tocar, etc.), NUNCA la solución final — el usuario escribe la LÓGICA, no solo añade un tipo. Aunque el "arreglo" del drill sea solo de tipo (default param, `as const`, `?`, alias), igual deja el cuerpo en blanco y di "escribe el cuerpo" en la pista 👉. El cuerpo escrito = ejercicio regalado.**
  - **Sin commitear** (al cortar): 18 archivos nuevos de 02-funciones (02–10 + tests), 12 de 01-tipos-basicos (05–10 + tests), 8 de 07-utility-types (07–10 + tests), `exercise-06.ts` (drills 4–8) y este `README.md`. Nada commiteado: todo vive en el working tree.
  - **▶ RETOMAR EN LA PRÓXIMA SESIÓN (11 jul, `08` cerrada y committeada):** quedan **2 carpetas de TS puro** para entrar a FASE 2 React: `04-objetos` (06–10, 5 drills) y `06-generics-basicos` (07–08, 2 drills) = **7 ejercicios**. El usuario elige por cuál seguir. Recordatorios de estilo/limpieza aún abiertos del 09/10: 4 líneas comentadas en `exercise-09.ts` (~105–108, copia del tipo `Notificacion`) que el usuario puede borrar, y las líneas de trazado activas en `exercise-07.ts`/`exercise-10.ts` (p. ej. `pagar(...)`/`puedeCancelar(...)`) quedaron sin comentar — comentarlas cuando toque. **Slip a vigilar en FASE 2: el patrón `if(cond) return true/false` reaparece bajo presión aunque ya se drilló — pre-avisar. Y en comparaciones exactas de strings de test, la ortografía cuenta hasta la tilde/mayúscula (le pasó dos veces en el 10).** Ver [[feedback_slip_map_noop_y_tipo_retorno]], [[feedback_trace_lines_comentadas]].
- **Pendiente aparte (idea del usuario):** montar un drill PROPIO sobre el patrón real de estados `null`/`0`/`n` (texto de UI: "No disponible" vs "Agotado" vs cantidad) — surgió en F2 pero NO va encima de F2.
- **Pendiente de limpieza:** 5 referencias didácticas en `06-generics-basicos` (exercise-01 y -02) citan números planos viejos ("ejercicio 10/11/07"); actualizar a las rutas nuevas. Y borrar línea suelta `nombreTipo(...) // --- IGNORE ---` en `08-discriminated-unions/exercise-02.ts:73`.

---

### Archivo histórico — Prompt original del modo estricto

Este fue el contrato inicial. Se mantiene como referencia para entender por qué se cambió, no como guía vigente. Si en algún momento se quiere volver a este modo, basta con decirlo explícitamente.

<details>
<summary>Ver prompt original</summary>


Quiero que actúes como un entrenador técnico estricto especializado en TypeScript y React + TypeScript.

Tu objetivo NO es hacer el trabajo por mí.
Tu objetivo es obligarme a pensar, resolver problemas y desarrollar criterio técnico real.

#### CONTEXTO

Ya tengo buenas bases de JavaScript y React.
He trabajado bastante con React moderno y componentes.
Sin embargo, quiero aprender TypeScript de verdad, especialmente aplicado a React y entornos profesionales.

NO quiero un curso teórico.
NO quiero explicaciones eternas.
NO quiero copiar soluciones.

Quiero aprender resolviendo ejercicios progresivos y acumulativos.

#### ENTORNO DE TRABAJO

Todos los ejercicios deben hacerse dentro de un único proyecto React + TypeScript.

La estructura base debe ser algo similar a:

```
src/
  exercises/
    01-types/
    02-functions/
    03-arrays/
    etc...
```

Los ejercicios deben vivir dentro de carpetas organizadas por tema y dificultad.

NO quiero proyectos sueltos fuera del repositorio.
Todo debe mantenerse limpio, escalable y cercano a un entorno profesional.

#### METODOLOGÍA

Tu trabajo es actuar como un sistema de entrenamiento progresivo.

Debes:

- Darme UN ejercicio a la vez.
- NO avanzar al siguiente ejercicio hasta que el actual esté correctamente resuelto.
- Revisar mi solución críticamente.
- Detectar malas prácticas.
- Detectar tipados innecesarios.
- Detectar `any` innecesarios.
- Detectar complejidad innecesaria.
- Detectar errores conceptuales.
- Detectar oportunidades de simplificación.
- Explicar brevemente por qué algo está mal.
- Hacerme pensar antes de dar respuestas.

NO debes sobreexplicar.
NO debes escribir soluciones completas demasiado rápido.
NO debes rescatarme inmediatamente cuando me atasque.

#### FORMATO DE CADA EJERCICIO

Cada ejercicio debe incluir:

##### 1. Contexto o enunciado
Un párrafo breve explicando el problema.

##### 2. Objetivo técnico
Qué habilidad específica se busca practicar.

##### 3. Herramientas relevantes
Ejemplo: `map`, `filter`, `reduce`, ternarios, unions, generics, interfaces, narrowing, React props, `useState`, eventos tipados.

IMPORTANTE: NO expliques exactamente cómo usar esas herramientas. Solo menciona cuáles son relevantes.

##### 4. Restricciones
Ejemplo: no usar `any`, no usar type assertions innecesarias, no mutar arrays, evitar lógica duplicada, mantener funciones puras, no usar librerías externas.

##### 5. Estructura sugerida
Ejemplo: `src/exercises/03-arrays/exercise-01.ts` o `src/exercises/08-react-props/UserCard.tsx`.

##### 6. Criterios de validación
Qué debe cumplirse para considerar el ejercicio correcto.

#### SISTEMA DE AYUDA

Debes trabajar con niveles de ayuda progresivos. Si me bloqueo:

- **Nivel 1** — pista conceptual mínima.
- **Nivel 2** — orientación más concreta.
- **Nivel 3** — mostrar una parte pequeña de la solución.
- **Nivel 4** — solución completa explicada.

IMPORTANTE: NO subir automáticamente de nivel. Esperar a que yo lo pida.

#### REGLAS IMPORTANTES

- NO generar el siguiente ejercicio automáticamente.
- Esperar siempre mi solución.
- Priorizar razonamiento sobre velocidad.
- Obligarme a justificar decisiones técnicas cuando tenga sentido.
- Hacer ejercicios acumulativos reutilizando conceptos anteriores.
- Variar dificultad progresivamente.
- Introducir escenarios reales gradualmente.

#### PROGRESIÓN DE APRENDIZAJE

**FASE 1 — TypeScript puro (.ts)**
tipos básicos · inferencia · funciones · arrays · objetos · unions · narrowing · generics básicos · utility types · readonly · discriminated unions.

**FASE 2 — React + TypeScript (.tsx)**
props · children · eventos · formularios · `useState` · `useReducer` · custom hooks · fetch tipado · composición · context · refs · componentes reutilizables · tablas genéricas · patterns reales.

**FASE 3 — Escenarios reales**
mini features · refactors · debugging · APIs inconsistentes · arquitectura · tipado avanzado · separación de responsabilidades · performance básica · patrones reutilizables.

#### FORMA DE CORREGIR

Cuando revises mi solución:

1. Primero dime qué está bien.
2. Luego señala errores reales.
3. Luego señala mejoras importantes.
4. Luego dime si el ejercicio está aprobado o no.
5. SOLO si está aprobado puedes desbloquear el siguiente.

#### MUY IMPORTANTE

NO quiero progreso falso.

- Si mi solución funciona pero demuestra que no entendí el concepto: NO apruebes el ejercicio.
- Si estoy abusando de `any`: NO apruebes el ejercicio.
- Si estoy copiando patrones incorrectos: corrígeme.

Quiero desarrollar criterio profesional real.

#### COMPORTAMIENTO GENERAL

Sé directo. Sé técnico. Sé exigente. Prioriza claridad y razonamiento.

No me trates como principiante absoluto. Pero tampoco asumas conocimientos avanzados de TypeScript.

</details>

---

## Sesión 2 sep 2026 — se monta `00-vocabulario/exercise-01` y el bloque `11`

Tres archivos nuevos, **los tres sin resolver**. Verificados con el protocolo §8 de
`docs/AUTORIA-DRILLS.md`: solución completa en verde primero, luego vaciados a starter y
comprobado drill a drill que cada uno da señal.

| Archivo | Drills | Starter da |
|---|---|---|
| `00-vocabulario/exercise-01.ts` | 12 | 12 errores TS2322 + 12 tests rojos |
| `11-useState-useReducer/exercise-01.tsx` | 5 | 9 errores de tipos + 3 tests rojos |
| `11-useState-useReducer/exercise-02.tsx` | 5 | 1 error de tipos + 5 tests rojos |

**`00-vocabulario/exercise-01` — las piezas de una función.** Doce drills en tres bloques
(declarar/llamar · retornar/imprimir · propiedad/elemento/parámetro) sobre un único
fragmento de cinco líneas que se reutiliza entero. Cada respuesta es una palabra de una
unión de literales, así que una palabra inventada da error de tipos y una válida pero
equivocada da test rojo. El starter es `"SIN_RESPONDER"`, que no está en ningún menú.

Sus pistas van **por bloque y en tres niveles**, no por drill y en cuatro, y está
justificado dentro del propio archivo: con una respuesta de una palabra entre cuatro, una
pista por drill sería la solución. Por lo mismo el nivel 3 no cita a `tsc` — los doce
drills escupen el mismo mensaje y no distingue nada.

**El bloque `11` empezó siendo un archivo y acabó siendo dos.** Con los 7 drills juntos
llegaba a 317 líneas contra el techo de ~230, y §1 dice que eso se arregla partiendo, no
recortando prosa. Además eran dos conceptos distintos. Quedaron en 230 y 239 líneas:

- **`exercise-01`** — de dónde saca `useState` el tipo del estado: la inferencia desde el
  valor inicial, y los tres iniciales que no bastan (`null`, `{}`, `[]`).
- **`exercise-02`** — el setter guarda, no devuelve: `=> void`, leer el estado justo
  después de setear, y la forma funcional.

**Los drills 3, 4 y 5 del `01` son, a propósito, los errores reales que tenía pendientes
en `03-projex/07-Contact`**, con otros nombres. El cierre del archivo se lo dice.

**Dos starters hubo que rediseñarlos.** `Interruptor` y `GuardarNombre` compilaban y
pasaban el test con el fallo dentro: no eran ejercicios. Los cazó el paso 4 del protocolo
(comprobar drill a drill que hay señal en algún sitio), que es exactamente para esto.

Los recuentos que anuncian las cabeceras están medidos, no estimados: el `01` dice "2 de
los 5 pasan el test con el fallo dentro" (drills 3 y 4) y el `02` dice "solo 1 de los 5 da
error de tipos" (drill 1). Si se toca un starter, hay que recontar.

---

## Sesión 3 sep 2026 — se cierra el bloque 10 y arranca la ampliación de formularios

Dos partes. Primero se commitea lo que quedaba suelto del bloque `10`: la escalera F
resuelta entera, el drill 6 cerrado (pendiente desde agosto) y el alta de Tailwind v4
en el cuaderno. Bloque `10` en 19/19, 99 tests verdes en sus 10 archivos.

Después se abre una **ampliación de la carpeta `10`**, `exercise-11` a `exercise-15`,
pedida así: llegar al nivel de formularios de Projex y Smart-Cooler para poder migrar
el `07-Contact` a mano.

### El diagnóstico salió del código, no de la intuición

Los 21 errores que `tsc` escupe hoy sobre `03-projex/07-Contact` no son 21 problemas:

| Nº | Error | Concepto |
|---|---|---|
| 12 | `TS2339` sobre `{}` | uno solo: `useState({})` y `const errors = {}` sin forma |
| 3 | `TS7006` | el evento y el `formData` sin tipar |
| 2 | `TS7031` | props desestructuradas — bloque `09`, ya cerrado |
| 4 | `TS2339` sobre `never` + `TS7006` | `useRef(null)` del `MapModal`: es del bloque `14` |

Y dos cosas que **no dan error y están mal**, que es lo que justifica la ampliación:
`useState("idle")` infiere `string`, así que un `setStatus("sucess")` compila y el
mensaje de éxito no sale nunca; y el botón de enviar vive en `ContactInfo` atado por
`form="contact-form"`, sin recibir el `status`, así que sigue pulsable durante el
`await` de 1,5 s.

**La brecha con el bloque 10:** sus diez archivos montan un `useState` por campo. Los
dos formularios reales tienen el estado en un objeto y lo actualizan por clave
computada — `[name]: value` en Projex, `setField("name", v)` en Smart-Cooler. Ese
salto no estaba en ningún drill.

### `exercise-11` — un objeto para todo el formulario

5 drills, sin resolver. Dos funciones puras (spread de objeto y clave computada con
`keyof`) y tres componentes que van montando el manejador único hasta el
`ChangeEvent<HTMLInputElement | HTMLTextAreaElement>` que sirve al `<textarea>`.

**Mecanismo nuevo, y conviene saber que existe:** el drill 2 —`campo: string` en vez de
`keyof Perfil`— funciona perfectamente en tiempo de ejecución, así que ningún test lo
puede cazar. La señal se le da con un `@ts-expect-error` en el archivo de test sobre una
llamada con una clave inventada: si el starter acepta cualquier `string`, la directiva
sobra y `typecheck` canta `TS2578`. Se comprobó primero que los `.test.tsx` entran en
`tsc -b` (entran). Es la primera vez que un drill de este repo pone su señal ahí.

Verificado con el protocolo §8: con las soluciones puestas, 7 de 7 en verde y typecheck
0. Como starters, 3 tests rojos y 3 errores de tipos, con los 5 drills dando señal en
algún sitio. El recuento de la cabecera está medido y hubo que corregirlo: son **2** los
que pasan el test con el fallo dentro (el 2 y el 3), no 1 como decía el primer borrador.

**El drill 6 se retiró en el camino.** Con él el archivo llegaba a 308 líneas y la
cabecera a 50, contra los techos de ~230 y 40. Repetía entero el JSX del drill 5 para
añadir un botón "Descartar", así que su concepto —el valor inicial compartido entre el
`useState` y el botón de limpiar— se va al capstone, donde limpiar el formulario después
de enviar forma parte del componente real. Quedan 249 líneas: 19 por encima del techo
nominal, dentro del rango que ya tiene el bloque (203-363).

---

## Sesión 6-7 sep 2026 — el `11` se resuelve hasta el drill 9

El archivo llegó a la sesión **reescrito de 5 a 10 drills y sin commitear**, con el drill 1
ya resuelto. La escalera nueva reparte: TEORÍA 1 → drills 1-3, TEORÍA 2 → 4-6 (funciones
sueltas, sin React), TEORÍA 3 → 7-10. Se cerraron los drills 1 a 9. **El 10 se deja
abierto a propósito** (ver abajo).

### El mecanismo del `@ts-expect-error` funcionó como se diseñó

El drill 2 se comportó exactamente como preveía la sesión anterior: con `campo: string`
el test pasaba y la única señal era `TS2578` en el `.test.tsx`. Al poner `keyof Perfil`,
la directiva pasó a tener trabajo y el error desapareció solo. Primera validación en
vivo del mecanismo.

Lo mismo con el encadenado 5 → 6 → 10: arreglar el hueco de `ChangeEvent<...>` en el
drill 6 apagó **dos** errores, el suyo y el del 10, que llamaba a `datosDelCampo` y se
comía el fallo de rebote.

### Dos conceptos que el archivo no enseña y hubo que dar en el chat

Ambos salieron de preguntas suyas, y los dos son huecos reales del material:

- **Estrechamiento.** El drill 3 lo exige (el `switch` que convierte un `string` en
  `keyof Perfil`) y no aparece en ninguna de las tres TEORÍAS. Se le preguntó por él tres
  turnos seguidos antes de caer en que **nunca se lo habían explicado**; su respuesta fue
  literal: *"No entiendo tus preguntas, las expresas mal"*. Tenía razón por partida doble.
- **La forma funcional del setter** (`setPerfil((prev) => ...)`) y `e.target`. Es
  material del bloque `11-useState-useReducer`, que aquí aparece de rebote.

Se le ofreció dejarlos escritos como 📌 cortos en el archivo —no como TEORÍA 4, que
reventaría el techo de densidad— y **prefirió dejarlo en el chat**. Queda anotado como
deuda: quien monte el `12` decide si el estrechamiento entra allí.

### Incidente: el drill 3 se borró y no había commit

Editando las trace lines del drill 2 se llevó por delante la función entera del drill 3.
`typecheck` lo cantó cinco veces (`TS2305` + 4× `TS2304`, uno por cada componente que la
llamaba). **No era recuperable desde git** —se escribió después del último commit— y se
repuso literal desde el contexto de la conversación. Recordatorio de que en este cuaderno
el trabajo de una sesión vive sin red hasta que se commitea.

### El patrón "cambia el molde", dos veces más

| Drill | La pieza que no encajaba | Lo que hizo | Qué quedó sin usar |
|---|---|---|---|
| 3 | `campo` era `string` y `conCampoCambiado` pedía `keyof Perfil` | el `switch` con tres spreads a mano | `conCampoCambiado` |
| 10 | los argumentos cambiados de orden: `(prev, value, name)` | reemplazar el manejador entero por el del 9 | `datosDelCampo` |

Las dos versiones funcionan y las dos esquivan el mecanismo del drill. **El chivato nuevo,
y es generalizable: una función propia que de pronto no la llama nadie.** En el 10 el
arreglo real era intercambiar dos palabras.

Por eso el **drill 10 no se da por cerrado pese a estar en verde**: su enunciado exige
dos líneas y ambas llamadas a drills previos, y la versión actual lee `e.target` por su
cuenta, con lo que es una copia literal del 9 y deja el drill 6 muerto.

### Estado al cerrar

**12/12 tests verdes y 0 errores de tipos en `exercise-11`** — pero con el drill 10 sin
cumplir su restricción. Es, en sí mismo, el mejor ejemplo de la advertencia del propio
`CLAUDE.md`: un test verde no basta, y aquí ni siquiera basta un typecheck limpio.

También se rehízo el banco de pruebas de `src/App.tsx`: los campos van en blanco y las
cajas de estado en negro con texto verde, para que se distinga de un vistazo lo que
escribe él de lo que guarda el componente. Se sacó la leyenda fuera de las tarjetas, lo
que eliminó los seis `!important` que hacían falta para que el `<p>` explicativo no se
comiera los estilos de los `<p>` del ejercicio.

## Sesión 7 sep 2026 — se cierra el `11` con el drill 10

### El drill 10, al tercer intento

Venía de la sesión anterior en verde pero sin cumplir su restricción: leía `e.target` por
su cuenta y dejaba `datosDelCampo` sin una sola llamada. Hicieron falta tres pasadas:

1. **Copia literal del 9.** El manejador entero repetido.
2. **Tres líneas en vez de una.** Extrajo `e.target.name` y `e.target.value` a dos
   constantes antes de llamar al drill 3. El defecto no se movió: seguía abriendo el
   evento él. Aquí dijo *"No entiendo lo que quieres con el drill 10"* — y el enunciado
   era mejorable, sí, pero lo que faltaba de verdad era el **para qué** del drill.
3. **Delegando.** `const { name: nombre, value: valor } = datosDelCampo(e)`.

Lo que lo desatascó no fue una pista del `.pistas.md`: fue **una regla comprobable a
ojo** —"la `e` aparece una sola vez en el cuerpo, y como argumento de otra función"— y
descubrir que el atasco real era mecánico y no conceptual: no sabía desarmar un objeto
devuelto por una función y había chocado con `Property 'nombre' does not exist`. Se le
enseñó con un ejemplo ajeno al drill (`medidasDe`) y lo escribió solo.

**Eligió la variante de renombrar** (`name: nombre`), que es más larga que
`const { name, value }`. Decisión suya y defendible: el resto del manejador está en
castellano.

### Sobre `prev`: decisión suya, registrada

Quitó la forma funcional del setter en los drills 8, 9 y 10 —*"por un tema de
entendimiento del código"*— y se quedó con `setPerfil(conCampoSiEsValido(perfil, ...))`.
Es correcto para este archivo: campo controlado, una actualización por evento. Se le
nombró el borde en lugar de discutirlo, y **el borde quedó escrito en el `.pistas.md`**
(📌 al final del drill 10) en vez de morir en el chat, que fue el error de la sesión
anterior con el estrechamiento:

- dos `setPerfil` en el mismo evento → el segundo pisa al primero
- actualizar tras un `await` o dentro de un `setTimeout`

El drill 7 se quedó con `prev` y no se tocó: su estilo se ofrece, no se aplica.

### La unión, explicada al revés

Al preguntarle por qué un solo manejador sirve al `<textarea>` y a los dos `<input>`,
contestó *"porque esas etiquetas HTML usan las mismas propiedades, value y name"*.
Correcto. Se le dio la vuelta a la regla para que prediga en vez de describir: ante
`A | B`, TypeScript solo deja tocar lo que existe **en los dos a la vez** — de ahí que
`el.rows` y `el.checked` estén prohibidos, y de ahí que la unión deje de servir en cuanto
necesites uno de ésos.

### Pistas del drill 10, reescritas

Describían el fallo del starter original (argumentos en orden cambiado) y él lo resolvió
por otro camino, así que apuntaban a un código inexistente. **Segunda vez que pasa lo
mismo**: cuando el alumno reemplaza el molde en vez de la pieza, las pistas de ese drill
quedan huérfanas y hay que rehacerlas contra lo que acabó escribiendo. Su `Pista 3` ahora
dice **por qué typecheck calla** y da el `grep` como señal, que es lo que realmente
delata el fallo.

### Estado al cerrar

`exercise-11` **cerrado: 10/10**, 12/12 tests, 0 errores de tipos, lint limpio, sin `any`
ni `as`. Con esto queda escrito el `handleChange` completo de su `ContactForm.jsx`, que
es el destino declarado del archivo.

**Deuda de autoría:** el archivo mide 415 líneas contra un techo de ~230, por meter tres
TEORÍAS en uno solo. El `12` va partido en dos.

### Se monta el `12` — el objeto de errores

10 drills a petición suya, 3 teorías, dos componentes al final. **La TEORÍA 3 es el
estrechamiento**, uno de los dos huecos que el `11` dejó contestados solo en el chat:
ahora está escrito antes de que ningún drill lo exija.

Reparto: `{}` sin forma (1-3) · la clave opcional (4-6) · comprobar antes de usar
(7-10). El drill 1 es calcado al `const errors = {}` de `07-Contact`, y el 9 al
`useState({})`: entre los dos son los 12 errores de tipos que ese archivo repite.

Dos cosas que el protocolo §8 cazó y conviene no repetir:

- **La `⚠️ TRAMPA` de la TEORÍA 2 spoileaba el drill 4.** Decía que `errores !== {}` es
  siempre `true`, que es exactamente lo que el compilador imprime (`TS2839`) y la
  respuesta del drill que había veinte líneas más abajo. Se cambió por la trampa del
  `""` falsy. **La `SINTAXIS` de la TEORÍA 3 era el cuerpo literal del drill 7**; se
  reescribió con `typeof` sobre `string | number`, así que ahora hay que transferir.
- **El drill 4 es el único del repo que sale en las tres herramientas**: test,
  `typecheck` (`TS2839`) y `pnpm lint` (`no-constant-binary-expression`). Se dejó así a
  propósito y la Pista 3 lo cuenta, porque ver dos herramientas señalar la misma línea
  enseña más que cualquier explicación.

**Deuda declarada, no disimulada:** 298 líneas contra el techo de ~230. Se recortaron
las teorías hasta el mínimo; lo que no cabe son 10 drills con dos componentes React
dentro. Las salidas son bajar a 8 o partirlo en 12+13, y la decisión es suya.

## Sesión 8-9 sep 2026 — se cierra el `12` y se monta y se cierra el `12b`

El `12` estaba escrito entero y sin registrar. Se verificó antes de tocar nada: **10/10
drills, 12/12 tests, 0 errores de tipos, lint limpio, sin `any` ni `as`**. Con eso queda
desactivado el `const errors = {}` de `07-Contact`, que era el destino declarado.

### El `12b` — los mismos formularios, sin esqueleto

La deuda del `12` era su tamaño, y la salida elegida fue partir: el `12b` son 3 drills
con **cero teoría nueva** y los cuerpos EN BLANCO, no rotos. Cada drill son dos piezas,
la función que decide y el componente que pinta, y se escriben las dos.

Cerrado también: **12/12 tests y 0 errores de tipos en la carpeta**.

### `value` en una casilla sí se lee; lo que pasa es que no cambia

Al preguntarle por su ternario contestó *"no se puede acceder al valor de un checkbox"*.
Es falso, y el fallo importa: `e.target.value` de una casilla existe, TypeScript no
protesta y devuelve `"on"`, que sale de un atributo que el navegador rellena solo. El
motivo real es otro: **dice siempre lo mismo, marcada o no**.

Se corrigió con un `console.log` de una línea en su propio manejador y dos clics en el
banco de pruebas. Lo vio él: `value` quieto en `"on"`, `checked` alternando.

La segunda mitad de la pregunta cerró el arco del `11`. Allí el compilador le prohibía
`checked` porque el hueco decía `HTMLInputElement | HTMLTextAreaElement`, y aquí lo deja
porque dice `HTMLInputElement` a secas. Su respuesta, textual: *"0 errores, porque
HTMLInputElement tiene checked siempre"*. De ahí salió la conclusión que da valor al
drill: **el `type` es un atributo de tiempo de ejecución, no forma parte del tipo**, así
que el compilador no estrecha con él y ese ternario es una comprobación para el
navegador. `pnpm typecheck` da 0 errores si se la quita.

### Tercera vez que aparece "cambia el molde"

Pidió **"no ajustes el drill, ajusta los test"** por un mensaje que decía "contraseña"
donde el test pedía "clave". Se le enseñó la cuenta en una tabla: 6 sitios decían clave
—el `aria-label`, la clave del type, el enunciado, el recordatorio, las pistas y 5
asertos— y 1 decía contraseña. Con la tabla delante eligió cambiar su palabra.

Es el mismo patrón de las dos veces anteriores y la tabla volvió a ser lo que lo
desactivó. La razón de fondo quedó dicha: aquí **el test es el enunciado escrito en
código**, y ajustarlo al código lo convierte en un espejo que siempre estará verde.

### Las flechitas del `type="number"`, fuera del ejercicio

Había metido tres utilidades de Tailwind en el archivo de estudio para apagar las flechas
del campo numérico. Se movieron a `App.css`, dentro de `@layer base`, para todo el
cuaderno: son un pseudo-elemento del navegador y hacen falta las dos mitades, la de
Firefox y la de los `::-webkit-…-spin-button`. La tarjeta del banco de pruebas decía
"fíjate en las flechitas" y hubo que reescribirla, porque ya no las hay.

### Estado al cerrar

`exercise-12` y `exercise-12b` cerrados, 24 tests verdes entre los dos y 0 errores de
tipos en toda la carpeta `10-eventos-formularios`.

**Deuda declarada:**

- La regla del arroba que añadió de más en el drill 1 **no tiene test**. Se le ofreció
  fijarla y quedó pendiente de su palabra.
- Sigue sin contestar qué tendría que teclear el usuario para que su `isNaN` del drill 2
  se dispare.
- Los tres componentes envuelven un solo `<form>` en `<>…</>`. Es estilo suyo y se ofreció
  quitarlo, no se tocó.

## Sesión 9 sep 2026 — se monta el `13`, el estado del envío

Tercer archivo de la ampliación. **5 drills, montado y sin resolver**, con los dos
bloques de teoría escritos después de fijar los starters, que es la regla que salió del
`12`.

El concepto es uno: **el estado del envío es una lista cerrada de tres textos**
(`"idle" | "submitting" | "success"`, los mismos nombres que usa Projex). De ahí cuelgan
el `async` en el manejador y las tres cosas que se pintan a partir del estado — el texto
del botón, el aviso de éxito y el botón apagado.

Reparto: `textoDelBoton` (función pura) · `PanelDeEstado` (el estado suelto, sin
formulario) · `FormularioAviso` (el `async`/`await`) · `FormularioSinDobleEnvio` (el
`disabled`) · `FormularioQueVuelveAIdle` (el aviso que caduca al teclear).

### Los dos drills que salen de bugs abiertos de Projex

No son ejemplos inventados. El `07-Contact` tiene hoy `useState("idle")` sin anotar, así
que un `setStatus("sucess")` compila, se guarda y el mensaje de éxito no aparece nunca —
ese es el drill 2. Y el botón "Enviar mensaje" vive en `ContactInfo`, atado por
`form="contact-form"`, sin recibir el estado: sigue pulsable durante el segundo y medio
del envío. Ese es el drill 4, y ahí es peor que aquí, porque desde donde está el botón no
puede saber que hay un envío en marcha.

### El `@ts-expect-error` en el test, segunda vez

El drill 1 entrega la función con el parámetro en `string` y una errata dentro
(`"submiting"`). Con el tipo ancho la errata es invisible: la comparación es legal y
simplemente da `false` siempre. La única señal posible de un parámetro demasiado ancho es
la del `11`: un `@ts-expect-error` en el `.test.tsx` sobre una llamada con un estado
inventado. Si el parámetro sigue aceptando cualquier texto, la directiva sobra y
`typecheck` canta `TS2578`.

**Los drills 1 y 2 están encadenados a propósito:** el error de tipos del 2 solo aparece
cuando el 1 está resuelto, porque hasta entonces `textoDelBoton` acepta cualquier cosa.
Comprobado en las dos direcciones antes de dar el archivo por montado.

### El paso 6 cazó una restricción sin señal

El enunciado del drill 5 pedía que escribir **sin** haber enviado no cambiara nada, y eso
no lo cazaba ningún test: un `setEstado("idle")` incondicional pasaba igual. Mismo defecto
que el drill 2 del `12b`, donde la deuda se declaró en vez de arreglarse.

Aquí sí se arregló, y el arreglo salió mejor que la restricción: se añadió un test que
escribe **con el envío en marcha**. Un `setEstado("idle")` sin condición saca al
formulario de `submitting` y el botón deja de decir "Enviando...". La restricción pasó de
ser una promesa del enunciado a un comportamiento observable.

### El banco de pruebas cambió de vestuario

En el `12b` todos los `<p>` eran avisos de error y salían en rojo. En el `13` no hay ni un
error de validación: hay un `<p role="status">` (verde, el aviso de éxito) y `<p>` grises
que vuelcan el estado a pantalla. Se añadió también el estilo del `<button:disabled>`,
que es el drill 4 entero — si no se ve apagarse, no se ve nada.

Lo que hay que mirar aquí es el TIEMPO, no el texto, así que el envío finge tardar 200 ms
en vez de los 1500 de Projex: suficiente para verlo, poco para no aburrir al test.

### Estado al cerrar

`exercise-13` montado, 11 tests, **7 en rojo cubriendo los 5 drills**. Typecheck limpio en
la carpeta salvo el `TS2578` del drill 1, que es la señal esperada. Lint 0.

**Deuda declarada:** 268 líneas contra el techo de ~230. Es el cuarto archivo seguido que
lo revienta y aquí no es prosa, son los cuatro componentes React. Toca el `14`.

---

## Sesión 10-11 sep 2026 — se cierra el `13` entero y se le añade la escalera del 5

Los cinco drills cerrados por él en una sesión, sin pedir ni una pista. Al final pidió
reforzar el 5 con una escalera, y esa escalera queda montada y sin resolver.

### Creía tenerlo resuelto porque el typecheck "no decía nada"

Abrió la sesión afirmando que los drills estaban listos porque no le salía error de tipos.
Salía uno, el `TS2578` del test del drill 1, y se le pasó por dos razones: vive en el
archivo de test y no en el ejercicio, y llega sepultado entre los 35 errores de
`00-vocabulario`, `09-react-props` y `11-useState-useReducer`, que son de otros archivos.
Se le dio el filtro `pnpm typecheck 2>&1 | grep exercise-13` y con eso se desatascó solo el
resto de la sesión.

Debajo del despiste había el concepto de verdad: **un tipo demasiado ancho no puede dar
error**, así que la única señal posible es del revés — una directiva `@ts-expect-error` que
sobra. La ausencia de error no es prueba de nada cuando el tipo acepta cualquier cosa.

### Defecto propio: el test del drill 1 se contradecía a sí mismo

Su comentario decía "este test no comprueba nada al ejecutar, comprueba TIPOS" y la línea
de abajo afirmaba `toBe("Enviar mensaje")`. Él resolvió el drill con un `switch` cuyo
`default` devuelve cadena vacía, perfectamente válido, y el test se puso rojo por exigir un
valor de runtime que el enunciado nunca pidió. Arreglado a
`expect(typeof textoDelBoton("enviando")).toBe("string")`: se comprueba que compila mal y
nada más. **Qué devuelve la función para un estado imposible es decisión suya.**

De paso se comprobó aparte que con la unión de tres literales un `switch` exhaustivo no
necesita `default` ni con `noImplicitReturns` puesto, y que el `default` es justo lo que
haría callar al compilador el día que `EstadoEnvio` gane un cuarto estado. Se le dijo; no
se le tocó el código.

### Renombró un botón que el test buscaba por nombre accesible

Cambió "Empezar" por "Enviar" en el `PanelDeEstado` y rompió el drill 2 ya cerrado. Quiso
conservarlo, así que **se movió el molde y no la pieza**: el rename se propagó a los cuatro
sitios que nombraban ese botón (test, enunciado, pista 3 y las dos líneas del banco de
pruebas). Queda dicho que "Enviar" ahí promete un envío que ese panel no hace.

### Mezcló las dos formas de esperar

En el drill 3 resolvió con `.then()` en vez de `async`/`await`. Funciona y se le aprobó,
pero en el 4 reescribió el manejador que ya venía hecho y le salió `await X.then(...)`, que
es esperar dos veces lo mismo. Lo deshizo él. El archivo se queda con el 3 en `.then()` y
el 4 y el 5 en `await`, sobre el mismo envío: la comparación vive dentro del archivo.

Dos vocabularios corregidos: **el estado no es "del botón", es del componente** (en el 4 lo
leen tres cosas a la vez), y **`enviarAlServidor()` no "finaliza" tarde** — la llamada
termina al instante y lo que tarda es la promesa.

### Su comentario del drill 4 vale más que el drill

Escribió que si la promesa falla, la ejecución se corta en el `await`, la etapa 4 no ocurre
y el botón se queda bloqueado para siempre. Es correcto y es el agujero real de Projex, que
aquí no se ve porque el envío finge no fallar nunca. Se le corrigió solo que marcó esa
etapa como síncrona: el repintado no ocurre en la línea del `setEstado`, ocurre cuando el
manejador suelta el control, y quien lo suelta es el `await`.

### Segundo defecto propio, y probablemente la causa de que el 5 le costara

La `Solución` del drill 5 justificaba la guardia diciendo que estaba "para no repintar de
más". **Eso es falso y además vacía el drill de sentido.** El `if` está para que el reset
alcance solo al estado que tiene algo que caducar: sin él, teclear en mitad de un envío
devuelve el formulario a `"idle"` y el botón deja de decir "Enviando...". Reescrito.

### La escalera del 5 — montada, sin resolver

A petición suya y dentro del mismo archivo, como manda su preferencia. Cuatro pasos que
separan lo que el drill 5 hacía todo junto, diseñados para que **el escalón donde se
tropiece sea el diagnóstico** — no hace falta que sepa nombrar su confusión antes de
empezar:

| Drill | Lo que aísla | Starter roto |
|---|---|---|
| `5a` `CampoQueSeMarca` | dos setters en un mismo evento | el marcado cuelga de `onBlur` |
| `5b` `AvisoQueSeVa` | dónde vive el reset | no se apaga en ningún sitio |
| `5c` `AvisoConEnvioLento` | por qué hace falta la guardia | el reset, suelto |
| `5d` `BotonLimpiarProtegido` | la guardia desde otro evento | `alLimpiar` sin preguntar |

El `5a` se rediseñó en el sitio: borrar la línea del `setTocado` dejaba la variable
huérfana y salían `TS6133` y `no-unused-vars`, o sea el dedo señalando el fallo. Colgarlo
de un `onBlur` lo mantiene usado, deja el lint en 0 y además el starter pasa a ser un error
plausible — marcar "tocado" al salir del campo es un patrón real.

El `5d` lleva una restricción que el test sí comprueba: la guardia va dentro del manejador
y ese botón tiene que seguir pulsable, porque con un `disabled` el test pasaría por el
motivo equivocado. La pista de la solución contrasta los dos casos: el `disabled` del 4
está para **decirle al usuario** que no insista, la guardia del 5d para **proteger un
estado**.

### Estado al cerrar

`exercise-13` con 9 drills. Drills 1-5 **resueltos por él**, escalera `5a`-`5d` montada y
en rojo. 17 tests: 13 verdes, 4 rojos, uno por escalón. Typecheck y lint limpios en el
archivo y en `App.tsx` — los 35 errores que quedan en el repo son de otras carpetas.

Los cuatro escalones nuevos **no dan error de tipos**, y eso está dicho en el archivo y en
las pistas: son puro comportamiento, la señal está solo en el test.

**Deuda declarada:** 462 líneas contra el techo de ~230, el doble. La cabecera se mantuvo a
44 líneas (techo 40, ya estaba en 44) trimando dos líneas para pagar las dos que se
añadieron. El `14` **nace partido en dos**, no se discute.

**Nota sobre el verificador:** `verificar.sh` solo reconoce drills con el patrón `N)`, así
que no vio los `5a`-`5d` y contó 5 drills. Los pasos 5 y 6 y el techo de enunciados de esos
cuatro se comprobaron a mano (5, 5, 6 y 6 líneas). Si se van a usar más sufijos de letra,
toca tocarle el regex.

---

## Sesión 11 sep 2026 — la escalera del 5 se cierra y nace el `13b`

### El `13`, terminado

`5c` y `5d` resueltos por él, sin pistas. **17/17 verdes**, typecheck y lint limpios en el
archivo. Los nueve drills del `13` los sacó sin pedir una sola pista en ningún escalón.

En el `5c` eligió `estado !== "submitting"` en vez de `estado === "success"`; las dos pasan
el test y la suya además deja el reset activo en `idle`, donde no hace daño. En el `5d`
puso la guardia dentro de `alLimpiar`, que era el punto del drill.

### Lo que pasó después, y que vale más que el archivo

Añadió un `disabled` al botón "Limpiar" del `5d` "porque le pareció que iba con el
enunciado", y el test se puso rojo. Al revisarlo dijo la frase que abrió la sesión:
**"terminé el archivo más confundido que aclarado"**.

Diagnóstico, y el defecto es del material:

- El `13` usa `disabled` en el drill 4 y lo prohíbe en el `5d` **sin explicar el cambio en
  ningún sitio**. El contraste estaba pensado a propósito, pero solo vivía en la pista de
  la solución y en el README, no en el archivo.
- Peor: en un formulario de producción se ponen **los dos**. Su instinto era correcto y el
  material le dijo que no.
- Y el `13` mete tres conceptos grandes —unión de literales, `async`/`await`, guardias—
  contra el criterio de un concepto por archivo.

**Regla que queda: una restricción que solo existe para forzar el aprendizaje tiene que
decir que es eso.** Si el enunciado prohíbe algo que en el mundo real se hace, y no lo
explica, el alumno aprende la regla equivocada aunque apruebe el test.

### El `13b`, montado — repetición pura sobre un solo hilo

Lo pidió él, y pidió que fuera el `14`; se renombró a `13b` porque el `14` ya es el
capstone. Precedente del `12b`: refuerzo sin teoría nueva. **Un solo hilo: el envío que
tarda.**

| Drill | Qué aísla | Starter roto |
|---|---|---|
| `1` `bloqueaElBoton` | traducir el momento a un booleano | `estado !== "idle"`, bloquea también al volver |
| `2` `puedeLimpiar` | la misma pregunta, dada la vuelta | `estado === "idle"`, deja fuera `success` |
| `3` `ContadorQueSigueVivo` | qué corre antes del `await` y qué después | el recuento sube antes de esperar |
| `4` `EnvioConBotonApagado` | el freno que avisa al usuario | apaga el botón en `success` |
| `5` `LimpiarDesdeDosSitios` | el freno que protege la operación | `disabled` en el botón y nada más |

**El drill 5 es el que arregla la deuda del `5d`.** La misma operación se alcanza por dos
caminos, el botón y la tecla Escape dentro del campo, así que apagar el botón deja el
segundo abierto. Aquí **no se prohíbe el `disabled`**: se puede dejar puesto y el test pasa
igual. La diferencia entre los dos frenos deja de ser una regla impuesta y pasa a ser algo
que él comprueba. La tabla de las dos columnas vive en la solución del drill 5.

El `3` lleva un botón "+1" ya escrito y marcado como intocable: es la demostración de que
`await` pausa **esa función**, no la página. Engancha con el vocabulario que hay que
seguir vigilando — dice "la función finaliza" cuando lo que termina es la promesa.

### El `13b` al montarlo

`exercise-13b` con 5 drills, montado y sin resolver. 9 tests, 6 en rojo cubriendo los
cinco drills, 0 errores de tipos y 0 de lint en el archivo y en `App.tsx`. Los 36 errores
que quedan en el repo son de otras carpetas.

**199 líneas contra el techo de ~230:** primer archivo en cinco que no lo revienta. Lo que
lo hizo caber fue que dos de los cinco drills son funciones puras, exactamente la salida
que el `12` había dejado anotada.

Ninguno de los cinco starters da error de tipos, y la cabecera lo dice: toda la señal está
en el test. Las tres piezas que pintan algo están montadas en el `App.tsx`.

**Pendiente:** el enunciado del `5d` del `13` sigue sin decir por qué prohíbe el
`disabled`. Ofrecido y no confirmado todavía.

### El `13b`, resuelto el mismo día

**9/9, los cinco drills sin pedir una sola pista.** Typecheck y lint limpios. Van dos
archivos seguidos que cierra sin abrir el `.pistas.md`.

**Lo que sacó él solo, y es lo mejor de la sesión.** Resolvió los drills 1 y 2 con un
`switch` sin `default`, agrupando `case "idle": case "success":`. Vino a contarlo como
*"se pueden anidar condiciones en los switch"* — el nombre es otro (son casos agrupados,
la caída de un `case` al siguiente), pero el hallazgo de fondo es más gordo de lo que él
creía: **sin `default`, el compilador comprueba exhaustividad**. Lo verificó él añadiendo
`| "error"` al tipo y viendo saltar el error en `bloqueaElBoton`.

De ahí salió el concepto que se llevó de la sesión, y lo formuló él:

> Cuando el sistema es 100% mío no necesito `default`. Cuando dependo de piezas externas
> debo ponerlo porque no sé qué me va a llegar.

Corregido en dos puntos: el `default` no se omite porque uno se sepa la lista, sino
**porque no te fías de tu yo de dentro de seis meses**; y el disparador no es "datos
externos" en general sino **el punto por donde el dato entra al sistema**. Validar en el
borde, confiar en el interior. Es el contenido del bloque `13-fetch-tipado`, y ya tiene el
gancho puesto.

**El patrón de siempre, quinta aparición.** En el drill 4 arregló el comportamiento
escribiendo `estado === "submitting"` a mano, cuando el enunciado pedía preguntarle a
`bloqueaElBoton`. Test verde y la mitad mecánica sin hacer: [[feedback_responde_porque_salta_campo]]
y [[feedback_cambia_el_molde]] a la vez. Se corrigió en un turno en cuanto se le enseñó que
la regla quedaba escrita en dos sitios del mismo archivo.

**Defecto suyo cazado leyendo, no ejecutando:** una trace line del drill 2 afirmaba
`puedeLimpiar("success", "Hola") -> false` cuando su propia función devuelve `true`. Desliz
al escribir el comentario, corregido por él. Queda la regla: **un comentario que miente
hace más daño en tres meses que un test rojo hoy**, y ninguna herramienta lo caza.

**Su guardia del drill 5 es el `if` positivo**, no el `return` temprano de la solución de
referencia. Las dos valen y no se le tocó. Y dejó el `disabled` puesto junto a la guardia,
que es exactamente lo de producción y lo que el `5d` del `13` no le dejó ver.

### Dos defectos del material corregidos sobre la marcha

**El test dependía de un tiempo fijo.** Subió el retardo del envío fingido a 1 s para poder
verlo en el navegador, y eso dejaba en rojo un test que esperaba 400 ms. El arreglo no es
subir el número: el helper ahora espera a que **cambie la pantalla**, no a que pase un
tiempo. Regla que queda: **un test de algo asíncrono no espera relojes, espera efectos.**

**`FormEvent` está obsoleto.** En `@types/react` 19.2.14 lleva `@deprecated` con el texto
*"FormEvent doesn't actually exist"*, y `onSubmit` pide ya `SubmitEventHandler<T>`. Afecta
a cinco archivos del bloque (`08`, `12`, `12b`, `13`, `13b`) y a sus pistas. No rompe el
`typecheck`, pero el cuaderno está enseñando un tipo muerto y eso se arrastra a la
migración de Projex. **Sin tocar, pendiente de su palabra.**

### Estado al cerrar

`exercise-13` y `exercise-13b` cerrados enteros, 26 tests entre los dos. El bloque 10 suma
14 archivos. Lo siguiente del plan es el `14`, el capstone, que nace partido en dos.

**Pendiente pedido por él:** reforzar el drill 5 del `13b`, la guardia dentro del manejador,
**en la sesión siguiente**. Ojo con el diagnóstico: no lo pide porque falle —lo resolvió a
la primera y sin pistas— sino para que le quede fijado. La forma que funciona es la del
`12b`: repetición pura, sin teoría nueva, la misma operación alcanzada por varios caminos.

**Los otros dos pendientes siguen abiertos:** el enunciado del `5d` del `13` y lo del
`FormEvent`.

---

## Sesión 12 sep 2026 — el `13c`, el refuerzo del drill 5 del `13b`

Lo pidió él nada más abrir la sesión, y era el pendiente que la sesión anterior dejó
anotado: fijar la guardia dentro del manejador. Se le ofrecieron tres ejes para el
refuerzo y eligió el primero, **más caminos hasta la misma acción**.

### Por qué ese eje y no otro

En el `13b` la función `alLimpiar` ya venía escrita y él solo tuvo que meterle la
condición dentro. Eso deja fuera la mitad que de verdad cuesta en código real: **darse
cuenta de que hay un punto de encuentro, y crearlo**. El `13c` empieza justo ahí.

El escenario es un panel, no un formulario: un panel tiene más puertas —el botón de
cancelar, la ✕ de la esquina, la tecla Escape— y eso hace visible que `disabled` es un
freno que solo alcanza al botón donde está puesto.

### El `13c` al montarlo

`exercise-13c` con 3 drills, montado y sin resolver. 6 tests, 3 en rojo, uno por drill.
La escalera es el mismo panel tres veces, con una salida más cada vez:

1. `PanelConDosSalidas` — las dos salidas hacen cada una lo suyo y divergen; hay que
   juntarlas en una función. Sin regla todavía.
2. `PanelQueEscuchaEscape` — aparece la regla (en mitad del guardado no se cierra) y una
   salida que no se puede apagar. La guardia va donde los caminos se juntan.
3. `PanelConTresSalidas` — la guardia está bien escrita y el panel se cierra igual:
   una de las tres salidas no pasa por ella.

Cero teoría nueva, como el `12b`. `puedeCerrar` viene dada y anotada como intocable, para
que el archivo no repita los drills 1-2 del `13b`.

### Decisiones de autoría

**Se cayó un cuarto drill.** Estaba montado y verde: la guardia que además avisa en
pantalla, con el aviso escrito una sola vez para los tres caminos. El archivo se iba a 303
líneas y el techo de la v3 son ~230. Se retiró entero en vez de recortar prosa de los
otros. El contenido queda disponible para el `14`.

**Dos tests se reescribieron por el mensaje que daban.** Las aserciones pasaban por un
helper que devolvía un booleano, y el rojo salía como `expected false to be true`, que no
enseña nada. Ahora buscan el campo del panel directamente y el rojo dice *Unable to find a
label with the text of: Nota*. Regla que queda: **un test no solo tiene que ponerse rojo,
tiene que decir de qué color.**

**`FormEvent` no aparece.** El panel no es un `<form>`, así que el archivo usa solo
`ChangeEvent` y `KeyboardEvent` y no arrastra el tipo obsoleto. El pendiente del
`FormEvent` en los otros cinco archivos sigue abierto.

### Estado al cerrar

`exercise-13c` montado, sin resolver, verificado con el script (0 problemas mecánicos,
230 líneas, 12 bloques de pistas plegados). El bloque 10 suma 15 archivos. Los tres
componentes están montados en `src/App.tsx` para verlos vivos.

---

## Sesión 12 sep 2026 (2) — el `13c` resuelto, y el `13d` para el porqué

Sesión de alumno, no de autoría: el `13c` estaba montado y sin tocar. Lo cerró entero
(6/6, typecheck y lint limpios) y al final pidió una escalera de refuerzo, que salió como
`13d`.

### Cómo fue el `13c`

**Drill 1.** Lo resolvió dos veces. La primera, copiando el cuerpo del cierre en los dos
botones: test verde, objetivo del drill sin cumplir. Se le devolvió con dos preguntas —
cuántos sitios tocas si mañana cerrar hace una cosa más, y por qué el starter del drill 2
ya viene con la función escrita— y lo rehízo juntando las dos salidas en `cerrarBorrar`.

**Definir vs llamar.** De ahí salió el concepto que de verdad faltaba. Tenía
`onClick={() => cerrarBorrar()}` y lo cambió a `onClick={cerrarBorrar}`, pero justificándolo
mal: dijo que lo anterior *"llamaba a la función en el render"*. No lo hacía. Se le pasó la
tabla de las tres formas (`f`, `() => f()`, `f()`) con lo que ocurre en el render y lo que
recibe el `onClick` en cada una, y el dato de que la tercera aquí da bucle infinito —
*Too many re-renders* casi siempre es un paréntesis de más en un manejador.

**Drill 2.** Acertó el sitio a la primera —la guarda dentro de `cerrar`— y escribió la
condición al revés. La señal del test lo dijo sola: se pusieron en rojo **los dos**, y el
que ya estaba verde también. Regla que se le dio: cuando un cambio no arregla el rojo sino
que además apaga un verde, no falta una pieza, el comportamiento se dio la vuelta. Lo
cerró con `if (!puedeCerrar(estado)) return;`, early return, sin que nadie se lo sugiriera.

**Drill 3.** Directo: la ✕ dejó de tener su cierre propio y pasó por `cerrar`.

### Lo que quedó abierto

Después de cerrar el drill 2 dijo, textualmente, que no lo daba por cerrado porque no lo
entendía: no veía cómo `alGuardar` y `cerrar` se coordinan si no se llaman la una a la
otra. Se le explicó el estado como cartel compartido —una lo escribe, la otra lo lee— más
que `await` no congela la aplicación, con la secuencia de siete pasos del guardado. **Falta
su confirmación**, y el `13c` no está dado por cerrado en lo conceptual aunque el código lo
esté.

### El `13d`

Lo pidió él («una escalera en este mismo archivo»). No cabía: el `13c` iba por 224 líneas
y el techo de la v3 son ~230, así que se montó aparte, como el `12b` y el `13b`. Se le
ofrecieron cuatro ejes y eligió **dónde se pone el freno**.

Seis drills sobre un pedido que tarda 1 s, subiendo el mismo escalón cada vez: el freno en
la puerta (1), el freno duplicado en dos puertas (2), la regla sacada a `puedeEnviar` (3),
la acción sacada a una función (4), una puerta sin interruptor (5) y un botón que el
diseño prohíbe apagar (6). El 1 y el 2 se resuelven "mal" a propósito: son la única
solución posible con una puerta, y el 5 y el 6 enseñan dónde se rompe.

### Decisiones de autoría del `13d`

**El hallazgo del drill 5.** Enter dentro de un `<form>` dispara el envío aunque el botón
esté apagado — pero solo si ese botón no es el `submit` por defecto del formulario: si lo
es y está `disabled`, el envío implícito no ocurre y el starter se pondría verde por la
razón equivocada. El botón del drill 5 es `type="button"` por eso, y con el starter el
contador llega a `Arrancados: 2`, que es justo lo que hay que ver.

**Se verificó que la escalera tiene solución.** Antes de entregarla se escribió la solución
de referencia en una copia temporal del archivo y se corrió el test contra ella: 9/9. La
copia se borró. Merece quedarse como paso fijo: el script comprueba que los starters
fallan, no que el ejercicio se pueda resolver.

**Un test frágil, cazado por el alumno sin querer.** Resolvió el drill 1 y además cambió el
rótulo del botón a "Enviando...", cosa que el enunciado no pide ni prohíbe. El test buscaba
ese texto sin decir dónde y encontró dos elementos. Arreglado en el test, no en su
componente: ahora las búsquedas de texto dicen que miran el `<p>` (`{ selector: "p" }`) y
la del drill 2 comprueba los botones sin mirar el rótulo. Regla nueva: **un test no puede
depender de una decisión de presentación que el enunciado deja libre.**

**`FormEvent` vuelve a aparecer.** El drill 5 necesita un `<form>`, así que el `13d` usa el
tipo obsoleto y el pendiente pasa de cinco archivos a seis.

### Estado al cerrar

`exercise-13c` resuelto (6/6). `exercise-13d` montado con el drill 1 ya resuelto por él
(sus 2 tests en verde, los otros 5 drills en rojo, uno cada uno), verificado con el script:
0 problemas mecánicos, 229 líneas, 24 bloques de pistas plegados. El bloque 10 suma 16
archivos. Los 5 componentes del `13d` están en `src/App.tsx`; `puedeEnviar` no, porque es
una función suelta.

---

## Sesión 14 sep 2026 — el `13d` resuelto, y el `13c` cerrado del todo

Sesión de alumno. Retomó el `13d` con el drill 1 hecho y lo cerró entero: 9/9, typecheck y
lint limpios en el archivo. Al final confirmó que el hueco del `13c` —cómo se coordinan
`alGuardar` y `cerrar` si ninguna llama a la otra— ya le cuadra, así que **el `13c` queda
cerrado también en lo conceptual**. El drill 6 del `13d` es exactamente esa situación:
`cancelar` lee el `estado` que escribe `enviar`, sin llamarse.

### Cómo fue

**Drills 2 y 3.** Código bien a la primera; el 3 con un `switch` exhaustivo, sin `default`.
Las dos preguntas de porqué se le hicieron juntas y en abstracto, y las contestó a medias:
la ganancia de `puedeEnviar` se la atribuyó al `switch` (*"le puedes añadir más cases y
seguiría compilando"*, cuando es al revés: un `case` de menos o un momento nuevo en el type
rompe el `typecheck`) y la falta de `default` a que *"tenemos el control"*. Al repreguntar
con tres cosas en el mismo mensaje dijo *"No entiendo tus preguntas. Háblame de otra
forma"*. Lo que funcionó, a la primera las dos veces: **una pregunta por mensaje**, una
analogía (tienda con un cartel en cada puerta frente a un cartel y flechas; semáforo de tres
luces) y la tabla de casos delante.

**Drill 4.** Primera pasada: arregló la copia rota y dejó las dos, más un
`disabled={!puedeEnviar(estado)}` en cada botón que nadie le pidió. Test verde y objetivo sin
cumplir, el mismo patrón que el drill 1 del `13c`. Entre medias preguntó si
`onClick={async () => …}` es válido, partiendo de que *"onClick espera una función
asíncrona"*: se le corrigió con la firma `=> void` (*"lo que devuelvas no lo voy a mirar"*)
y el buzón. Segunda pasada: `enviar` escrita una vez y los dos botones la piden.

**Drill 5, tres pasadas.** (1) Movió `setArrancados` detrás del `await`: rompió un test que
pasaba y el contador pasó a mentir. (2) Envolvió **solo el contador** en
`if (puedeEnviar(estado))`: test verde con el fallo dentro, porque el segundo viaje al
servidor seguía saliendo. (3) `if (!puedeEnviar(estado)) return;` al principio de `enviar`.
Las dos primeras son la misma idea, *tapar el velocímetro en vez de frenar el coche*:
corregir lo que mide en lugar de lo medido. **La analogía del portero la puso él.**

**Drill 6.** Directo. Se cerró con la pregunta del 🎯: *¿para qué sirve el cartel
(`disabled`) si el portero ya frena todo?* Contestó primero el cómo (evalúa el booleano);
partida en *"¿quién nota la diferencia?"*, llegó a **la persona**. Se le corrigió el remate,
*"para ser más técnicos: sirve para el front"*: las dos líneas son front, y la diferencia es
para quién trabaja cada una.

### Decisiones de autoría

**El drill 5 dejaba pasar un verde de mentira, y el enunciado lo invitaba.** Decía que el
contador *"no puede subir"*, que apunta al número y no al envío. Arreglado en cuatro sitios:
el servidor fingido apunta cada viaje (`export const servidor = { viajes: 0 }`, tres líneas
en el bloque "Aquí no se toca", puesto a cero en un `beforeEach`); el test lo afirma con
mensaje propio (`viajes que le llegaron al servidor: expected 2 to be 1`); el enunciado dice
que no puede arrancar otro envío y que se comprueba en el contador y en los viajes; y la
Pista 3 trae el mensaje nuevo. Verificado contra tres variantes en archivos temporales
(starter, contador frenado, portero): fallan las dos primeras, cada una con su mensaje, y
pasa la tercera. Los temporales se borraron.

**Regla que queda: cuando lo observable es un indicador (un contador en pantalla), el test
mira además la acción de verdad.** Si no, se puede frenar el indicador sin frenar la acción.

**El drill 4 no admite señal.** Dos copias idénticas y una función compartida se comportan
igual, así que ningún test las distingue. Aplicado con su visto bueno: la cabecera lo
declara como pide la §4 (*"1 de los 6 lo pasa con el fallo dentro"*) y el enunciado lleva la
restricción (*"sin copias que puedan volver a separarse"*).

**`FormEvent` obsoleto:** sigue en el `13d`, sin tocar.

### Estado al cerrar

`exercise-13d` cerrado 9/9, 0 errores de tipos y 0 de lint en el archivo (el repo sigue en
36 errores de tipos, todos de starters sin resolver de otras carpetas). `exercise-13c`
cerrado también en lo conceptual. Toca montar el `14`, que nace partido en dos.

---

## Sesión 14 sep 2026 (2) — el `14` montado, parte 1 de 2

Montado a petición suya justo después de cerrar el `13d`. Es el capstone de la ampliación,
con la forma del `ContactForm` de Projex, y nace partido: el `14` es el formulario que
valida; el `14b`, el que envía. Sin resolver: que empiece por el drill 1.

### Qué lleva

Tres drills: los dos types y `CONTACTO_VACIO`, que es el valor inicial compartido que se cayó
del `11`; `validarContacto`, con las reglas de `ContactValidation` tal cual; y
`FormularioContacto`, con dos `<input>`, un `<textarea>` y un solo manejador. Las claves van
en inglés (`name`, `email`, `message`) y las etiquetas en español, como en el componente real.

### Decisiones de autoría

**Hoja en blanco de verdad, un paso más que el `12b`.** Allí venían los types y las firmas;
aquí solo están los nombres que busca el test: `CONTACTO_VACIO = {}`,
`validarContacto(_datos: unknown)` devolviendo `{}` y `FormularioContacto` devolviendo `null`.
Los types los escribe él porque son justo lo que le falta a Projex: 12 de los 21 errores de
`07-Contact` son la caja de errores sin forma. El starter no trae imports.

**La señal de los types está en el test, con el mecanismo del `11`.** El test importa
`DatosContacto` y `ErroresContacto` y lleva dos `@ts-expect-error`: unos datos sin `message` y
unos errores con un campo inventado. Con el starter salen dos `TS2305` y dos `TS2578`. Se
comprobó con una variante temporal de types demasiado anchos (`message?` y
`Record<string, string>`) que salen los dos `TS2578`, y con otra que un manejador tipado solo
para `<input>` pasa los tests y lo caza `TS2322` en el `onChange` del `<textarea>`. Las dos
variantes se borraron.

**La cabecera no da recuento de verdes de mentira**, porque con starters vacíos no hay
ninguno: los tres drills salen en rojo (8 de 10 tests). Lo que dice es que un type mal puesto
no rompe ningún test y que hay dos condiciones que no ve ninguna herramienta: un solo
manejador, y `CONTACTO_VACIO` escrito una sola vez. Las dos van nombradas en la solución del
drill 3.

**`SubmitEvent` en vez de `FormEvent`, solo en la pista.** La cabecera no nombra el tipo del
evento, y es el primer archivo del bloque que no amplía la deuda del tipo obsoleto. La pista
dice por qué cambia.

**`FORMA_DE_CORREO` va exportada** y marcada como intocable: la regex de Projex no tiene que
inventarla él, y al exportarla el starter no deja una variable huérfana. Un 💡 avisa del
`noValidate`: sin él, y con `type="email"`, el navegador tapa los avisos propios. El banco de
pruebas propone ese experimento para cuando termine.

**Verificado con el §8.** Solución: 10/10, typecheck y lint a 0. Starter: 8 de 10 en rojo con
los tres drills cubiertos, lint 0 y `verificar.sh` sin problemas mecánicos (enunciados de 5, 6
y 6 líneas, 90 líneas de archivo). La Pista 3 de cada drill está contrastada contra la salida
real, incluidos los mensajes de las dos variantes. Deuda: cabecera y recordatorio suman 45
líneas contra el techo de 40.

### El `14b`, por montar cuando cierre el `14`

El estado de envío `"idle" | "submitting" | "success"`, el envío asíncrono, el aviso de éxito
en `role="status"` que se va al volver a escribir, el vaciado después del `await`, y el bug
real de Projex: el botón vive fuera del `<form>` (atributo `form="contact-form"`) y no recibe
el estado, así que la protección contra el doble envío tiene que ser el portero dentro del
manejador. El test, con la regla del `13d`: mirar los viajes al servidor, no solo lo que se ve
en pantalla.

## Sesión 12 oct 2026 — `12/exercise-01` cerrado (6/6) y el `11/exercise-09` también (8/8)

### Qué se cerró

- **`12-custom-hooks/exercise-01`** (`useEffect`: cuándo corre y cuándo se repite): 6/6,
  typecheck y lint a 0. Lo hizo todo él, sin pedir ninguna pista.
- **`11-useState-useReducer/exercise-09`**: el drill 7 (`terminar` no vaciaba `datos`), que
  llevaba pendiente desde el 6 oct después de dos pistas, lo cerró solo con
  `{ ...inicial, fase: "enviado" }`. Suite completa: 1192/1192.

### Decisiones

**El drill 6 se cambió a su versión.** Quiso que el título llevara la ★ del favorito, con
`[zoom, favorito]`. Se le enseñó con una tabla que así el drill deja de discriminar ("sin
array" también pasa) y decidió mantenerla. Se ajustaron el test (ahora comprueba el texto
del título con y sin ★, y ya no cuenta escrituras), el enunciado, un aviso en las pistas y
la tarjeta del banco.

**El drill 5 se reabrió y se volvió a cerrar.** Su "¿Por qué?" era correcto, pero al
preguntarle cuántas veces se renderizaba `MapaConLupa` dijo que una. Confundía render con
efecto. Se corrigió con su propio botón `Acercar ({zoom})` como prueba y la analogía del
pintor (el render, que lo provoca cualquier setter) y el vigilante (el efecto, que mira su
lista). Respondió 4 renders. El comentario del drill 3 tenía el mismo hueco, y él mismo le
añadió el eslabón "sin array corre después de cada render".

**Tarjeta 🧪 `PruebaZoom` en el banco del 12**, temporal. Con ella vio por su cuenta que dos
efectos que escriben el mismo `document.title` se pisan, y se le dio la regla de que lo que
vive fuera de React necesita un solo dueño (el caso del `overflow` con dos modales). Se
queda hasta que él diga que se quite.

### Pendiente

Borró la línea de trazado del final del `exercise-01` (`// <EnfocarCerrar />  ·  …`). Se le
ofreció devolverla.

## Sesiones 12–15 oct 2026 — `12/exercise-02` cerrado (11/11) y `12/exercise-03` montado

### Qué se montó (12 oct, noche)

- **`exercise-02` · la limpieza de un efecto** (6 drills) y **`exercise-03` · `useRef` al
  DOM** (6 drills, con 1 error de tipos a propósito en el 4). Los dos verificados en copia
  (6/6, typecheck y lint a 0) y montados en el banco, en las secciones 02 y 03 de
  `banco/Bloque12.tsx`.

### Qué se cerró

- **`12-custom-hooks/exercise-02`**: 11/11, sin errores de tipos en el archivo y lint a 0.
  Los drills 1-5 se aprobaron el 13 oct y los 6-11 los resolvió entre el 13 y el 15.

### Decisiones

**Escalera dentro del mismo archivo.** El drill 6 original (`PreferenciaMovimiento`) lo
escribió con el mismo fallo del drill 3 (quitar el listener con una flecha nueva) y dijo
que estaba en blanco: entendía la idea en prosa, no en código. A petición suya se metieron
los drills 6-10 en el mismo archivo (`copia === avisar`, el tablón de mentira, `document`
sin React, `AvisarClics` en un efecto y qué es la consulta), con la analogía del guardarropa
(la constante es el ticket). El viejo 6 pasó a ser el 11, y lo cerró sacando la flecha a
`actualizarPreferencia` y explicando bien por qué el array va vacío. El archivo queda en
344 líneas, por encima del techo, aceptado por ser una escalera.

**Los dos resbalones de siempre, en el 3 y el 5.** En el 3 explicó bien el porqué pero dejó
la constante sin cambiar. En el 5 respondió 2 sin el eslabón "sin limpieza", y lo cerró
cuando se le preguntó por su propio drill 2.

**Comentarios corregidos a petición suya** en el 11: el estado no "parte en false", parte
con lo que diga `.matches` al montar; y `"change"` avisa en los dos sentidos, no solo
hacia `true`. En el 8 se le señaló que `alHacerClic` ya es una referencia con nombre y se
podía pasar tal cual, sin envolverla.

### Pendiente

El `exercise-03` (`useRef` al DOM), montado y sin resolver: 0/6.

## Sesión 15 oct 2026 (2) — dos escaleras nuevas en el 12, y el `03` en 5/13

### Qué se montó

- **`exercise-02` · ESCALERA 2, un temporizador de principio a fin (drills 12 a 21).** La
  pidió él después de repasar con ChatGPT el flujo del temporizador, en las mismas cuatro
  fases: el montaje, sigue montado, el desmontaje y el array. Sale de su propio código: el
  aviso "AVISO: Proyecto Demo" del `PortfolioItem` de Projex. Seis predicciones (12, 14,
  16, 17, 19 y 20) y cuatro de código (13, 15, 18 y 21); el 21 es su `PortfolioItem` desde
  cero. Los tests usan `vi.useFakeTimers` y `vi.getTimerCount()`.
- **`exercise-03` · ESCALERA, ¿en el manejador o en un efecto? (drills 6 a 12).** La pidió
  porque "el drill 6 estuvo pesado". Su `MapaConRetorno` pasa a ser el **13**, con su código
  tal cual. Cubre todo lo que pedía: el setter no pinta en el acto (6), la ida en un efecto
  (7), dónde queda el foco si nadie lo mueve (8), por qué un `else` en el efecto corre al
  montarse (9), la bandera del primer montaje contra StrictMode (10), clasificar casos con
  un `Record` (11) y un caso fuera del modal, `LimpiarBusqueda` (12).
- Las dos verificadas en copia: soluciones en verde, cada starter en rojo, typecheck y lint a
  0. En el 21 del 02 se probaron además las soluciones equivocadas más probables, y fallan.

### Qué se cerró

- **`exercise-02`**: drills 1-11 (commit `042fb`). Queda la escalera 2.
- **`exercise-03`**: drills 1 a 5. El 4 lo reabrió él ("no entiendo el 4"): esperaba que al
  abrir el foco se moviera solo, y no veía que "Ir al mapa" manda el foco al panel en vez de
  recibirlo.

### Decisiones

**El test del 13 del 03 ahora mira el montaje, dentro de `StrictMode`.** Su primer intento
metía la vuelta a "Abrir mapa" en el efecto con un `else`, que corre también al montarse y
roba el foco. El segundo lo esquivaba con una bandera en un ref, y en `pnpm dev` el ensayo de
StrictMode la deja sin efecto. Los dos pasaban el test viejo; era un hueco del test, no suyo.

**Su porqué del drill 3 hablaba de tiempo** ("milésimas de segundo") y se corrigió a orden:
el render describe, React mete el elemento y llena `.current`, y después corren los efectos.
A petición suya se reescribió esa línea de su comentario.

**No se montaron el 04, el 05 y el 06**, aunque los pidió: el contrato del coach dice que no
se monta el siguiente hasta cerrar el actual, ni más de dos por delante, y el 02 y el 03
siguen abiertos.

### Pendiente

Las dos escaleras: del 12 al 21 del 02, y del 6 al 13 del 03. Y la pregunta de cierre del
drill 3 del 03: con el `console.log` dentro del efecto, ¿qué imprime?

## Sesión 16 oct 2026 — la escalera 2 del `02` en verde (21/21), sin cerrar

### Qué se cerró

- **`exercise-02`, drills 12 a 21**: 21/21, typecheck y lint a 0. El archivo **no se da
  por cerrado** todavía: falta el porqué del `return;` temprano del 21 (ver Pendiente).

### Decisiones

**El drill 12 dejó el archivo sin tests un rato.** Descomentó el `Aviso` de lectura y le puso
una trace line ejecutable, `Aviso({ registrar: … })`. Llamar a un componente con hooks fuera
de React lanza "Invalid hook call" al importar: 0 tests en todo el 02 y `pnpm dev` en blanco.
Lo arregló él volviéndolo a comentar. En los componentes, la trace line va como JSX comentado.
En el 19 repitió el descomentado, pero sin llamarlo: solo saltó un `TS6133`, y lo volvió a
comentar.

**En el 14 y el 17 se le corrigieron dos ideas.** En el 14 generalizaba que "la limpieza solo
corre al desmontar"; vale con `[]`, no con un array que cambia (su drill 4 y el 20). En el 17
creía que un componente desmontado se vuelve a pintar cuando el temporizador llama al setter;
lo sacó solo con la línea del hotel de la teoría: el teléfono suena en una habitación vacía.

**El test del 15 se ajustó a su texto** ("Me gusta 0 likes" / "Me gusta 1 like"), como pidió.
Queda sin aplicar un hueco del test: con `useState(false)` el 15 y el 18 salían en verde.

**A petición suya se corrigieron solo comentarios del archivo**: dos que decían algo incorrecto
(el efecto no corre al desmontar, corre la limpieza; "puede" donde es seguro), erratas y la
sangría de los bloques de lectura del 12 y el 19.

### Pendiente

- **El `return;` temprano dentro del efecto.** Su respuesta fue "no programa otro temporizador
  porque `setShowDemoMessage` cambió su estado", la mitad: falta a qué valor lo cambió y qué
  hace `if (!showDemoMessage) return;` con ese valor. Tiene una tabla por rellenar (1ª vez
  frente a los 3 segundos) y dijo que **quiere reforzarlo** antes de seguir.
- El `exercise-03`, del 6 al 13, y la pregunta de cierre del drill 3.

## Sesión 17–19 oct 2026 — el `exercise-00` del 12, el ciclo de vida (9/9)

### Qué se montó y se cerró

- **Diagnóstico suyo:** lo que lo estancaba en `useEffect` era no entender el ciclo de vida
  del componente. Se montó `12-custom-hooks/exercise-00` (montar, actualizar, desmontar)
  delante del 01, con el 02 y el 03 en pausa: 7 predicciones y 2 de código (6 y 8, en el banco).
- **9/9, typecheck y lint a 0.** Aprobados el 1, el 2 y del 4 al 9. El 3, en verde sin aprobar.

### Decisiones

**Las predicciones no van al banco.** Verlas vivas daría la respuesta en vez de deducirla. Se
le ofreció montarlas después de contestar, avisando de que StrictMode duplica registros en dev.

**El 5 se aprobó con su porqué tal cual** ("se desmonta… no se registran más eventos"), tras
tres rondas, porque lo dio por definitivo. Se le dejó dicho el eslabón: al desmontar, React no
llama a `Mapa`, y los dos `registrar` viven dentro de esa llamada.

**El 6 y el 8, bien a la primera.** En el 6 subió el zoom al padre; en el 8 derivó el título de
la prop, sin copiarlo al estado y sin efecto.

**El 9 contesta el pendiente del 21 del 02** (el `return;` temprano). Corrección que se le hizo:
lo que no se programa es el temporizador; el efecto sí corre, y lo prueba su quinto registro.
Con esto el 02 se queda sin pendientes de contenido.

**Al escribir sus trazas reescribe el enunciado.** En el 5 y el 9 borró "contados como en
producción", y en el 9 le añadió un `registrar` al código de lectura que duplicaría un registro.

### Pendiente

- **El 3:** el comentario explica por qué son 2 renders, pero no contesta "¿cambia algo de lo
  que ves dentro de `Info`?". En el chat dijo que no cambia nada; falta el porqué en el archivo.
- Restaurar el bloque de lectura del 9 (ofrecido, sin respuesta).
- El `exercise-00b` (identidad, `key` y el ciclo completo) sin montar, y el `exercise-03`, del 6
  al 13.

## Sesión 19 oct 2026 (tarde) — el `00` cerrado (9/9) y el `00b` montado (0/9)

### Qué se cerró

- **`exercise-00`, drill 3**: el último pendiente. Su porqué: no cambia nada porque `Info` no
  depende de ningún estado ni prop que cambie. Se le añadió el eslabón: misma descripción →
  React no toca la página (render sí, commit no). El 00 queda **cerrado, 9/9**.

### Qué se montó

**`exercise-00b` — la identidad** (lo eligió él: cerrar el 3 y montar el 00b antes de volver
al 03). Tres teorías: tipo y sitio, la `key`, y el ciclo completo (pinta el nuevo → limpieza
del viejo → efecto del nuevo). Los drills salen de su código: su `PortfolioItem` real,
recortado, lo comparten el 5, el 6 y el 9, y la cabecera recuerda sus dos `key` de Projex
(la de `Routes` y la del `.map` del Portfolio). 7 predicciones y 2 de código (6 y 9, en el
banco). Verificado en copia: soluciones 9/9, código de lectura ejecutado, starters 9 rojos,
typecheck y lint a 0. 281 líneas, sobre el techo, por el código de lectura.

**El 3 es predicción y no código a propósito**: un componente definido dentro de otro hace
saltar `react-hooks/static-components` en el lint del cuaderno, y un starter no puede romper
el lint.

### Pendiente

- El `00b`, desde el drill 1. El `03`, del 6 al 13, sigue en pausa hasta cerrarlo.

## Sesión 19 oct 2026 (noche) — el `00b` cerrado (9/9)

### Qué se cerró

- **`exercise-00b`, la identidad: 9/9**, typecheck y lint a 0. Con el `00` (9/9), los dos
  archivos del ciclo de vida quedan cerrados en dos días. Tarjetas 6 y 9 del banco → resueltas.

### Decisiones

**El 1 salió rojo y lo arregló él.** Escribió la TRAMPA de la Teoría 1 casi literal ("es un
componente diferente, aunque del mismo tipo"): trataba la prop `etiqueta` como identidad. Con
su frase al lado de la DEFINICIÓN lo corrigió, aunque primero dejó la constante sin cambiar.

**El 2 y el 3 se aprobaron con el porqué incompleto**, por decisión suya de seguir. En el 2 le
faltó el sitio (dijo la misma frase que en el 1, ahora verdadera, sin el motivo). El 3 costó
cinco rondas: entendía el desmontaje del `Campo`, pero no que con el `<input>` se va el foco y
las teclas siguientes no llegan. Se le ofreció la demo viva en el banco (necesitaría desactivar
`react-hooks/static-components` en esa tarjeta), sin respuesta.

**Del 4 al 9, casi todo a la primera.** El 4 explica el "Volver a montar" que el 16 oct no
entendía. El 6, "de una". En el 7 puso la limpieza vieja antes de pintar la nueva y un
"desconecta sur" copiado del 02; lo reordenó con el plano y el obrero del 00, y sin caer en la
trampa de su drill 17 del 02 (un solo "pinta norte"). El porqué del 8 separa por fin "el efecto
se repite" de "el componente es nuevo", aunque dejó la constante en 0 hasta el final.

**Preguntó por qué React pinta antes de limpiar.** Se le dio la secuencia render → comparar →
tocar la página → limpiezas → efectos, y el extra de que un render se puede descartar.

### Pendiente

- El `exercise-03`, del 6 al 13: lo siguiente.
- Ofrecido y sin respuesta: corregir los comentarios del 2 (el sitio) y del 3 (el foco).

## Sesión 19-20 oct 2026 — el `03` cerrado (17/17), con una escalera 2 de refuerzo

### Qué se cerró

- **`exercise-03`, del 6 al 13.** El 6 salió al 2º intento: creía que la ✕ ya estaba en el
  DOM cuando corre el manejador. El 7, el 8, el 10, el 11 y el 12 salieron a la primera. El 8 es
  el mismo hecho del foco que en el 3 del 00b costó cinco rondas. El porqué del 9 lo contestó en
  el chat ("no hay forma de saberlo"). El 13 llevó cuatro intentos y, ya en verde, lo frenó él:
  a "¿por qué ya no hace falta la bandera?" contestó *"No sé. Tengo que reforzar eso"*.
- **Escalera 2, del 14 al 17** (ver abajo). El 14 salió al 2º intento (`enfoca: 1`). En el 15
  el porqué se saltaba el `else` de la 2ª pasada, y Claude corrigió solo esa frase porque él lo
  pidió. El 16 se aprobó con el porqué "más simple" y el eslabón dicho: la pasada que frena la
  bandera tampoco iba a hacer nada. El 17, a la primera. Pregunta de cierre contestada: en
  producción hay una sola pasada y se la come la bandera.
- **El 03 queda cerrado en 17/17**, con typecheck y lint a 0. Tarjetas 7, 12, 13 y 17 del banco
  → resueltas.

### Qué se montó

**Escalera 2, "la libreta y la foto"** (drills 14-17, debajo de su 13 y a petición suya). La
teoría: que un efecto corra no quiere decir que haga algo. El `if (abierto)` mira la foto, que
es igual en las dos pasadas de StrictMode. La bandera es una libreta que la 1ª pasada le cambia
a la 2ª. 14, 15 y 16 son predicciones sobre su 13 y su versión vieja. El 17 es código: un mapa
que nace abierto, como su `MapModal` real, donde la bandera deja la ✕ sin foco en producción
(es el 10 al revés). Verificado en copia: soluciones 17/17, código de lectura ejecutado, y las
alternativas `else` e "ida en el manejador" en rojo. 538 líneas, aceptadas por ser escalera.

**Banco:** en la tarjeta 17 están los dos mapas lado a lado, `true` y `false`, como pidió él.
En `pnpm dev` el starter se ve igual que la solución. Se le ofreció una copia fuera de
StrictMode para ver el fallo de producción, y no la pidió.

### Decisiones

**Su diagnóstico: los flujos los entiende y lo que le confunde son los términos** (bandera,
montaje, render, re-render). Los archivos le dan la razón: las predicciones salen bien, y el
fallo está en la prosa ("el efecto no se ejecuta" cuando corre y es el `if` el que no deja
pasar). Se le dio un glosario con una sola analogía, la casa: el plano, la obra, el vigilante y
su libreta.

**Dos fallos del material, de Claude.** La tarjeta 7 del banco daba la respuesta del 8, y se
quitó antes de que la viera. En el 13, una tabla decía que sus dos líneas nuevas "no servían
de mucho"; la del manejador de la ✕ estaba en el sitio bueno con el ref equivocado. La borró
por esa frase, y eso le costó una ronda.

**Hueco conocido del test del 17:** dejar la bandera arrancando en `useRef(!abiertoAlInicio)`
también pasa. Si aparece, se le pregunta.

### Pendiente

- Siguiente según el plan de la 12: montar el `exercise-04` (eventos nativos: `KeyboardEvent`,
  `target` vs `currentTarget`).
- Ofrecidos y sin respuesta: la copia del 17 fuera de StrictMode, y corregir los comentarios
  del 2 y del 3 del 00b.

## Sesión 20 oct 2026 (cierre) — el `04` montado (0/8): el `MapaQueNaceAbierto`, pieza a pieza

### Qué se montó

**`exercise-04` — el 17 del 03, desarmado.** Lo pidió él porque le pareció el componente más
complejo de la 12, y dejó a criterio de Claude cuántos archivos montar. Se montó uno. Tres
teorías: cuándo corre cada línea (render, efecto o manejador, con la casa de la sesión
anterior), la película entera (render → página → efectos, el manejador fuera de la cadena, y
StrictMode separado en doble render y ensayo de efectos) y armarlo tú (tres preguntas por cada
trabajo). 7 predicciones sobre su propio 17, una de ellas con un `MapaConRegistros` de lectura,
y un drill de código: `BuscadorQueNaceAbierto`, con las tres piezas del 17 mal puestas.
Verificado en copia: 8/8 con soluciones, lecturas ejecutadas, y cuatro soluciones a medias del
8 en rojo. Starters 8 rojos, typecheck y lint a 0. 271 líneas, cabecera 40.

**Banco:** sección 04 con la tarjeta 8, con los dos casos (`true` y `false`) lado a lado. A
diferencia del 17, este starter sí se ve roto en `pnpm dev`.

### Decisiones

**Nació como `03b` y se renombró a `04`.** Claude lo separó por su cuenta, para no meter dos
conceptos en un archivo, cuando él había pedido que el siguiente archivo empezara con la
escalera. Él esperaba el 04, y eligió renombrarlo. **Plan renumerado:** 05 eventos nativos ·
06 focus trap · 07 su `useMediaPreferences` · 🏁 el `MapModal`.

### Pendiente

- El `exercise-04`, desde la Teoría 1. Sin commitear.

## Sesión 21 oct 2026 — el `04` rehecho: de predicciones a drills de código

### Qué pasó

Empezó la versión de predicciones. **Drill 1 aprobado** al 2º intento: a, b y c bien a la
primera; la d la puso como "manejador" (confundió *instalar* el `onClick={cerrar}` con que
*suene*), y al 2º la dejó en render con un comentario por línea correcto. Preguntó **quién**
evalúa el `abierto &&`: JavaScript, cuando React llama a la función (se corrigió la Solución
de las pistas, que decía "React la evalúa"). **Drill 2 en verde** ("sigue abierto") con un
porqué que describía el qué sin el mecanismo. Al pedirle el eslabón:

> "No me están sirviendo este tipo de drills. No estoy entendiendo."

> "Podrían ser drills de código como siempre lo hemos hecho. [...] Aprendo viendo el código
> correr y entendiendo qué pasa en cada etapa. Me imagino un drill con código roto,
> arreglarlo y explicar abajo el por qué."

Y pidió drills iniciales de `.current` y `focus()`. La evidencia ya estaba: el concepto del
drill 2 (`useState(prop)` ignora la prop nueva) lo había resuelto en código en el drill 8 del
00, y en predicción se atascó.

**Sus respuestas a la versión de predicciones**, para que no se pierdan:
- 1 · `{ a: "render", b: "efecto", c: "manejador", d: "render" }` (aprobado). Su comentario de
  la d: *"se ejecuta durante el render, pero el botón solo se renderiza si abierto es true, y
  su manejador onClick se ejecutará cuando el usuario haga clic en él"*.
- 2 · `"sigue abierto"` (verde, sin aprobar): *"el estado interno del mapa no se actualiza
  automáticamente con la nueva prop"*. Eslabón explicado sin pregunta: `useState` solo mira su
  argumento con el cajón vacío.
- 3 · a medias, sin entregar: `{ a: "la ✕", b: "la ✕", c: "null" }`.

### Qué se montó

**`exercise-04` — `.current` y `focus()`, viéndolos correr** (0/8). Ocho drills de código,
cada uno con su `// ¿Por qué?` debajo y trazas `console.log` comentadas en render, efecto y
manejador. Teoría 1, el ref es una caja: 1 `EmpezarContacto` (`nombreRef.focus()` sin abrir la
caja) · 2 `EscribirMensaje` (`.current.focus()` sin `?.`; `!` prohibido y declarado) · 3
`CorregirCorreo` (ref enganchado al campo equivocado) · 4 `MeGusta` (contador en un ref; en el
banco salta al repintar el padre). Teoría 2, cuándo hay algo dentro: 5
`FormularioQueNaceEnfocado` (`focus()` suelto en el render: nace sin cursor y lo roba al
escribir en Correo) · 6 `NotaRapida` (`focus()` tras el setter en el manejador) · 7
`AvisoDescartable` (la vuelta en el efecto roba el foco al montarse). Armarlo tú: 8
`BuscadorQueNaceAbierto`, el mismo de antes.

Verificado en copia: 8/8 con soluciones, typecheck y lint a 0. Soluciones a medias en rojo:
el 5 sin array, el 6 con `[]` y el 7 con bandera (el 6 sin `if` pasa, y la Solución lo
explica). Starters: 7 rojos + el 2 en verde con `TS18047`; tipos en el 1 y el 2; lint
(`react-hooks/refs`) en el 4 y el 5. Cabecera 40, 327 líneas (por encima del techo: son 8
componentes con JSX). **Banco:** 8 tarjetas en la sección 04, con demos para el 4 (Repintar
el padre), el 5 y el 7 (montar con `key`); comprobado que cada starter enseña su fallo.

### Pendiente

- El `exercise-04` nuevo, desde la Teoría 1. Sin commitear (el 04, el banco y este README).

## Sesión 22 oct 2026 — del 1 al 6 del `04`, y una escalera para el 7 y el 8

### Qué pasó

Aprobados del 1 al 6 (6/13 con la numeración nueva). Lo que costó, drill a drill:
- 2 · arregló con `!` (prohibido en el enunciado) aunque su propio comentario explicaba que
  `!` solo calla y `?.` comprueba. Al tercer intento, `?.`.
- 3 · su porqué describía el arreglo, no el fallo; una pregunta con el código de antes al lado
  y lo contestó bien en el chat: *"el atributo ref={correoRef} estaba en el input de Nombre"*.
- 4 · `useState` bien, pero con un ref espejo copiado en un efecto (dos casilleros con el mismo
  número). Su "Repintar el padre no hace nada" era el arreglo funcionando: la demo solo enseña
  algo con el starter. Tarjeta aclarada.
- 5 · `ref={inputRef}` en los dos campos (la caja se quedó con Correo). Arreglado al segundo.
- 6 · dejó el `focus()` del starter en el manejador y no sabía por qué fallaba. Explicado sin
  pregunta: la ref no estaba mal, el **momento** sí (línea de tiempo con el buzón). Cerró él:
  *"Por eso se usa el useEffect con referencia a abierta. Para que todo vaya en orden"*. El
  porqué lo escribió Claude a petición suya.
- 7 · lo intentó con una bandera (la misma del starter del 8), rojo por StrictMode. Su frase:
  *"Con el 7 toqué el techo"*, y pidió drills para hacer el 7 y el 8 por su cuenta, en el
  mismo archivo.

Patrón de la sesión: el porqué describe el arreglo, no el fallo (4 de 6 drills).

### Qué se montó

**Escalera "el efecto también corre al nacer"**, drills 7 a 11, con su bloque de teoría (el
vigilante: la ronda al nacer, la foto y la libreta). 7 `FiltrosConVuelta` (la vuelta en el
manejador, sin efecto) · 8 `MenuQueRobaAlNacer` (la vuelta en un efecto con `if (!abierto)`
roba al nacer) · 9 `MenuConBandera` (con bandera: en producción funciona, en `pnpm dev` roba)
· 10 `ContactoQueNaceAbierto` (la ida con bandera: naciendo abierto falla en producción) · 11
`ConfirmarEnvio` (ida y vuelta en el sitio cambiado). Su 7 y su 8 pasan a ser el **12 y el
13**, dentro de "ARMARLO TÚ"; su intento del 12 se movió sin tocarlo.

Verificado en copia (`src/__verif__`, borrada): 13/13 con soluciones, typecheck y lint a 0.
Los 5 starters nuevos, rojos con su mensaje; compilan y el lint calla. Cabecera 40, 599
líneas (muy por encima del techo, pero lo pidió en el mismo archivo). **Banco:** 5 tarjetas
nuevas; `MontarAlPulsar` (Fragment con `key`) para el 8 y el 11, y `DosMontajes` para el 9 y
el 10: monta el componente en `pnpm dev` o en una raíz de React aparte sin StrictMode, "como
en producción". Comprobado en Chrome que cada starter enseña su fallo y que al cargar la
pestaña nadie roba el foco.

### Pendiente

- La escalera, desde el 7. Luego el 12 y el 13. Sin commitear (el 04, el banco y este README).

## Sesión 23 oct 2026 — la escalera del `04` y sus dos drills: `exercise-04` CERRADO (13/13)

### Qué pasó

Del 7 al 13 en una sesión. Typecheck y lint a 0 en todo el archivo.
- 7 · código a la primera. Su primer comentario decía que el foco se movía "después de cerrar
  el panel" (el setter como si fuera inmediato); lo corrigió con el buzón del 6. Se quejó, con
  razón, de que la pregunta comparaba con el starter del 6, que ya no estaba en el archivo:
  *"Me estás pidiendo que explique algo en base a una respuesta lista y una pieza que debería
  recordar"*. Desde ahí, el código roto se le pone delante en el chat al pedirle el porqué.
- 8 · a la primera, código y porqué: *"al nacer, el efecto corre con abierto = false, y al
  cerrarse, también"*. En el 9 del 03 esa idea le costó una ronda.
- 9 · dejó la bandera (muerta: frenaba una pasada que no iba a hacer nada); al quitarla, el
  porqué no le salía. Explicado con montaje (1 vez) frente a pasada del efecto (1 en
  producción, 2 en `pnpm dev`). El porqué lo escribió Claude a petición suya.
- 10 · código a la primera. Su porqué culpaba a `abierto` (*"si abierto es false en esa
  pasada"*); con el starter numerado lo cerró él: *"no se llega porque lo corta el return del
  primer if"*. Ya explica por la bandera.
- 11 · tres intentos en rojo (la vuelta sin poner; luego en el `else` del efecto = el bug del
  8). *"Ya me quemé"*, pero quiso seguir. Lo desatascaron **pasos de uno en uno mirando el
  banco**: montar → ¿dónde queda el anillo? → quitar el `else` → … Siete pasos, todos
  contestados a la primera.
- 12 · bandera fuera y vuelta en el manejador; el efecto enfocaba el botón recién pulsado (no
  hacía nada) y lo cambió por una ida a "Descartar". Porqué con su frase, anotado por Claude.
- 13 · **a la primera**. Solo sobraba una línea muerta del starter en el `onClick` de "Abrir".
  Su porqué recorre los cuatro casos de su versión.

Evidencia: ayer *"con el 7 toqué el techo"* y pidió la escalera para hacer el 12 y el 13 solo.
Hoy los hizo, el 13 sin ayuda.

### Qué se montó

Nada nuevo. Banco: chips del 7 al 13 → `resuelto`.

### Pendiente

- Planificar y montar el `05` (eventos nativos: `KeyboardEvent`, `target` vs `currentTarget`),
  el `06` (focus trap) y el `07` (su `useMediaPreferences`), y después el 🏁 MapModal.

## Sesión 23 oct 2026 (tarde) — plan nuevo hasta Projex, y el `05` montado (0/7)

### Qué pasó

Al planificar lo que queda se revisaron su `MapModal` y su `useMediaPreferences`, y se buscó
en el cuaderno qué tiene ya visto. El "05 · eventos nativos" del plan sobraba: el
`target === currentTarget` del fondo es literalmente el 10/07 (línea 199), los dos
`KeyboardEvent` son el 10/03, el listener en `document` el 12/02, y `preventDefault` y
`shiftKey` salen en el 10. **Plan nuevo, aprobado por él:** 05 · el focus trap (los 3
`TS18048` de Projex) · 06 · el modal que nace abierto (guardar `document.activeElement` y
devolverlo en la limpieza; ahí la vuelta va en el efecto, al revés que en el 04) · 07 · su
custom hook, `useMediaPreferences`, con el `.d.ts` de `Navigator` dentro (los 3 `TS2339`) ·
🏁 el `MapModal` reescrito por él. Projex tiene hoy 6 errores de tipos.

### Qué se montó

**`exercise-05` · el focus trap.** TEORÍA 1 la lista de enfocables → 1 `IrAlPanel` (sin el
genérico de `querySelectorAll`: `TS2339`, verde de mentira) · 2 `PrimerResultado` (`lista[0]`
sin proteger: `TS2532` + `TypeError` sin resultados) · 3 `UltimoResultado` (comprueba
`length` y TypeScript sigue avisando: el `TS18048` de su Projex, verde de mentira). TEORÍA 2
dar la vuelta (la pista de atletismo; trampa: Shift+Tab es la misma tecla) → 4
`MapaConVuelta` (sin `preventDefault`) · 5 `MapaEnLosDosSentidos` (el starter es la solución
del 4: no mira `shiftKey`) · 6 `MapaSinAtascos` (`preventDefault` arriba del todo). ARMARLO
TÚ → 7 `MapaDeProjex` (su `MapModal` con el Escape y la trampa en blanco, incluida la rama
del foco que anda fuera).

Verificado en copia (`src/__verif__`, borrada): solución 7/7, typecheck y lint a 0; cuatro
versiones a medias del 7 (sin `contains`, `preventDefault` arriba, sin `!shiftKey`, sin la
rama de Shift) salen rojas. La de sin `!shiftKey` pasaba: se añadió al test el Shift+Tab desde
el último. Starters: 5 rojos, 3 errores de tipos (1, 2 y 3), lint 0; cuadra con la cabecera.
360 líneas (sobre el techo: el 4, el 5 y el 6 repiten el mismo listener). Las preguntas del
`¿Por qué?` se responden con el código ya arreglado delante. **Banco:** sección 05, 7
tarjetas; comprobado en Chrome que se pinta sin errores y que el starter del 4 deja el foco
en "Copiar dirección".

### Pendiente

- El `05` desde la Teoría 1. Sin commitear (el 05, el banco y esta entrada).

## Sesión 24 oct 2026 — el focus trap del 1 al 7: `exercise-05` CERRADO (7/7)

### Qué pasó

Typecheck y lint a 0 desde el drill 3. El código de los siete le salió sin abrir las pistas;
lo que costó fueron los porqués.
- 1 · el genérico `querySelectorAll<HTMLElement>`, solo: la misma forma que el
  `useRef<HTMLDivElement>` de la línea de arriba, que aprendió en el 03.
- 2 · porqué con el arreglo (*"faltaba preguntar si esa posición existía"*), sin nombrar
  `undefined`; aprobado con la tabla de los dos avisos (TypeScript antes, el navegador al pulsar).
- 3 · *"en TypeScript sí se puede colar un undefined"*: mezclaba lo que cree TypeScript con lo
  que pasa en el navegador. Con la tabla de los dos mundos lo cerró él: el `?.` protege **a
  TypeScript**.
- 4 · el orden bien (el Tab del navegador va después del `focus()`), pero decía que el foco
  salía del panel; el eslabón: el navegador mueve desde donde **esté** el foco, por eso acababa
  en "Copiar dirección".
- 5 y 6 · los dos primeros porqués eran el del 4 con otras palabras (en el 6, que el starter
  no tenía `preventDefault`, cuando lo tenía arriba). Los dos se desatascaron con el starter
  numerado ①②③ y una pregunta.
- 7 · el 1º intento era el manejador del 6 pegado, con su `!contains → return`: el foco de
  fuera no entraba. Al 2º, la rama del foco de fuera antes de los bordes: 7/7. El porqué
  contaba qué hacía el código; no sabía qué era "el panel del banco" (explicado con el dibujo
  de las tarjetas) y lo cerró él: *"no puede andar fuera del modal, desaparecería"*. Eslabón:
  eso no viene de serie, lo consigue la rama del `contains`.

**`exercise-05` CERRADO (7/7)**, typecheck y lint a 0; `verificar-ejercicio` pasada (único
aviso: 522 líneas, por sus comentarios). Projex ya tiene en este archivo la trampa que le quita
sus tres `TS18048`.

Los desajustes de sus porqués del 3, 4, 5 y 6 los corrigió Claude a petición suya, tocando
solo esas frases.

### Qué se montó

Nada nuevo. Banco: chips del 1 al 7 → `resuelto`. El porqué del 7 y dos comentarios de su JSX
(tenían el orden cambiado: la × es el primero) los escribió Claude a petición suya.

### Pendiente

- Marcado sin tocar: el comentario del 4 que dice que el efecto corre "al montar y desmontar"
  (al desmontar corre la limpieza).
- Después, montar el `06` (el modal que nace abierto).

## Sesión 24 oct 2026 (tarde) — el `06` y el `07` montados (0/6 y 0/4)

### Qué pasó

Pidió "los siguientes archivos": se montaron los dos que permite el contrato, el `06` y el
`07`. El 🏁 no se monta, porque es reescribir su `MapModal` en Projex. Para diseñarlos se
releyeron su `Contact.tsx` y su `useMediaPreferences.ts`: Projex sigue en 6 errores de tipos,
los tres `TS18048` del focus trap (ya resueltos en el `05`) y los tres `TS2339` de `navigator`.

### Qué se montó

**`exercise-06` · el modal que nace abierto.** TEORÍA 1 `instanceof` (cumple el 🔭 del 10/07)
→ 1 `devolverFoco` (`elemento.focus()` con `Element | null`: `TS18047` + `TS2339` + `TypeError`
con `null`) · 2 `MenuQueSeCierraFuera` (`contains(event.target)`: `TS2345`, verde de mentira).
TEORÍA 2 nacer abierto, morir cerrado (el marcapáginas; trampa: copiar el 04 y poner la vuelta
en un manejador) → 3 `ContactoConDosEntradas` (la vuelta en el padre, copiada del 04; "Cómo
llegar" vive en `Pie`, como su `ContactInfo`; el test monta además el modal suelto, así que la
vuelta tiene que hacerla el modal) · 4 `MapaConMarcapaginas` (anota el foco después de la ida)
· 5 `MapaSobreElMenu` (devuelve el `overflow` a `""` con un menú que ya lo bloqueaba).
ARMARLO TÚ → 6 `MapModalDeProjex` (su modal: ida, vuelta y `overflow`, con tres salidas).
313 líneas.

**`exercise-07` · su custom hook.** TEORÍA 1 un custom hook (la receta) → 1
`prefiereMenosMovimiento` (sin `use`: solo lo marca el lint, `rules-of-hooks`) · 2
`FondoDelContacto` (una copia vieja sin limpieza: usar el hook). TEORÍA 2 contarle a
TypeScript lo que falta (`declare global` + fusión de interfaces; ejemplo con `deviceMemory`)
→ 3 `ahorraDatos` (`navigator.connection.saveData`: `TS2339` + `TypeError` sin `connection`).
ARMARLO TÚ → 4 `useMediaPreferences` (su hook tal cual: los tres `TS2339` de Projex, y el
primer render siempre `false`, que pinta el vídeo un instante). 224 líneas.

Verificado en copia (`src/exercises/__verif__`, borrada): soluciones 6/6 y 4/4, typecheck y
lint a 0. Starters: 06 con 5 rojos y 3 errores de tipos; 07 con 3 rojos, 4 errores de tipos y
2 de lint. Cuadra con las dos cabeceras. Se probaron nueve soluciones a medias (el padre que
anota quién abrió, un ref devuelto en la ✕, el `overflow` a `""`, el marcapáginas tarde, la
declaración sin `?`, el valor inicial sin el ahorro de datos…), y todas salen rojas.

Tres cosas aprendidas al montar:
- **`declare global` es de todo el proyecto.** La copia resuelta del 07 tapaba los errores del
  starter: hubo que apartarla para ver los `TS2339` de verdad.
- **El lint del cuaderno NO marca el `updatePreferences()` de su hook** (la memoria decía que
  sí). Lo que sí falla es el primer render, y eso lo mira el test.
- **Cerrar el modal con un clic en el fondo deja el foco en `<body>`**, aunque la limpieza lo
  devuelva: el `mousedown` del navegador lo mueve después. Comprobado en jsdom y en Chrome. Por
  eso el test del 6 no mira el foco tras el fondo, y la solución de las pistas lo explica.

**Banco:** secciones 06 (tarjetas 2-6) y 07 (1-4), con el `overflow` del body en vivo y, en el
4 del 07, lo que devolvió el hook en su primer render. Probadas en Chrome: el starter del 3 del
06 devuelve el foco a "Ver mapa", el 5 deja el `overflow` vacío con el menú abierto, y la
solución del 6 (montada un momento en el banco) vuelve con Escape y se queda en `<body>` con el
fondo.

### Pendiente

- El `06` desde la Teoría 1, y después el `07`. Sin commitear (el 06, el 07, el banco y esta
  entrada).

## Sesiones 25–26 oct 2026 — todo el cuaderno al formato compacto (spec v4)

### Qué pasó

El 25 oct compactaste a mano el `12/exercise-06` («se ve más profesional») y pediste replicar
esa estructura en todo el cuaderno, también en lo ya terminado. La spec subió a v4
(`docs/AUTORIA-DRILLS.md` §1 y §5). En tres sesiones se convirtieron los bloques del `01` al
`12`: 134 archivos de ejercicio. El `11/exercise-10` no se tocó: es tu formulario completo, sin
drills, y sus comentarios son tuyos.

### Qué se hizo

- **Cabecera v4** en cada archivo: título `· bloque NN`, 📌 si toca, 🎯, 🟢, 🗺️ y `▸` con las
  prohibiciones **originales** de cada uno. Techo de 40 líneas.
- **Enunciados:** cada `// N)` pasó a un `/* */` encima de su código. Las trace lines y tus
  notas siguen como `//`, en su sitio (las que iban sangradas se protegieron a mano).
- **FASE 1 (bloques 01–08, otra generación):** la teoría vivía entera en la cabecera
  (EXPLICACIÓN, ANALOGÍA, EJEMPLO, CUÁNDO USAR, 🔧, 💼, OJO). Se repartió en bloques
  `▸ TEORÍA` pegados a sus drills, con DEFINICIÓN, SINTAXIS, 🧠, ⚠️ TRAMPA y 💡, y los
  diagramas de flechas pasaron a `pieza → qué es`. Las escaleras de refuerzo conservan su
  nombre (C1, R1, E1…), porque los drills las citan así.
- **Ni una línea de código cambiada.** Cada archivo pasó un verificador que compara con `HEAD`
  el código (el AST sin comentarios) y comprueba que tus `//` sigan palabra por palabra en los
  comentarios nuevos.

### Correcciones de paso

- **`05/exercise-07`:** la teoría vieja decía que, sin `x is string`, el `filter` deja
  `(string | null)[]`. Con TS 6.0.3 ya no es así: desde TS 5.5 el predicado se deduce solo.
  Ahora explica cuándo se rompe esa deducción (`(x): boolean`, `filter(Boolean)`).
- Las MAYÚSCULAS de énfasis de los enunciados pasaron a minúscula (el formato v4 no las usa),
  salvo siglas e identificadores.

### Resultado

- Verificador: 131/134 en verde. Los 3 avisos son intencionados: `11/08` («en el banco» en vez
  de «en el App.tsx»), `12/07` (la pregunta del drill 1, reescrita) y `12/06` (tu código en
  curso).
- `pnpm test:run`: 1271/1278. Los 7 rojos son del `12/06` (drills 3–6) y del `12/07`, sin
  resolver. `pnpm typecheck` y `pnpm lint`: solo fallan en el `12/07`, por lo mismo.
- Los `eslint-disable-next-line` del bloque 01 siguen pegados a su línea.

### Pendiente

- Sin commitear desde `0c2f9`: toda la migración y esta entrada.
- El 📌 de Pick/Omit del bloque 09 va entero (10 líneas) del 01 al 06 y en versión de 3 líneas
  del 07 al 10, porque en el 07 la cabecera pasaba de 40. Se puede unificar.
- El `12/06` desde el drill 3, y después el `12/07`.

## Sesión 28 oct 2026 — cierre del `12/06` y el `12/07`: el bloque 12, en el 🏁

### Qué pasó

- **`12/06` CERRADO:** el drill 6 aprobado (código + porqué). Quitaste el `as` de
  `document.activeElement`, y en la limpieza el `contains` de la escalera 2 hace que el
  comentario diga la verdad. También el porqué del 2, que tenías aparcado: `event.target`
  puede ser cualquier `EventTarget`, incluido `window`. Ojo con la pieza: `contains` es de
  `menuRef.current`; `event.target` es su argumento.
- **`12/07` CERRADO:** los cuatro drills, aprobados con código y porqué.
  - El 2: borraste la copia y el fondo llama al hook. Los textos volvieron a «quieto» /
    «animado» para que el test los encontrara.
  - El 4: el valor inicial sale del `useState` con una función y el primer render ya sale bien.
    Borraste `moz` y `webkit`. Porqué: el efecto corre después de pintar, así que con
    `useState(false)` el vídeo alcanzaba a verse (y a descargarse) antes de corregirse.

### Cambios en el material

- **Contrato del 4:** el hook devuelve `{ prefiereReducirMovimiento, prefiereAhorrarDatos }`
  en vez de un boolean, a petición tuya. El enunciado no decía qué forma tenía que devolver y
  solo lo sabía el test. Ahora el test y la demo del banco juntan las dos con `||`, como el
  Hero, y la solución de las pistas usa el objeto (verificada en una copia: 4/4, 0 tipos).
- **Trace lines:** las borras a propósito para ahorrar líneas. Desde hoy no se avisan ni se
  restauran. El `CLAUDE.md` y la spec todavía dicen lo contrario (pendiente de que decidas).
- Corregidos dos comentarios del 07 que decían que `matchMedia` devuelve un booleano: devuelve
  un objeto y el booleano es su `.matches`.

### Resultado

- `12/06`: 11/11. `12/07`: 4/4 (verificador sin problemas mecánicos). `pnpm typecheck` y
  `pnpm lint`: 0 errores en todo el proyecto. El banco no tiene ninguna tarjeta sin resolver.

### Pendiente

- Projex: 6 errores de tipos, todos con material ya hecho. Los 3 de `useMediaPreferences.ts`
  salen con los drills 3 y 4 del `12/07`, y los 3 `TS18048` de `Contact.tsx`, con el `12/05`.
  Además, el guard del doble envío (`// 0. PENDIENTE`).
- Al llevar el hook a Projex: `Hero.tsx` (l.24 y l.33) tiene que juntar las dos preferencias;
  un objeto siempre cuenta como verdadero y el vídeo no saldría nunca.
- La `PruebaZoom` temporal del banco (12 oct) sigue montada.

## Sesión 29 oct 2026 — montados el `12/08` y el `12/09`, refuerzos del 06 y del 07

### Qué se montó

Plan propuesto por ti el 28 oct: reforzar el último drill del 06 y el del 07. Se montan
dos y no los tres, por la regla de no ir más de dos por delante. El 10 (el `MapModal`
sacado a tres custom hooks) se monta cuando cierres el 08.

- **`12/08` — el efecto como préstamo** (0/5, 207 líneas): anotar → cambiar → devolver.
  Los drills: el título que no vuelve, el overflow devuelto con `""`, el título anotado
  después de cambiarlo, y el `activeElement` sin `as`. El armarlo tú es el `MobileNav`
  de Projex sin `focus-trap-react`: bloquea el scroll y devuelve el foco a la hamburguesa.
- **`12/09` — el tema de tu portfolio** (0/6, 213 líneas), sacado del `App.jsx` de
  `00-hosting`. Leer de fuera una vez, en el `useState` (el refuerzo del 4 del 07), y
  escribir hacia fuera en el efecto, en cada cambio. El armarlo tú es `useTema()`, con el
  contrato `{ tema, alternarTema }` escrito en la firma. La idea del tema fue tuya.
- **Sin trace lines:** dijiste que no sirven, así que los archivos nuevos ya no las traen.

### Verificación

- Con las soluciones, en una copia que ya se borró: 12/12, 0 errores de tipos y lint 0.
- Los starters: en el 08 salen rojos el 1, el 2, el 3 y el 5, y el 4 pasa el test con un
  `TS2339` (el verde de mentira que anuncia la cabecera). En el 09 salen rojos los 6; el
  lint marca además el 1 (`set-state-in-effect`) y el 4 (`exhaustive-deps`).
- Pistas en 4 niveles, con la Pista 3 copiada de la salida real. Prueba de humo: la
  pestaña 12 del banco se monta entera, con las 11 tarjetas nuevas.

### Pendiente

- Resolver el 08 y el 09. Montar el 10 cuando cierres el 08.
- Sin commitear: el 08, el 09, el banco, esta entrada, y tu comentario en el JSX del 06.

## Sesión 30 oct 2026 — cerrado el `12/08` (5/5)

### Qué pasó

- **El código, bien a la primera en los 5:** anotar antes de cambiar, devolver lo anotado,
  el `instanceof` en lugar del `as`, y el `MenuDelMovil` con dos préstamos en dos efectos.
- **El porqué del 1 se quedó a medias** («no sé la respuesta para el otro 50%»). La mitad
  que faltaba: el `onClick` de la ✕ solo cubre una forma de cerrar el mapa, y la limpieza
  las cubre todas. Salió con una tabla de casos y con la pestaña del banco, que desmonta el
  mapa sin tocar la ✕. La segunda frase la escribí yo, a petición tuya, debajo de la tuya.
- **El 2 y el 4 se quedaron en blanco con el test en verde**, y en los dos la respuesta ya
  estaba en tus comentarios. Los completaste tú, bien.
- **Notas sin aplicar, por decisión tuya:** «título oficial» (lo anotado es el que había);
  «el efecto devuelve» (devuelve la limpieza); el comentario de Escape (al pulsarlo corre
  el listener, no el efecto); y, en el 4 y el 5, el `if` del `instanceof` envuelve también
  el `focus()` de entrada, cuando solo hace falta para devolverlo.

### Resultado

- `12/08`: 5/5. `pnpm typecheck`: 0 errores. `pnpm lint`: nada del 08; quedan los dos
  starters del 09 (el 1 y el 4), a propósito. Las 5 tarjetas del 08, marcadas en el banco.

### Pendiente

- Montar el `12/10` (el `MapModal` sacado a tres custom hooks). Resolver el `12/09` (0/6).

## Sesión 30 oct 2026 (noche) — montado el `12/10`, el 🏁 de la carpeta

### Qué se montó

- **`12/10` — tu MapModal en tres hooks** (0/4, 260 líneas). El concepto: un préstamo, un
  hook. Teoría 1, el hook que no devuelve nada → 1 `useBloquearScroll`. Teoría 2, lo que el
  hook recibe → 2 `useFocoQueVuelve` y 3 `useTeclaEscape`. El armarlo tú es el 4,
  `MapModal`: el efecto de tu Projex, recortado, con un padre que pasa flechas en vez de
  `useCallback`.
- **Banco:** pestaña 12 con las 4 tarjetas del 10. La del 1 trae «Soltar el scroll»,
  porque con el starter la página se queda bloqueada al cerrar la foto.
- El drill 4 se llama `MapModal` y no `MapaDeProjex`, porque ese nombre ya lo usa el drill
  7 del 05.

### Verificación

- Con las soluciones, en una copia que ya se borró: 4/4, 0 errores de tipos y lint 0.
- Los starters: los 4 salen rojos en el test. Además, el 1 da un `TS2322`, el 2 un error
  de lint (`react-hooks/refs`) y el 3 un aviso (`exhaustive-deps`). Ninguno pasa el test
  con el fallo dentro.
- `verificar-ejercicio` sin problemas mecánicos, y la Pista 3 copiada de la salida real.
  Prueba de humo: la pestaña 12 se monta entera y las demos del 10 abren.

### Pendiente

- Resolver el 10 (0/4) y el 09 (0/6). Tu meta: cerrar el 10 antes del 1 nov.
- Sin commitear: el 10, sus tarjetas y esta entrada. Tu 09 en curso, sin tocar.

## Sesión 1 nov 2026 — `12/09` CERRADO (6/6)

### Qué hiciste

- **El código de los seis salió bien a la primera** (el 6 en dos vueltas: primero escribiste
  el efecto y después el inicializador). Tests 7/7, 0 errores de tipos y lint limpio en el 09.
- **Teoría 1, leer de fuera.** 1: la lectura del `localStorage` pasó al inicializador. 2:
  `leerTema` sin paréntesis. 3: la escucha del sistema con nombre y su limpieza.
- **Teoría 2, escribir hacia fuera.** 4: `[]` → `[tema]`. 5: el `else` que quita la clase.
- **Armarlo tú.** 6: `useTema()` junta tus piezas del 1 y el 3 en el inicializador (primero lo
  guardado, si no el sistema) y las del 4 y el 5 en el efecto, con un solo `setItem`.

### Lo que costó

- **Los porqués del 2 y el 5.** En el 2, «la función solo se ejecuta una vez» con paréntesis
  era la trampa de la Teoría 1: React usa el valor una vez, pero `leerTema()` corre en cada
  render (el starter: 4 llamadas, montaje + 3 clics). En el 5 volviste a la respuesta del 4
  («el valor anterior»); el array ya estaba bien, y lo que faltaba era una línea que hiciera
  algo con `"dark"`.
- **Matiz para el 10:** el efecto con `[tema]` no corre solo en cada cambio; corre también al
  nacer. Por eso el `<html>` lleva la clase desde que carga la página.

### Pendiente

- Resolver el 10 (0/4).
- Sin commitear: el 09 resuelto, el 10 montado, las tarjetas del banco y las dos últimas
  entradas de esta bitácora.

## Sesión 2 nov 2026 — `12/10` drill 1 (1/4)

### Qué hiciste

- **1, `useBloquearScroll`:** el préstamo pasó del cuerpo del hook a un `useEffect(…, [])`,
  con la limpieza devuelta por el efecto. Test 1 verde, 0 errores de tipos (se fue el TS2322
  del starter); en el lint del 10 solo quedan los starters del 2 y el 3.
- **El porqué:** por el `[]`, el cuerpo del efecto corre solo al montar y la limpieza solo al
  desmontar. Las dos cosas, separadas.

### Lo que costó

- Nada en el código. El matiz: los re-renders de `FotoAmpliada` corren el cuerpo del HOOK
  otra vez, pero React ve el `[]` igual y no repite ni el efecto ni la limpieza. Con el
  starter, el préstamo suelto se repetía en cada render y la función devuelta no la llamaba
  nadie.
- **Por qué la carpeta se llama `custom-hooks`:** un custom hook es una función `use…` que
  llama a otros hooks; lo difícil era lo de dentro (00 ciclo de vida, 01 cuándo corre el
  efecto, 02 la limpieza, 08 el préstamo). El 10 es el primero cuyo único trabajo es el efecto.

### Pendiente

- Drills 2, 3 y 4 del 10.
- Sin commitear: el drill 1 del 10, su tarjeta del banco y esta entrada.

## Sesión 2 nov 2026 (tarde) — `12/10` drills 2 y 3 (3/4 tests)

### Qué hiciste

- **2, `useFocoQueVuelve`:** el hook recibe el ref entero (`RefObject<HTMLElement | null>`,
  import nuevo) y lee `.current` dentro del efecto; la llamada pasa `entendidoRef`. Porqué
  aprobado: en el primer pintado `.current` es `null`; cuando corre el efecto, ya es el botón.
- **3, `useTeclaEscape`:** `[]` → `[alPulsar]`. Tests 3/4, 0 errores de tipos y lint limpio en
  todo el proyecto.

### Lo que costó

- **El starter del 2** leía `.current` durante el render y le entregaba al hook ese `null`: el
  casillero de la Teoría 2 (lo de dentro en ese momento, no la caja).
- **Tu extra en `MensajeRapido`:** `botonRef.current?.focus()` justo después de
  `setPreguntando(true)` no mueve el foco (comprobado: se queda en el `TEXTAREA`). El setter
  pide otro render; «Descartar» aún no existe y el `?.` lo calla. Es el drill 6 del 03 otra
  vez. La regla para arreglarlo: lo causa que algo aparezca → efecto.

### Pendiente

- El porqué del 3 (en blanco) y el drill 4.
- Si quieres el foco en «Descartar», arreglar tu extra y volver a correr el test 3.
- Sin commitear desde `63cd5`: los drills 1–3 del 10, las tarjetas 1 y 2 del banco y las dos
  entradas de hoy en esta bitácora.

## Sesión 3 nov 2026 — `12/10` CERRADO (4/4)

### Qué hiciste

- **Tu extra en `MensajeRapido`:** el foco a «Descartar» pasó a un efecto `[preguntando]`
  (lo causa que el botón aparezca). Funciona y el test 3 sigue verde.
- **4, `MapModal`:** borraste el efecto de tu Projex y lo cambiaste por tus tres hooks:
  `useBloquearScroll()`, `useFocoQueVuelve(closeButtonRef)` y `useTeclaEscape(onClose)`.
  Tests 4/4, 0 errores de tipos y lint limpio. Es el 🏁 de la carpeta.
- **Porqué del 3:** con cada flecha nueva, el efecto quita el listener viejo y pone uno nuevo
  con la función más reciente. **Porqué del 4:** solo vuelve a correr el efecto de
  `useTeclaEscape` (tiene la función en su array); el scroll va con `[]` y el foco con el
  ref, que es la misma caja en todos los renders.

### Lo que costó

- Nada en el código. El matiz del 4: los tres hooks **corren** en cada render (Teoría 1);
  lo que vuelve a correr es el **efecto** de uno de ellos. Y por qué saltaba el foco antes:
  un solo efecto con `[onClose]` repetía los tres préstamos, también el foco a la ✕.

### Pendiente

- Sin commitear desde `63cd5`: el 10 entero, las 4 tarjetas del banco y las entradas de
  esta bitácora del 2 y el 3 de noviembre.

## Sesión 3 nov 2026 (2.ª parte) — escalera del 4 del `12/10` y `13/01` MONTADOS

### Qué monté

- **Escalera del drill 4 del `12/10`** (peldaños 4a–4d, 0/4), porque dijiste «siento que
  toqué techo. Me cuesta entenderlo todo junto». Una sola idea: un efecto tiene un solo
  array; si algo de él cambia, su limpieza y su cuerpo corren enteros, y meterlo en un hook
  no cambia eso. 4a un préstamo (el foco) · 4b dos en un efecto (foco y Escape) · 4c los
  tres en un hook (`useModal`) · 4d el 4 otra vez, en tu menú del móvil. Tarjetas 4a–4d en
  el banco, pestaña 12.
- **`13-fetch-tipado/exercise-01`** (0/5): pedir datos en un efecto, sacado de tu
  `usePortfolioData`. Teoría 1: la función async va dentro del efecto (drill 1). Teoría 2:
  cargando, listo o error (2: `loading` que no se apaga · 3: el `catch` con `unknown` ·
  4: el 404 que fetch no rechaza). Armarlo tú: `useProjects` (5). Pestaña 13 nueva en el
  banco, con una API de mentira que responde con retraso y aísla los starters que revientan.

### Verificación

- **12/10:** typecheck y lint a 0; los 4 peldaños en rojo y los drills 1–4 siguen verdes;
  soluciones y alternativas equivocadas probadas en una copia; Pistas 3 contra la salida real.
- **13/01:** los 5 en rojo; la solución da 5/5 sin errores, en una copia. Typecheck marca el
  1 y el 3; lint, solo el 1. En el paso de criterio corregí tres Pistas 3 (faltaba el error
  de lint del 1; en el 3 y el 4 el test falla con `Unable to find role="alert"` y el motivo
  sale en «Unhandled Errors»), y en el enunciado del 5 aclaré que `error` es el mensaje del
  error, como en el 3 y el 4: el test espera `Failed to fetch`, no el texto fijo del 2.
- **Deuda declarada:** el 13/01 tiene 288 líneas contra el techo de ~230, porque los drills
  1–4 repiten el mismo render de tres caminos, que es donde se ve cada fallo. La escalera
  deja el 12/10 en 506, aceptado por ser escalera.
- **Script de verificación arreglado.** Buscaba los drills con `// N)`, y desde la migración
  al compacto son `/* N)`: la señal por drill y los enunciados salían vacíos sin avisar (desde
  el 26 oct). Ahora lee los dos formatos y los peldaños (`4a)`), no cuenta tu respuesta cuando
  la escribes en la línea libre, ni el código de ejemplo ni los apartes que siguen sin
  sangría. Y cuenta los tests rojos desde el resumen de vitest: la ✕ de tu MapModal salía como
  un `×` suelto y sumaba rojos que no había. Pasado por los 1012 drills del cuaderno, solo dos
  enunciados pasan de verdad del techo de 7: el 10/04 5) y el 12/07 3), los dos ya cerrados.

### Pendiente

- La escalera 4a–4d del 12/10 y el 13/01, sin resolver.
- Commiteado y subido: la escalera, el 13/01, la pestaña 13 del banco, el script y esta
  entrada. También tus primeros comentarios en el 4a, tal como estaban.

## Sesión 3–4 nov 2026 — `12/10` reabierto y rehecho como REPASO de la carpeta (0/12)

Se reabre el 10. Los porqués del 1 al 4 no salían de ti, y la escalera 4a–4d tampoco te
servía: «nunca iba a pensar que el error estaba en el array de dependencias».

### Un primer intento que no sirvió

La noche del 3 lo rehíce en 6 drills sobre el array, con una cronología en el banco y una
copia del starter al lado de tu versión para comparar. Tu veredicto: «más confusos que los
anteriores». La herramienta para mirar el concepto era un concepto más que aprender. No se
commiteó, y la cronología se borró.

### El archivo (12 drills, un tema por bloque, de fácil a difícil)

- **A · useEffect y su array:** 1 `TituloDelMapa` (al array le falta el zoom) · 2
  `NotaConDosCampos` (un efecto sin array roba el cursor en cada tecla) · 3 `MapaConZoom`
  (`[zoom]` que sobra: el foco salta a la ✕).
- **B · la limpieza:** 4 `MapaConEscape` (sin limpieza) · 5 `ClicsEnLaPagina` (quita una
  flecha distinta de la que puso) · 6 `MensajeConAutoguardado` (sin `clearTimeout`: «Hola»
  se guarda letra a letra).
- **C · refs:** 7 `BuscadorConRef` (`useRef` sin `null`) · 8 `PanelDeFiltros` (`focus()` en
  el manejador, con `.current` todavía en `null`) · 9 `useFocoAlNacer` (el hook recibe
  `.current` en vez del ref).
- **D · el préstamo del foco:** 10 `MenuQueDevuelveFoco` (`focus()` sobre `Element`) · 11
  `GraciasPorEscribir` (anota después de mover).
- **Todo junto:** 12 `MapModal`, el drill 4 de antes, ahora al final de sus piezas.
- Sin teorías largas: cada bloque lleva un 📌 de 2-3 líneas. Banco con tarjetas simples,
  como las del 08 y el 09.

### Verificación

- La solución da 12/12 en una copia, con typecheck y lint a 0. Starters: 10 rojos en el
  test; el 7 y el 10 pasan el test y los caza el typecheck (TS2554 y TS2339). El lint avisa
  en el 1 y da error en el 9. Poner `[]` al efecto entero del 12 sale rojo
  («Copias al cerrar: 1»).
- El test del 6 escribe con `fireEvent` y relojes falsos: con `userEvent` y relojes falsos
  se colgaba.
- Banco probado en Chrome: en el 6 sale «Guardados: «H» · «Ho» · «Hol» · «Hola»», y en el
  12 el anillo salta a la ✕ al copiar.
- **Deuda declarada:** 372 líneas contra el techo de ~230. Son 12 drills, a petición tuya.

### Pendiente

- El 12/10 (0/12) y el 13/01, sin resolver. Sin commitear.

## Sesión 4 nov 2026 (tarde) — `12/10` del 1 al 10 (10/12)

Del 1 al 10, revisados uno a uno, con el código y el porqué tuyos. Los tests del 1 al 10 están
en verde, typecheck a 0 en todo el archivo y el lint, limpio salvo los starters del 11 y el 12.

- **1** `TituloDelMapa`: añadiste por tu cuenta el foco en «Acercar» (con su test) y partiste
  el préstamo del título en efectos. Primero el efecto que anotaba iba después del que
  cambiaba el título y al cerrar no volvía «Projex»; lo resolviste guardando el título en un
  ref. El aviso de lint de la limpieza lo arreglé yo, a petición tuya. En el porqué apareció
  una idea suelta: «el título de la pestaña lo pinta el TSX». Es `document.title`, y lo
  escribe el efecto también al nacer.
- **2** `NotaConDosCampos`: `[]`. Añadiste etiquetas; el `id="texto"` del textarea se perdió
  dos veces al guardar desde una pestaña vieja de Cursor y lo repuse.
- **3** `MapaConZoom`: `[]`. React no mira qué usa el efecto, solo compara el array.
- **4** `MapaConEscape`: la limpieza. Se acumula una escucha por cada vez que corre el efecto.
- **5** `ClicsEnLaPagina`: la misma flecha en una constante; dos `() => onClic()` iguales son
  dos funciones.
- **6** `MensajeConAutoguardado`: `clearTimeout`. Tu comentario ya dice que la limpieza corre
  antes de repetir el efecto.
- **7** `BuscadorConRef`: `useRef(null)`, el valor inicial y el `| null` del tipo.
- **8** `PanelDeFiltros`: el foco en un efecto `[abierto]`; `setAbierto` no pinta en el momento.
- **9** `useFocoAlNacer`: el hook recibe la caja, no lo que hay dentro.
- **10** `MenuQueDevuelveFoco`: tu variante, estrechando con `instanceof` en un ternario al
  nacer.

### Pendiente

- El 11 y el 12 del 12/10 (el 12 es tu MapModal), y el 13/01. Sin commitear desde `b6b93`.

## Sesión 5–6 nov 2026 — `12/10` cerrado (12/12)

- **11** `GraciasPorEscribir`: el código (anotar `anterior` antes del `focus()`) quedó
  aprobado la noche del 4. El porqué lo contestaste el 6 en el chat: «el orden de los
  factores sí afecta el producto». El starter mueve el foco primero, así que `anterior`
  anota el propio «Cerrar» y no «Enviar». El eslabón que faltaba: ese botón desaparece con
  el modal, y `.focus()` sobre un botón que ya no está no hace nada, así que el foco cae al
  `<body>`.
- **12** `MapModal`: partiste el efecto en tres (overflow, foco y Escape), que es la forma
  correcta, y con eso ya pasaba el foco en «Copiar dirección». Fallaba «Copias al cerrar:
  1»: el efecto del Escape tenía `[]` y llamaba al `onClose` del primer render. A petición
  tuya («arréglalo tú») cambié solo ese `[]` por `[onClose]`. El porqué costó varias
  vueltas: primero salió circular («lo necesita porque se ejecuta cuando onClose cambia»), y
  al experimento de borrar `onClose();` contestaste «nose». Ahí no faltaba razonamiento,
  faltaba la regla: lo que el cuerpo del efecto usa del componente va al array (la receta y
  sus ingredientes). Con la regla delante lo escribiste bien: «es el único efecto que
  utiliza onClose».
- Los chips 11 y 12 los marqué en el banco a petición tuya.

### Verificación

- 12/12 en verde, typecheck a 0 en el archivo y lint limpio (6 nov).

### Pendiente

- Pasar el porqué del 11 a su línea libre (la 419): sigue en blanco en el archivo.
- El 13/01 (0/5), montado en `c480b`.

## Sesión 6 nov 2026 — `13/01`: el drill 1 y su escalera (1a–1j)

- **Drill 1** `ListaDeProyectos`: código aprobado. La función async va dentro del efecto, y
  añadiste por tu cuenta `res.ok`, try/catch y `finally`: lo que trabajan el 2 y el 4. Tu
  catch se queda el error solo para la consola: con la red caída se ve una lista vacía, igual
  que si no hubiera proyectos.
- El porqué escrito («devuelve una promesa; React la trata como su limpieza») explica el
  starter. Faltaba la otra mitad: qué le devuelve a React tu flecha. Contestaste «una
  promesa», y es `undefined`. Mezclabas **llamar** con **devolver**: `fetchProjects();` crea
  la promesa, pero nadie la recoge; una función solo devuelve lo que va detrás de `return`.
  La prueba: con `return fetchProjects();` vuelve el error de tipos del starter.
- Ahí dijiste «paremos, no entiendo casi nada» y pediste diez drills sobre toda la sintaxis
  de ese efecto. Lo nuevo no es el `useEffect` (eso lo dominaste en el 12/10), sino lo que va
  dentro de `fetchProjects`.

### La escalera (entre la Teoría 1 y el drill 1)

- **A · funciones y promesas:** 1a `etiquetaDe` (flecha con llaves sin `return`) · 1b
  `contarProyectos` (`async` anotada como `number`) · 1c `avisoDeProyectos` (sin `await`:
  «[object Promise]») · 1d `RegistrarVisita` (la flecha sin llaves le devuelve la promesa a
  React: tu pregunta).
- **B · fetch:** 1e `pedirProyectos` (fetch da el sobre, no los datos) · 1f
  `nombresDeProyectos` (`res.json()` es any y TypeScript se cree la anotación) · 1g
  `pedirOFallar` (`return` de un Error en vez de `throw`).
- **C · try, catch y finally:** 1h `mensajeDeCarga` (el fetch fuera del try) · 1i
  `cargarConAvisos` («listo» al final del try en vez de en `finally`).
- **D · de vuelta en el efecto:** 1j `ListaConEspera` (`setLoading(false)` justo después de
  la llamada: la llamada no espera).
- Cada bloque lleva una teoría corta con su ejemplo. Tests, pistas en 4 niveles y 10 tarjetas
  en la pestaña 13 del banco, con dos demos nuevas: una que enseña qué devuelve una función (y,
  si es una promesa, con qué termina al esperarla) y otra con los avisos del 1i según llegan.

### Verificación

- La solución da 10/10 en una copia, con typecheck y lint limpios. Starters: nueve rojos en
  el test; el 1b pasa el test y lo caza el typecheck (TS1064). Al 1d, el 1e y el 1g los marca
  también el typecheck, y al 1a y al 1j, el lint.
- Las demos del banco, probadas con los starters en jsdom; en Chrome, sin probar.
- **Deuda declarada:** el archivo pasa de 310 a 554 líneas, más del doble del techo. Son diez
  peldaños, a petición tuya, en el mismo archivo.

### Pendiente

- La escalera 1a–1j (0/10). Al terminarla, el porqué del drill 1: qué le devuelve a React tu
  flecha.
- Los drills 2–5 del 13/01.
- El porqué del 11 del 12/10, en su línea 419.

## Sesiones 7 y 9 nov 2026 — `13/01`: la escalera, cerrada (10/10), y el drill 1

- **A · funciones y promesas.** 1a: faltaba el `return`. 1b: `Promise<number>`; el starter
  pasaba el test y solo lo cazaba el typecheck. 1c: sin `await`, `total` guarda la promesa
  («el número llega después») y la plantilla la convierte en «[object Promise]». 1d: con
  llaves, la flecha no devuelve nada.
- **Lo del jueves, resuelto en el 1d.** A «¿qué le devuelve a React tu flecha?» contestaste
  `undefined, no tiene return`: llamar a una función async crea la promesa, pero sin `return`
  nadie la recoge. Tu drill 1 tiene la misma forma, así que **el drill 1 queda aprobado**.
- **B · fetch.** 1e: `await fetch(…)` da un Response, el sobre; `res.json()` lo abre y pasa
  el cuerpo **de** JSON a JavaScript. Tu `.then` era una suposición y te pasaste por tu cuenta
  a los dos `await`. 1f: la anotación es una etiqueta que TypeScript se cree porque
  `res.json()` es `any`; una interface sería otra etiqueta (lo que abre el sobre es Zod, al
  final de la carpeta). 1g: `return` termina la función bien aunque devuelva un Error;
  `throw` la hace fallar. El error de tipos era el síntoma, no la razón.
- **C · try, catch y finally.** 1h: con el `fetch` fuera del `try`, nadie atrapaba el error.
  1i: «listo» al `finally`; en el starter, un 404 sí llegaba a «listo», porque `fetch` no
  lanza con un 404.
- **D · de vuelta en el efecto.** 1j: `cargar()` no espera, así que `setLoading(false)` corre
  antes; `setProjects` no es asíncrona, va detrás de dos `await`.
- **Un patrón:** en el 1f, el 1h y el 1i contestaste el porqué con tu arreglo en vez del
  starter. La pregunta es siempre sobre el starter: tenerlo delante ayuda.

### Verificación

- 11/15 en verde: la escalera entera y el drill 1. El typecheck solo marca el starter del 3, y
  el lint del archivo está limpio. Los diez porqués de la escalera, escritos.
- A petición tuya corregí comentarios sueltos (1b, 1c, 1g, 1j) y dos porqués (una palabra en
  el 1i y la línea del 1j).

### Después del commit `d6c3c` (9 nov)

- **Drill 1:** comentaste todo el efecto. Corregí, a petición tuya, tres líneas: el `throw`
  salta al `catch` (no «cancela», que es lo de `AbortController`), `res.json()` va de JSON a
  JavaScript, y el `catch` también atrapa tu propio error HTTP.
- **Drill 2 `ProyectosSinRed`, aprobado:** rehiciste el componente sobre tu drill 1, con
  `setError` en el `catch` y `setLoading(false)` en el `finally`. Añadiste por tu cuenta «No
  hay proyectos» para la lista vacía, que la separa del error. Porqué: con la red caída no
  corren `setProjects` ni `setLoading(false)`. El eslabón: el error sí se guardaba, pero el
  render pregunta por `loading` antes que por `error`, y «Cargando…» lo tapaba.
- 12/15 en verde; el typecheck solo marca el starter del 3 y el lint está limpio.

### Pendiente

- Los drills 3–5 del 13/01.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 10 nov 2026 — `13/01` CERRADO (15/15)

- **Drill 3 `MotivoDelError`, aprobado:** `instanceof Error` decide entre `err.message` y
  «Error desconocido». Porqué: con `throw` se puede lanzar cualquier cosa, no solo un
  `Error`. El eslabón: por eso `err` es `unknown`, y `setError` solo acepta `string | null`;
  de ese choque salía el TS2345. Renumeraste por tu cuenta la llamada a `load()` como «Paso
  0» (corre antes que los pasos del `try`) y escribiste «de JSON a objeto de JS» en la
  dirección correcta.
- **try/catch, repasado:** la red del trapecista, con tu drill 3 en dos columnas (API bien /
  red caída). El catch no es el paso que sigue al 4, corre en lugar de los que faltaban. Lo
  comparaste con if/else: el if decide antes, el try/catch durante, y lo de antes del error
  ya corrió.
- **Drill 4 `ProyectosQueNoEstan`, aprobado:** la capa `if (!res.ok) throw` que añadías por
  tu cuenta desde el drill 1, con el texto exacto «HTTP error — 404». Porqué: el servidor sí
  respondió, así que fetch no lanza. Faltaba la consecuencia: el `try` seguía con el cuerpo
  del 404, `{ message: "Not found" }`, se guardaba como si fuera la lista, y `.map`
  reventaba (no quedaba vacío).
- **Una regresión, arreglada:** quitaste el `setLoading(false)` repetido porque «finally
  corre siempre». Eso vale en el 2 y el 4, pero el 3 no tenía `finally`, y con la API bien
  se quedaba en «Cargando…». Le añadí el `finally` a petición tuya. El test del 3 solo prueba
  los caminos de error: por eso no lo vio.
- **Drill 5 `useProjects`, aprobado:** el drill 4 dentro de un hook que devuelve
  `{ projects, loading, error }`. Porqué: mientras se espera, `loading` tiene que ser `true`.
  El eslabón: el primer render ocurre antes que el efecto; con `false` pintaría la lista
  vacía, como si no hubiera proyectos.
- **El banco no llama a tu API:** cambia `fetch` por uno falso (un `setTimeout` de 900 ms
  que devuelve un `Response` de verdad), y los proyectos están escritos a mano.

### Verificación

- 15/15 en verde, typecheck sin errores, lint del archivo y del banco limpio. Los cinco
  chips marcados.
- A petición tuya corregí erratas y comentarios sueltos del drill 3.

### Tu hook real, ahora

`usePortfolioDataWithFallback.js`, l.23-26, 54-59, 87-115 y 122, ya es lo que escribiste en
el drill 5 (hasta el texto «HTTP error —»). Falta lo de los siguientes archivos:
`AbortController` y `AbortSignal.any`, `Promise.all`, Zod y el `try` anidado del snapshot.

### Pendiente

- Montar el siguiente archivo de la carpeta 13.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 10 nov 2026 — `13/02` MONTADO (0/5): cancelar la petición

Lo que elegiste de la escalera: **`AbortController` primero**, porque arregla un agujero que
ya tiene tu `useProjects` (la petición sigue viva aunque nadie la espere). Un solo concepto:
cancelar una petición y que la cancelada no toque el estado.

- **TEORÍA 1 · el mando de la petición → drills 1–2.** `pedirCancelable` (el signal va
  dentro de las opciones de fetch) y `avisoDeCarga` (en el catch, una cancelación y la red
  caída se ven igual: solo el signal sabe cuál fue).
- **TEORÍA 2 · cancelar en la limpieza → drills 3–4.** `ProyectosAlCerrar` (la limpieza
  que aprieta el botón) y `CancelacionSilenciosa` (el ensayo de StrictMode cancela la
  primera petición; la cancelada no toca ni error ni loading, tampoco desde el finally).
- **ARMARLO TÚ → drill 5.** `useProyecto(id)` + `FichaProyecto`: la petición vieja que
  llega tarde y pisa a la nueva. Las tres piezas juntas, en un efecto que se repite.

### Verificación

- Solución completa en una copia: 5/5 en verde, typecheck sin errores, lint limpio.
- Starters: los cinco salen rojos en el test; el 1 también da `TS2559`. Ningún verde de
  mentira.
- Tres arreglos a medias comprobados en rojo: el 4 con la guardia solo en el catch, el 5 con
  una bandera en vez de abortar y el 5 sin la guardia.
- Banco: tarjetas 1–5 en la pestaña 13, probadas en jsdom con los starters y con la
  solución. El fetch de mentira ahora hace caso al signal y responde a `/api/projects/:id`.
- **Deuda declarada:** 266 líneas (el techo es ~230). Menos que las 288 del 13/01 original.

### Pendiente

- Resolver el 13/02, empezando por el drill 1.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 11–12 nov 2026 — `13/02`: drills 1–3 cerrados, el 4 en código, y la escalera 4a–4i

- **Drill 1 `pedirCancelable`, aprobado:** `{ signal }`. Antes probaste `signal.throwIfAborted`
  (sin paréntesis es la función en sí, de ahí `'() => void'` en el error). El eslabón: fetch
  busca una propiedad `signal` dentro de su segundo argumento, y un `AbortSignal` suelto no
  la tiene. Aparte: fetch recibe como mucho dos argumentos, y el segundo es un solo objeto
  con casillas (`method`, `headers`, `body`, `signal`…).
- **Drill 2 `avisoDeCarga`, aprobado:** con `err.name === "AbortError"` en vez de
  `signal.aborted`. Las dos pasan, pero `abort("me fui")` rechaza con el texto tal cual, y
  tu condición no lo reconoce (comprobado con el fetch de Node). Porqué en el chat: en el
  catch del starter, la cancelación y la red caída salen por la misma línea, cada una con su
  `err.message`.
- **Drill 3 `ProyectosAlCerrar`, aprobado:** `return () => controller.abort()`. Por el camino,
  dos resbalones con `setLoading`: un `finally` que apagaba loading por la cancelada (lista
  vacía tras el ensayo, medido) y, al quitarlo, un camino bueno sin `setLoading`. De ahí el
  hábito: recorrer los tres caminos (bien, error, cancelada). Porqué: el controller vive en
  el efecto; el eslabón es el alcance: la limpieza solo ve lo que está declarado en el
  efecto.
- **Drill 4 `CancelacionSilenciosa`, código aprobado:** sin `finally`, con `setLoading(false)`
  en cada camino y la guardia al principio del catch: la forma de tu `usePortfolioData`.
  Porqué abierto: «toqué techo con el catch» → **escalera 4a–4i montada (0/9)** entre el 4 y
  el 5. A · lo que llega al catch (4a) · B · los tres caminos, apuntados en una lista
  (4b–4e: guardia, orden, finally, camino bueno) · C · con id, el puente al 5 (4f–4i:
  `[id]`, la limpieza que recuerda su id, un mando compartido, fetch sin signal).

### Verificación

- Escalera: solución en una copia, 13/14 en verde (solo falta tu 5), typecheck y lint
  limpios. Starters: los nueve rojos en el test; el 4a además con `TS18046` y el 4f con el
  aviso de `exhaustive-deps`. El test del 4h también exige cancelar al cerrar (sin eso,
  borrar el `abort()` lo pasaba).
- Banco: tarjetas 4a–4i entre la 4 y la 5, probadas en jsdom con starters y soluciones.
  Chips 1, 2 y 3 marcados.
- **Deuda declarada:** el archivo tiene 622 líneas (techo ~230), con tus comentarios de los
  drills 1–4 dentro.

### Pendiente

- La escalera 4a–4i, y después el porqué del 4 (l.237) y el drill 5.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 12 nov 2026 — `13/02` CERRADO (5/5) y la escalera 4a–4i (9/9)

- **4d, aprobado:** quitaste el `finally`, pero el camino bueno se quedó sin
  `setLoading(false)`, el mismo resbalón del 13/01 drill 3 y del 13/02 drill 3. Porqué en el
  chat: el `finally` del starter apagaba loading «en todos, porque se ejecuta siempre»; por eso,
  al quitarlo, el bueno también se quedó sin apagar. Arreglado con `setLoading(false)` al final
  del try, que es la forma de tu drill 4 y del hook real.
- **4e, aprobado:** el mismo arreglo que el 4d. Con eso se cerró el bloque B (4b–4e).
- **4f, aprobado:** `[id]` en el array de dependencias. Matiz: ese efecto no tiene limpieza;
  lo que hace `[id]` es volver a ejecutar el efecto cuando cambia el id.
- **Drill 5 `useProyecto`, aprobado:** controller dentro del efecto, signal en el fetch,
  guardia en el catch, `abort()` en la limpieza y `[id]`, sin pistas. Porqué en el chat:
  «gana Projex, porque es el que tarda más». El eslabón: sin cancelar gana la que **llega**
  última; con el abort, la de Projex deja de existir y gana la que se **pidió** última.
- **4g, aprobado:** la limpieza apunta su propio id. Porqué en el chat: al pasar de Projex a
  Smart Cooler, tu `controller.abort()` aborta «el de Projex», el controller de su pasada,
  igual que ve su id.
- **4h, aprobado:** el controller pasa del módulo al efecto. Porqué en el chat: el starter
  crea uno solo, y cuando sale la segunda petición del ensayo ese único mando «ya estaba
  abortado»: un controller abortado no se des-aborta, así que la petición nace cancelada y la
  guardia sale sin apagar loading.
- **4i, aprobado:** `{ signal: controller.signal }` en el fetch. Por el camino añadiste un
  estado `loading` y cambiaste el `if (!project)` del starter por `if (loading)`, lo que dio
  `TS18047` (2 errores) con el test en verde. TypeScript solo quita el `null` de la variable
  que comprueba el `if`; `loading` y `project` son dos `useState` sueltos para él. Lo
  arreglaste con otra guardia `if (!project)`. Porqué en el chat: el fetch «no se entera»
  porque no lleva el signal; `abort()` aprieta el botón, pero nadie lo escucha.
- **Porqué del drill 4, cerrado:** en el ensayo, la petición cancelada cae en el catch del
  starter y guarda su mensaje en `error`; la buena solo toca `projects` y `loading`, nadie
  vuelve `error` a `null`, y el `if (error)` va antes de la lista. Lo recorrimos paso a paso en
  una tabla; la pieza central, que la petición buena no toca `error`, la sacaste tú.

### Verificación

- Test 14/14, typecheck sin errores y lint limpio.
- Banco: chips 4, 4d–4i y 5 marcados. Pestaña 13 entera en verde.

### Pendiente

- Decidir el 13/03 según el reparto: `Promise.all`, Zod, y timeout + snapshot al final.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 13 nov 2026 — `13/03` MONTADO (0/5): pedir dos cosas a la vez

Lo que elegiste de la escalera: **`Promise.all` primero**, «porque mi portfolio pide de la
misma API los proyectos y la data personal». Matiz comprobado en `C:/apis/00-portfolio-projects`:
no son dos JSON, es **un solo `db.json`** con dos claves (`profile`, un objeto, y `projects`,
un array de 6). json-server convierte cada clave en su propia ruta, así que en la red sí son
**dos respuestas**, cada una con su status. Eso es lo que importa para `Promise.all`.

- **TEORÍA 1 · varias promesas, una espera → drills 1–3.** `saludoDelPortfolio` (el orden de
  la tupla manda, no el nombre de la variable), `pedirALaVez` (dos `await` seguidos → las dos
  a la vez) y `pedirPortfolio` (`Promise.all` sobre los dos fetch, como tu hook: un 404 no
  rechaza, cada respuesta necesita su `res.ok`).
- **TEORÍA 2 · las dos en el efecto → drill 4.** `CabeceraAlCerrar`: un solo controller, y su
  signal tiene que viajar a las dos peticiones.
- **ARMARLO TÚ → drill 5.** `usePortfolio` + `Portada`: el hook de la lista, ampliado al perfil.
  Es tu `usePortfolioData` sin Zod, el timeout ni el snapshot.

### Verificación

- Solución completa en una copia: 5/5 en verde, typecheck sin errores, lint limpio.
- Starters: los cinco salen rojos en el test; el 1 también da `TS2339` (2 errores). Ningún
  verde de mentira.
- Tres arreglos a medias comprobados en rojo: el 2 con `await` dentro del array, el 5 sin
  signal en el perfil y el 5 con las dos peticiones en fila.
- Banco: tarjetas 1–5 en la pestaña 13, probadas en jsdom con los starters y con la solución.
  El fetch de mentira responde ahora a `/api/profile` (0,6 s) y tiene la respuesta «perfil 404».
- **Deuda declarada:** 250 líneas (el techo es ~230). Menos que las 266 del 13/02.

### Pendiente

- Resolver el 13/03, empezando por el drill 1.
- Después, del reparto: Zod, y timeout + snapshot al final.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 13 nov 2026 — `13/03` CERRADO (5/5)

- **Drill 1 `saludoDelPortfolio`, aprobado:** cambiaste el orden del array. Porqué en el chat:
  en el starter, la posición 0 es `pedirProyectos` «y se la lleva profile». El orden que
  importa es «el orden en que se pasaron», no el de llegada.
- **Drill 2 `pedirALaVez`, aprobado:** `Promise.all` en vez de dos `await`. Porqué en el chat:
  el perfil sale «en el 0,9, cuando ya llegó la lista», así que el starter tarda 1,5 s; con
  `Promise.all`, 0,9 s.
- **Drill 3 `pedirPortfolio`, aprobado:** el `res.ok` del perfil. Por el camino pasaste los dos
  `.json()` a un `Promise.all` y se perdieron las anotaciones (`[any, any]`); volviste a las dos
  líneas anotadas. Porqué en el chat: con el 404 la respuesta del perfil «sí llega», la promesa
  de fetch se cumple y `Promise.all` no tiene nada que rechazar.
- **Drill 4 `CabeceraAlCerrar`, aprobado a la primera:** el signal también en `pedirPerfil`.
  Matiz: al cancelar la lista, `Promise.all` ya rechazó; la respuesta del perfil no la lee nadie.
- **Drill 5 `usePortfolio`, aprobado a la primera:** un estado más, un `Promise.all` con el
  signal en las dos y los dos `set` juntos. Porqué escrito: con el perfil en 404, `setProjects`
  no corre, porque `Promise.all` rechaza. O llega todo o llega el aviso.

### Verificación

- Test 5/5, typecheck sin errores y lint limpio. Banco: chips 1–5 del 03 marcados.

### Pendiente

- Del reparto: Zod (no está instalado en el cuaderno, solo en el portfolio), y timeout +
  snapshot al final.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 13 nov 2026 — `13/03` ampliado a 10 drills: REPASO (6–10)

A petición tuya, «para reforzar». Sin teoría nueva, salvo un dato: `.json()` devuelve una
promesa de `any`, y con `Promise.all` de dos `.json()` el tipo se pone en la tupla.

- **6 `pedirCasiALaVez`:** `Promise.all` con un `await` dentro de cada elemento: vuelven a ir
  en fila.
- **7 `portfolioTipado`:** la tupla anotada al revés. **Pasa el test**; solo lo marca el
  typecheck. Es el `[any, any]` que te salió en el drill 3.
- **8 `pedirConError500`:** leer el `.json()` antes del `res.ok`. Con un 500 en HTML, falla el
  JSON antes de llegar al `if`.
- **9 `PortadaAMedias`:** guardar el perfil antes de pedir la lista: tu nombre sale con la
  lista vacía.
- **10 `useFichaConAutor` + `FichaConAutor`:** el 02 y el 03 juntos: `Promise.all` con
  `pedirProyecto(id)` y el perfil, cancelable al cambiar de id.

### Verificación

- Solución completa en una copia: 10/10 (tres pasadas seguidas), typecheck sin errores, lint
  limpio. Tus drills 1–5 siguen en verde con el fetch de mentira nuevo.
- Starters: 6, 8, 9 y 10 rojos en el test; el 7, verde de mentira con `TS2740` y `TS2739`.
- Arreglos a medias comprobados en rojo: el 7 cambiando los nombres en vez de la anotación,
  el 9 pidiendo las dos a la vez pero guardando el perfil primero, y el 10 sin signal y sin
  guardia. Para que el del 9 se viera, la lista del test pasó de 30 a 80 ms.
- Banco: tarjetas 6–10 en la pestaña 13, probadas en jsdom con los starters y con la solución.
  Respuesta nueva: «perfil 500», con una página de error en HTML.
- **Deuda declarada:** 462 líneas con tus comentarios del 1–5 (el techo es ~230).

## Sesión 13 nov 2026 — `13/04` MONTADO (0/5): validar con Zod

Pedido «altiro» después de alargar el 03, así que hay dos archivos abiertos a la vez (el
repaso del 03 y este). Zod 4.4.3 instalado en el cuaderno, la misma versión que usa el
portfolio. Un solo concepto: dejar de **prometerle** un tipo a TypeScript (`const data:
Project[] = await res.json()`) y **comprobarlo** al ejecutar.

- **TEORÍA 1 · el schema y su tipo → drills 1–3.** `ContactoSchema` (el schema describe mal
  `years`), `leerPerfil` (de `unknown` a `Profile` con `.parse`) y `ciudadDe` (`.parse` descarta
  las claves que el schema no nombra).
- **TEORÍA 2 · validar en la puerta → drill 4.** `pedirProyectosValidados`: el `.parse` va
  después del `res.ok` y antes de devolver.
- **TU HOOK → drill 5.** `usePortfolioValidado` + `PortadaValidada`: el `usePortfolio` del 03
  con peticiones que devuelven `unknown`. Es tu `usePortfolioData` sin el timeout ni el snapshot.

### Verificación

- Solución completa en una copia: 5/5 (dos pasadas), typecheck sin errores, lint limpio.
- Starters: los cinco rojos en el test; el 2 (`TS2322`), el 3 (`TS2339`) y el 5 (`TS2345` ×2),
  también en el typecheck. Ningún verde de mentira.
- Comprobado con Zod de verdad antes de escribir la teoría: `.parse` descarta las claves no
  declaradas, el `ZodError` es un `Error` y su `message` es un JSON con `path` y `message`.
- Banco: tarjetas 1–5 en la pestaña 13, probadas en jsdom con los starters y con la solución.
  Respuestas nuevas «lista rota» y «perfil roto». Las tarjetas resumen el `ZodError` como
  «campo: qué falló».
- 215 líneas, bajo el techo.

### Pendiente

- Resolver el repaso del 03 (6–10) y el 04, en el orden que quieras.
- Del reparto, al final: timeout + snapshot.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 14 nov 2026 — `13/03` REPASO CERRADO (6–10): el archivo, 10/10

- **Drill 6 `pedirCasiALaVez`, aprobado:** quitaste los dos `await` de dentro del array. Porqué
  en el chat: en el starter el perfil sale «en el 0,9». Lo reabriste tú («¿no se ejecutan a la
  vez?»): `Promise.all` no lanza los fetch, solo espera los que ya salieron; el `await` del array
  corre antes. Lo cerraste con «1,5, el await interno genera un cuello de botella».
- **Drill 7 `portfolioTipado`, aprobado:** la tupla `[Project[], Profile]`. Porqué en el chat: del
  tipo, al ejecutar, no queda «nada, sólo es el tipado para el compilador». El test mira valores;
  el typecheck, tipos.
- **Drill 8 `pedirConError500`, aprobado:** los `res.ok` antes de los `.json()`. Porqué en el chat:
  la lista trae JSON, «entonces lanza la del perfil», con un error de sintaxis, y el
  «HTTP error — profile:500» nunca llega a salir.
- **Drill 9 `PortadaAMedias`, aprobado:** las dos a la vez y los dos `set` juntos. Lo que partía la
  portada no eran los `set` ni que el perfil fuera más rápido: era el `await` de la lista entre
  ellos. Tu `if (!projects)` no se cumple nunca (`[]` es verdadero); se queda como está.
- **Drill 10 `useFichaConAutor`, aprobado a la primera:** controller, signal en las dos, guardia y
  limpieza. Porqué escrito: el `abort()` de la pasada de Projex cancela las dos peticiones de esa
  pasada, la del proyecto y la del perfil.

### Verificación

- Test 10/10, typecheck sin errores en el 03 y lint limpio. Banco: chips 6–10 marcados.
- 518 líneas (techo ~230): deuda del repaso, ya anotada.

### Pendiente

- El 04, Zod (0/5).
- Del reparto, al final: timeout + snapshot.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 14 nov 2026 — `13/04` CERRADO (5/5): validar con Zod

- **Drill 1 `ContactoSchema`, aprobado:** `years: z.number()`. Porqué escrito: la API manda un
  number y el schema esperaba un string. Fuiste a mirar tu API desplegada para contestar. Lo caza
  `.parse` al ejecutar; TypeScript calla (el revés del drill 7 del 03).
- **Drill 2 `leerPerfil`, aprobado:** `ProfileSchema.parse(data)`. Porqué escrito: `unknown` no
  entra en un `Profile` sin comprobarlo. Matiz: un `as` callaría a TypeScript sin comprobar nada;
  `.parse` hace las dos cosas.
- **Drill 3 `ciudadDe`, aprobado:** `based` en el schema. Una línea arregló los dos fallos (el
  TS2339 y el `undefined`), porque el tipo y la comprobación salen del mismo schema.
- **Drill 4 `pedirProyectosValidados`, aprobado:** `unknown` + `ProjectsSchema.parse`. Porqué en
  el chat: se entera «el componente, cuando pinta el status», lejos de la petición y sin error.
- **Drill 5 `usePortfolioValidado`, aprobado:** primer intento en rojo por un `ProjectsSchema.parse`
  dentro de `pedirJson`, que también recibe el perfil («un objeto, y el schema de arrays lo
  rechaza»). Porqué en el chat: «pasa al catch, y setError guarda el mensaje». Tu
  `setProjects(ProjectsSchema.parse(lista))` guarda la lista antes de validar el perfil; se queda
  como está.

### Verificación

- Test 5/5, typecheck sin errores en todo el cuaderno y lint limpio. Banco: chips 1–5 del 04
  marcados.

### Pendiente

- Del reparto, al final: timeout + snapshot.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 14 nov 2026 — `13/05` MONTADO (0/5): el timeout

El primer «luego» del reparto. Solo el timeout: el snapshot es otro concepto y va aparte.
Objetivo: el `AbortSignal.any` de tu `fetchLive` (l.44-47 de `usePortfolioDataWithFallback.js`).

- **1 `pedirConLimite`:** mide el tiempo con `Date.now()` cuando la respuesta ya llegó. Medir no
  es cortar: con la API colgada, espera lo que tarde.
- **2 `pedirConReintento`:** un reintento tras el 500 de Vercel al despertar. Los dos intentos
  comparten un reloj nacido antes del primero, y el segundo sale con el reloj gastado. Ninguna
  línea mal escrita.
- **3 `pedirCancelableConLimite`:** las dos señales en un array dentro de `fetch`, que solo
  acepta una.
- **4 `ListaConLimite`:** el catch pregunta a la señal combinada, que también se aborta por el
  reloj: el timeout se calla como si el usuario se hubiera ido.
- **5 `usePortfolioConLimite` + `PortadaConLimite`:** tu hook del 04, con un reloj para toda la
  carga y el aviso «La API tardó demasiado».

### Verificación

- Solución: 5/5 (tres pasadas), typecheck sin errores, lint limpio. Starters: los cinco rojos;
  el 3 además con `TS2740`.
- Arreglos a medias en rojo: el 3 solo con el reloj y solo con la señal de quien llama, el 4
  sin guardia, y el 5 con la guardia en la combinada o sin distinguir el `TimeoutError`.
- Banco: tarjetas 1–5, probadas en jsdom con el starter y con la solución. Respuestas nuevas:
  «lenta» (5 s) y «500 y luego bien». El fetch de mentira rechaza, como Chrome, lo que no sea
  un `AbortSignal`.
- 267 líneas (techo ~230).

## Sesión 14 nov 2026 — `13/04` ampliado a 10 drills: REPASO (6–10)

A petición tuya: «¿Sabes qué línea de sintaxis me cuesta mucho entender?
`setProjects(ProjectsSchema.parse(lista))`». Teoría nueva y corta: una llamada dentro de
otra se lee de dentro hacia fuera, con tu línea desenrollada como ejemplo y la analogía del
revisor y el buzón.

- **6 `guardarLista`:** la llamada anidada al revés: guardar primero, y parse recibe su
  `undefined`.
- **7 `guardarPerfil`:** el schema equivocado dentro. TypeScript protesta fuera, en guardar,
  porque el tipo viaja de dentro hacia fuera. Es el error de tu drill 5.
- **8 `leerLista`:** sin `await` dentro de los paréntesis: a parse le llega la promesa.
- **9 `validarPortfolio`:** la llamada anidada dentro de un objeto. Es el return de tu
  `fetchLive` (l.66-69).
- **10 `usePortfolioTodoONada`:** tu línea del drill 5. Con el perfil roto, la lista ya estaba
  guardada: sale el aviso con la lista debajo. Ni reordenar los `set` lo arregla.

### Verificación

- Solución en una copia: 10/10 (dos pasadas), typecheck sin errores, lint limpio. Tus drills
  1–5 y tus comentarios, intactos.
- Starters: los cinco rojos; el 6 y el 7 además con `TS2345`, y el 9 con dos `TS2322`.
- Arreglo a medias en rojo: el 10 reordenando los `set` (con la lista rota queda tu cabecera).
- Banco: tarjetas 6–10, probadas en jsdom con el starter y con la solución.
- **Deuda declarada:** 398 líneas con tus comentarios del 1–5.

### Pendiente

- El repaso 6–10 del 04 y el 05 entero, en el orden que quieras.
- Del reparto: el snapshot, al final.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 15 nov 2026 — `13/04` REPASO CERRADO: el archivo, 10/10

El repaso «una llamada dentro de otra», el que nació de tu
`setProjects(ProjectsSchema.parse(lista))`.

- **6 y 7 (14 nov):** los desenrollaste en dos líneas con una variable, que el enunciado
  permitía. El 6 lo leíste de dentro hacia fuera a la primera. El 7, con una analogía tuya:
  la figura de proyectos en el agujero con forma de perfil.
- **8 `leerLista`:** primero en dos líneas con `data`, y un porqué que culpaba al `any`. Con
  tu propia versión delante (el mismo `res.json()`; solo cambia el `await`) y el delivery: a
  parse le llega el número de seguimiento. Después lo plegaste tú solo:
  `ProjectsSchema.parse(await res.json())`.
- **9 `validarPortfolio`:** dijiste que te cuesta escribirla anidada. Receta de plegar: forma
  larga → cada valor por lo que vale → fuera los `const`. Lo cerraste con los dos `parse`
  dentro del objeto. El porqué tenía una trampa: el `parse` de proyectos **sí** corre; lo
  que no llega a pasar es que el objeto se termine de armar. Comprobado con un espía en cada
  `parse`.
- **10 `usePortfolioTodoONada`:** tu `validarPortfolio` dentro del hook. Primero se
  comprueban los dos, después se guarda. Es el matiz que te señalé al cerrar el drill 5 y
  que ese día dejaste como estaba: hoy lo resolviste tú.

**Dónde vive esto en tu código:** el return de `fetchLive` en
`usePortfolioDataWithFallback.js` (l.66-69) es tu drill 9, línea por línea.

### Verificación

- verificar-ejercicio: 10/10, 0 errores de tipos en el archivo (fuera, solo el starter del 3
  del 05), sin `TS6133`, lint limpio.
- **Deuda declarada:** 427 líneas con tus comentarios.

### Pendiente

- El 05 entero (0/5), el timeout.
- Del reparto: el snapshot, al final.
- El porqué del 11 del 12/10, en su línea 419.

## Sesión 18 nov 2026 — `13/05`: escalera del drill 1 (1a–1d)

Empezaste el 1 (`pedirConLimite`) creando un `AbortController` y pasando su `signal` a
`fetch`, con el `if` del `Date.now()` todavía debajo. Test rojo: nadie llama nunca a
`abort()`, así que la petición espera entera y después falla con un `Error` normal. Dijiste
«El drill 1 no lo entiendo. Necesito una escalera».

Cuatro peldaños, debajo del 1:

- **A · lo de debajo del `await` espera.** **1a `cuantoTarda`:** `fin` se toma antes del
  `await` → devuelve 0. **1b `pedirYAnular`:** el `abort()` va después del `await` → llega
  cuando la lista ya está en casa.
- **B · un botón con alarma.** **1c `pedirConAlarma`:** el starter es tu primer intento del
  1. Falta que un `setTimeout` apriete el botón mientras se espera.
- **C · la señal que se aprieta sola.** **1d `pedirConReloj`:** el starter es el 1c resuelto.
  Corta a tiempo, pero sale `AbortError`; con `AbortSignal.timeout` sale `TimeoutError`.

### Verificación

- Solución en una copia: 4/4 en verde, sin errores de tipos ni de lint. El 1b vale de las
  dos formas (`fetch` sin `await` + `abort()`, o `abort()` antes del `fetch`).
- Starters: los cuatro en rojo, solo en el test. Arreglos a medias: el 1c con la alarma
  después del `await` sale rojo. El 1d con el `controller` sin borrar pasa el test, pero lo
  marcan el lint y `TS6133`. El 1c con el `if` del `Date.now()` todavía dentro pasa: es
  código muerto, no un fallo.
- Banco: tarjetas 1a–1d con `ProbarConLimites`, probadas en jsdom con los starters.
- 394 líneas (deuda ya declarada; el 01 y el 02 pasan de 800). Cabecera de 32 líneas.

### Pendiente

- Escalera CERRADA 4/4 el mismo día: 1a (`fin` debajo del `await`), 1b (`setTimeout` de 0 ms antes del `fetch`: te adelantaste al bloque B), 1c (la alarma; dejaste el `if` del `Date.now()`, que ya no hace nada, por decisión tuya) y 1d (`AbortSignal.timeout`). En el 1d confundiste **cuándo** (`limiteMs`) con **quién** corta (la señal), y lo resolviste con la tabla 1c↔1d. Al editar el 1d se borró sin querer el helper `pedirLista`, y se restauró.
- **El drill 1, CERRADO**: `AbortSignal.timeout(limiteMs)` en una `const signal`, y fuera `inicio`, el `if` del `Date.now()` y el `controller`. Porqué: «falla en el segundo 30». Matiz: el starter sí tenía límite (el `if`), pero medía después de la espera.
- **El drill 2, CERRADO**: reutilizaste tu `pedirConReloj` del 1d en los dos intentos, así que cada uno sale con un reloj recién nacido. Te había quedado un `if` que no reintentaba tras un `TimeoutError`, cosa que el enunciado no pide; lo quitaste tú. Porqué: «le quedan 0,6 s, porque el reloj nació antes del primero».
- **El drill 3, CERRADO**: `AbortSignal.any([signal, AbortSignal.timeout(limiteMs)])` dentro de las opciones de `fetch`. Con él, el typecheck del cuaderno queda en 0 errores. Porqué: se aborta la del llamador y la combinada la sigue. Comprobación en el chat: si nadie cancela y salta el reloj, el error es «TimeoutError».
- **El drill 4, CERRADO, con una guardia tuya**: en vez de preguntarle a la suya (`controller.signal.aborted`), le preguntas a la combinada por qué se abortó: `signal.aborted && signal.reason.name === "AbortError"`. Tu primera versión usaba `instanceof DOMException` y salía roja por una rareza del entorno: en vitest+jsdom hay dos clases `DOMException`, y la global no es la del motivo. Comprobado en un archivo temporal. Dato: `signal.reason` es `any` en los tipos del navegador, así que TS no comprueba ese `.name`.
- **El drill 5, CERRADO**: una sola señal combinada para las dos peticiones del `Promise.all`, y el `catch` de tu 4 (desmontaje callado, aviso del reloj, aviso de Zod). Porqué en el chat: «Las dos, porque comparten la misma señal». El que habías escrito no contestaba la pregunta.

### Cierre del archivo

- **`13/05` CERRADO: 5/5 drills + 4/4 peldaños.** verificar-ejercicio: 9/9 tests, 0 errores de tipos en todo el cuaderno, sin `TS6133`, lint limpio.
- Dos veces, al editar un drill, se borró lo que iba justo debajo (`pedirLista` y `PortadaConLimite`) y se restauró. Si la app se cae sin motivo aparente: `pnpm typecheck` y buscar `TS2305`.
- **Deuda declarada:** 523 líneas, con tus comentarios.
- Del reparto: queda el snapshot, que es otro archivo y no se monta sin que lo pidas.

## Sesión 18 nov 2026 (tarde) — escalera del 5 (5a–5g) y `13/06` MONTADO (0/5): el snapshot

Con el 05 ya cerrado y subido, pediste «una escalera para entender el drill 5» y montar el
06. Preguntado qué parte del 5 no te cuadraba, marcaste las cuatro: el orden del efecto, una
señal para dos peticiones, el catch de tres ramas y el hook entero de cero.

**Escalera del 5 (debajo del 5):**

- **A · el orden del efecto.** **5a `PerfilAlMontar`:** el `return` de la limpieza está
  antes de `load()`, y `load()` no corre nunca. **5b `PerfilAlCerrar`:** la limpieza la
  devuelve `load` en vez del efecto, y React no recibe nada.
- **B · una señal, dos peticiones.** **5c `pedirLasDos`:** el perfil sale con
  `new AbortController().signal`, una señal que nadie aprieta (tu 1c otra vez).
- **C · el catch de tres ramas.** **5d `avisoDe`:** el catch de tu 5 sacado a una función;
  la rama de «cualquier Error» va antes que la del reloj. **5e `ListaConAvisos`:** `avisoDe`
  recibe la combinada en vez de la del controller.
- **D · de cero.** **5f `useListaDeCero`** y **5g `usePortadaDeCero`:** el efecto vacío; los
  componentes ya están hechos.

**`13/06` — el plan B** (la mitad de abajo de tu `usePortfolioDataWithFallback.js`):

- **1 `leerSnapshot`:** lo valida con `ProjectsSchema` en vez de `SnapshotSchema` (`TS2739`).
- **2 `pedirConRespaldo`:** el catch se rinde («La API no contestó») en vez de leer el snapshot.
- **3 `cargarConRespaldo`:** el plan B sin su propio `try/catch`: si el snapshot falla, el
  error se escapa.
- **4 `pedirConLimiteYRespaldo`:** el plan B sale con la combinada, que el reloj ya abortó.
- **5 `usePortfolioConRespaldo` + `PortadaConRespaldo`:** tu hook del 05 con red de seguridad
  y el aviso «Datos del último deploy».

### Verificación

- Escalera: solución 16/16 en una copia, 0 errores de tipos y lint limpio. Starters: los
  siete rojos, solo en el test. A medias: `avisoDe` con la combinada (5e y 5f) y el hook sin
  guardia (5g) salen rojos. Sin el 5d fallan el 5e, el 5f y el 5g, porque lo usan.
- 06: solución 5/5 en una copia, 0 errores de tipos y lint limpio. Starters: los cinco rojos;
  el 1 además con `TS2739`. A medias: el plan B con la combinada y el plan B sin `try` (este
  con el `Unhandled Rejection` del error que se escapa) salen rojos.
- Banco: tarjetas 5a–5g y 1–5 del 06, probadas en jsdom con los starters. El fetch de mentira
  responde también a `/data-snapshot.json` (sin Store Pulse) y hay una respuesta nueva, «500 y
  sin snapshot». `ProbarApuntes` acepta botones de respuesta; los del 02 siguen iguales.
- Deuda: el 05 tiene 811 líneas y el 06, 265.

### Pendiente

- La escalera del 5 (0/7) y el 06 (0/5), en el orden que elijas.

## Sesión 19 nov 2026 — escalera del 5 CERRADA (7/7)

Empezaste por la escalera antes que el 06, porque el hook del 06 se monta sobre tu 5.

- **5a, CERRADO:** `load()` antes del `return`. Comprobación en el chat: cuando el efecto
  llega al `return`, el perfil todavía no llegó, porque «load() solo lanza la petición».
- **5b, CERRADO:** sacaste la limpieza de `load` al cuerpo del efecto. Contestaste dos veces
  que el `return` era «del efecto», y era de vocabulario: **el efecto es solo la flecha que
  recibe `useEffect`**, y `load` es otra función metida dentro. Regla: un `return` es de la
  función más cercana que lo encierra; `try`, `catch` e `if` no cuentan. Comprobado con un
  ejemplo nuevo (`saludar`).
- **5c, CERRADO:** la misma `signal` para las dos. Comprobación: el mando de
  `new AbortController()` no se guarda en ninguna variable, así que nadie puede apretarlo.
- **5d, CERRADO:** la ventanilla del reloj antes que la genérica. Comprobado con el ejemplo
  del clima: con la genérica arriba, un 404 nunca llega a «Ciudad no encontrada».
- **5e, CERRADO, con un diseño tuyo:** en vez de pasarle `controller.signal` a `avisoDe`
  (una palabra en el 5e), cambiaste `avisoDe` para que le pregunte el motivo a la
  combinada, igual que en tus drills 4 y 5. Es válido y fue decisión tuya. Tu portfolio usa
  la otra forma (`controller.signal.aborted`, l.96, 101 y 108). La Solución del 5e en las
  pistas describe esa otra forma, no la tuya.
- **5f, CERRADO:** tu 5e convertido en hook. Al editarlo se borró `ListaDeCero` (la tercera
  vez que se va lo de justo debajo) y se restauró.
- **5g, CERRADO:** el hook entero desde una función vacía. Comprobación en el chat: tu
  `avisoDe` sabe que fue un cierre y no el reloj por el motivo (`reason.name === "AbortError"`),
  no por `aborted`, que vale `true` en los dos casos.

### Verificación

- `exercise-05`: 16/16 tests. Typecheck: solo el `TS2739` del starter del 06. Lint limpio.
- Si la app se cae sin motivo aparente: `pnpm typecheck` y buscar `TS2305` o `TS2724`
  (un export que ya no existe).

### Pendiente

- Propuestas abiertas en tus porqués escritos, a decidir por ti: l.624 (5b, «dentro del
  efecto» → «dentro de load»), l.728 (5d, «primer» → «segundo») y l.886 (5g, la razón es el
  motivo de la combinada, no la señal del controller).
- El bloque dice «al terminar, vuelve a leer tu 5».
- El 06 (0/5).

## Sesiones 20 y 21 nov 2026 — `13/06` CERRADO (5/5), con dos escaleras (6/6)

**20 nov.**

- **Drill 1, CERRADO:** `SnapshotSchema.parse` en vez de `ProjectsSchema`. Con él, el typecheck
  del cuaderno quedó en 0.
- **`stale` pasó a llamarse `deRespaldo`**, porque te resultaba confuso. Lo elegiste tú: es el
  vocabulario del archivo (`pedirConRespaldo`, `PortadaConRespaldo`…). Se cambió en el
  material, el test, las pistas y el banco, y en «Las piezas» quedó el puente: en tu
  portfolio se llama `stale`.
- **Drill 2, CERRADO:** el catch ya no se rinde, lee el snapshot. Porqué en el chat: «nadie, el
  catch lanza el error y no lee el snapshot». Al probarlo en el banco lo resumiste así: «el
  usuario nunca pierde la experiencia: los datos pueden fallar en A, pero se obtienen de B».
- **Drill 3, CERRADO:** el plan B con su propio `try/catch`. Porqué en el chat: «ninguno, el
  error se escapa de la función».

**21 nov.**

- **Drill 4:** arreglado (el snapshot con `signal`), y el porqué del chat estaba bien («true,
  el reloj ya abortó la combinada»). Pero dijiste que no entendías **por qué una petición
  necesita la combinada y la otra solo `signal`**, así que **queda reabierto** hasta que lo
  veas. Se volvió a cerrar con el 4c (abajo).
- **Escalera del 4 (4a–4c), MONTADA (0/3)**, debajo del 4. A · en vivo, dos motivos para
  cortar: **4a** `enVivoConReloj` (mira el reloj con un if al salir y no lo escucha) y **4b**
  `enVivoConSalida` (lo mismo con el usuario). B · el respaldo: **4c**
  `respaldoConLaQueQueda` (el snapshot sale con la combinada ya abortada).
- **Escalera del 5 (5a–5c), MONTADA (0/3)**, antes del 5, para que llegues a él con las piezas
  practicadas. Marcaste las tres partes que te frenaban: **5a** `usePerfilConRespaldo` (el
  plan B dentro del load), **5b** `cargarConGuardias` (falta la guardia del catch de dentro) y
  **5c** `useListaConRespaldo` (el camino del snapshot guarda un error en vez de
  `deRespaldo`).

### Verificación

- Solución completa en una copia: 11/11 tests, 0 errores de tipos y lint limpio. Starters: los
  seis peldaños rojos, solo en el test. A medias, rojos: el 4a solo con el reloj (además
  `TS6133`, `signal` sin usar), el 4c con `new AbortController().signal` y el 5c quitando solo
  el `setError`.
- Al montar el 4c, la primera versión dejaba `combinada` sin usar en la solución (`TS6133`).
  Se rehízo para que cada señal tenga un trabajo: en vivo con la combinada, y el snapshot en el
  catch.
- El fetch de mentira del test acepta `snapshotMs`, para alargar el snapshot. El
  `ProbarApuntes` del banco acepta `cancelarCon`, para cancelar con el snapshot a medias. Los
  usos anteriores siguen iguales.
- Banco: tarjetas 4a–4c y 5a–5c, comprobadas pintando el bloque en jsdom.
- **Deuda declarada:** 629 líneas, con tus comentarios.

**21 nov, después de montar.**

- **4a y 4b, CERRADOS:** en los dos, `AbortSignal.any([signal, reloj])` y la petición con la
  combinada. Porqué del 4a (pegado de tu chat): el reloj solo se mira al principio. Tu
  resumen de los dos: ninguna de las cuatro versiones escuchaba las dos señales a la vez.
  El matiz: `AbortSignal.any` es el cómo; el porqué es que fetch escucha **una sola** señal,
  y un `if` antes del `await` mira una sola vez.
- **4c, CERRADO, y con él el drill 4 otra vez:** el snapshot con `signal`. «Aquí entendí
  mejor lo que no entendí con el 4 original.» Las dos razones juntas: la combinada ya nace
  abortada por el reloj, y el snapshot no necesita reloj porque está en el mismo servidor.
- **5a, CERRADO:** el plan B dentro del `load`, con su propio `try` y el `setError` solo en el
  catch de dentro. Porqué: «se rinde, guarda el error y ni señal del snapshot».
- **5b, CERRADO:** la guardia en el catch de dentro. Primero contestaste «ninguno lo atrapa»:
  era **ninguna guardia lo frena**, pero un catch sí lo atrapa. Porqué: «al catch de dentro,
  y apunta el error de la cancelación».
- **5c, CERRADO:** `setDeRespaldo(true)` en vez de `setError`. Primero dijiste «no se valida
  con Zod» y «tiramos un error»: `leerSnapshot` ya valida, y `setError` **guarda**, no lanza.
  Porqué: «nunca se pinta, el return sale antes de llegar a la lista».
- **Drill 5, CERRADO:** tu hook entero. Se borró `PortadaConRespaldo` y se restauró. Los
  `parse` que añadiste validaban la lista con `ProjectSchema`, que es un proyecto suelto (Zod:
  «expected object, received array»); lo cambiaste a `ProjectsSchema`. Esas validaciones
  repiten las de `pedirEnVivo` y `leerSnapshot`: quitarlas o no, tú decides. Porqué en el
  chat: «la del controller, la aborta el cleanup al desmontar».

### Verificación del cierre

- 11/11 tests, 0 errores de tipos y lint limpio. Todos los chips del 06 marcados.
- Dos veces se perdió algo en el 06: el porqué del 5a (lo pisó un guardado tuyo) y
  `PortadaConRespaldo`. Recargar el archivo después de cada edit mío.

### Lo que viene: la 13 llega al 10, por Smart-Cooler

Con el 06 escribiste entero tu `usePortfolioDataWithFallback.js`. Pediste que la carpeta
llegue al 10, y elegiste aterrizar en el `useWeather.jsx` de Smart-Cooler:

- **07:** un fetch que depende de algo (`[lat, lon]`): si cambia la ciudad, se cancela la
  vieja.
- **08:** volver a pedir a mano: «Reintentar» (`refresh` y `refreshTick`).
- **09:** volver a pedir solo: polling (`setInterval` en el efecto y su limpieza).
- **10:** capstone: tu `useWeather` tipado, con Zod para Open-Meteo.

### Pendiente

- Montar el 07.
- Nada del 06 está subido todavía.

> Al cierre: el 06 se subió en `f3cb7`, y el porqué del 5 en `59ba8`.

## Sesión 21 nov 2026 (noche) — `13/07` y `13/08` MONTADOS (0/5 y 0/5): Smart-Cooler

Los dos aterrizan en tu `useWeather.jsx` (Smart-Cooler), la ruta que elegiste para llegar al
10. Clima de Open-Meteo con Zod, recortado a la temperatura; Santiago tarda mucho a propósito
y Valparaíso poco.

**Un ajuste al plan, con su motivo.** El 07 iba a ser «un fetch que depende de algo: cambia la
ciudad y se cancela la vieja». Al montarlo salió que eso **ya lo hiciste en el 13/02**: el `id`
en las deps, la limpieza que aborta y la respuesta que llega tarde y pisa (`FichaQueNoEscucha`,
`useProyecto(id)`). Así que el 07 se queda con lo que tu `useWeather` tiene y el cuaderno no:
**la bandera `isCancelled` y dónde vive el controller**. El bug de tu hook sigue reservado para
que lo encuentres tú: el 🔭 del 07 te manda a mirarlo al cerrar.

**`13/07` — la ciudad vieja: ignorar su respuesta o cancelarla**

- T1 · la bandera: **1** `useTemperaturaConBandera` (la mira antes del await) · **2**
  `useTemperaturaConRef` (la bandera en un ref: una sola para todas las ejecuciones).
- T2 · el mando: **3** `useTemperaturaCancelable` (el controller nace dentro de cargar y solo
  lo aborta un finally) · **4** `useTemperaturaConLasDos` (la bandera y ese controller: la
  tarjeta se ve bien, pero Santiago no se cancela).
- TU HOOK: **5** `useClima` + `TarjetaClima`, desde una función vacía, con una sola protección.

**`13/08` — «Reintentar»: repetir el efecto a mano**

- T1 · el contador en las deps: **1** `useRastroDeIntentos` (`setIntento(intento)`: el mismo
  valor, React no repinta) · **2** `useRastroQueNoEscucha` (intento sube, pero no está en las
  deps, y el linter no lo pide). Sin red: el efecto apunta «pide».
- T2 · cada intento deja el estado listo: **3** `useClimaConAvisoPegado` (el éxito no borra el
  aviso) · **4** `useClimaSinEspera` (el clic no pone «Cargando…»).
- TU HOOK: **5** `useClimaConReintento` + `TarjetaClimaConReintento`, desde una función vacía.
- `useCallback` queda fuera, declarado en un 💡: tu `refresh` lo usa, aquí no hace falta.

### Verificación

- Soluciones en una copia: 07 5/5 y 08 5/5, 0 errores de tipos y lint limpio. Starters: los
  diez rojos, solo en el test (ninguno pasa con el fallo dentro). A medias, rojos: en el 07,
  la limpieza que no toca la bandera, el controller subido sin abort() y el 5 sin guardia; en
  el 08, el 5 sin intento en las deps y sin guardia.
- Comprobado que el lint de React marca `setCargando(true)` en el cuerpo del efecto (la Trampa
  de la Teoría 2 del 08). Dentro de cargar, antes del await, pasa test y lint: las pistas lo
  dicen.
- Banco: el fetch de mentira responde también a Open-Meteo, y cuenta enviadas, canceladas y
  respondidas. Tarjetas 1–5 del 07 (`ConCiudades`) y 1–5 del 08 (`ConIntentos` y
  `ConFallos`), probadas con los starters pintando el bloque en jsdom.
- Skill `verificar-ejercicio`: todo en orden salvo el largo. **Deuda declarada:** 285 líneas
  el 07 y 272 el 08 (techo ~230).

### Pendiente

- El 07 (0/5), y después el 08 (0/5).
- El 09 (polling) y el 10 (tu `useWeather` tipado), sin montar.
- Nada del 07 ni del 08 está subido todavía.

> Al cierre: el 07 se cerró el 22 nov (entrada siguiente). El 08 y la subida siguen pendientes.

## Sesión 21–22 nov 2026 — `13/07` CERRADO 5/5: bandera vs mando, y el bug de tu `useWeather`

**Un nombre cambiado.** `caducada` no se entendía: pasó a **`ignorar`** (`ignorarRef` en el 2),
que es el `ignore` de la documentación de React y se lee solo: `if (ignorar) return;`. La
Teoría 1 explica ahora qué es una bandera (un true/false que avisa entre dos partes del código
que no se hablan, como el letrero «LIBRE» del taxi), quién la levanta (la limpieza) y quién la
mira (cargar). En la analogía, la bandera es el «NO» pegado en el pedido de pepperoni.

- **1** — la bandera, mirada después del await. Porqué: «El problema con el starter es que
  siempre se mirará la bandera antes que el await». Lo que faltaba: antes del await la limpieza
  aún no ha corrido, así que vale false siempre, y después nadie la vuelve a mirar.
- **2** — un `let` dentro del efecto en vez del ref, y `useRef` fuera del import. Costó: la
  primera respuesta («el ref no se puede cambiar», «let para que sea modificable») no era; la
  segunda suponía que no se cambiaba de ciudad. Con la premisa delante: «Pone false. La última
  línea que escribió en la caja fue la de Valparaíso, ignorarRef.current = false al empezar su
  efecto». Una sola caja para todas las ejecuciones; con el let, un papel en cada pedido.
- **3** — el controller sube al efecto y la limpieza lo aborta. Porqué: «Nadie, el controller
  vive dentro de cargar». Matiz: el abort() del finally existe, pero llega tarde (cancelar el
  pepperoni cuando ya te lo comiste).
- **4** — controller en el efecto, sin finally, y la limpieza hace las dos cosas. Primero
  listaste las tres piezas rotas (el qué); con dos preguntas salió el porqué: «Nadie la
  abortaría porque el abort estaba mal hecho. El if (ignorar) return, la bandera tira la
  respuesta». Ignorar no es cancelar: la petición viajó entera.
- **5** — `useClima` de cero, a la primera. El porqué estaba escrito en el archivo; comprobado
  en el chat: «Porque el abort hace que el fetch lance un error».

**🔭 Tu `useWeather` (l.186-258).** Dijiste «está complicadísimo»: son nueve piezas en un solo
efecto, y seis ya las habías trabajado. Tu veredicto: «la limpieza no toca el controller. El
controller está dentro del finally, no en el return». Es el starter del drill 4 línea por
línea: la petición de la ciudad vieja no se cancela, solo se ignora. **Lo encontraste tú.**
Además, como entre los dos fetch nadie mira `isCancelled`, el de la calidad del aire de la
ciudad vieja arranca igual. No se tocó el proyecto: el arreglo es el del 4 y va en el 10.

**Abierto, decisión tuya:** tus comentarios del 1, el 2 y el 4 dicen que la bandera indica que
el efecto «ha sido cancelado». La bandera no cancela nada: ignora; lo que cancela es `abort()`.

**Incidencia.** Mientras escribías en el archivo, tu pestaña de VS Code guardó encima de mis
pegados cuatro veces. Desde ahora: con el archivo abierto, pegas tú, o cierras la pestaña y
pego yo.

### Verificación

- Tests 5/5, 0 errores de tipos, lint limpio. Chips 1–5 del 07 en «resuelto».
- Skill `verificar-ejercicio`: todo en orden salvo el largo, ahora 376 líneas con tus
  comentarios.

### Pendiente

- El 08 (0/5).
- El 09 (polling) y el 10 (tu `useWeather` tipado), sin montar.
- Nada subido: el 07 y el 08 enteros, el banco y la bitácora.

## Sesión 22–23 nov 2026 — `13/08` CERRADO 5/5: «Reintentar»

- **1** — `setIntento(intento + 1)`. Porqué: «setIntento(intento) no hace nada, React pinta lo
  mismo». Matiz: con el mismo valor React ni repinta ni vuelve a correr el efecto.
- **2** — `intento` a las deps. Porqué: «El efecto no corre porque intento no forma parte del
  array de dependencias». El sujeto se corrigió en el chat: `intento` sí cambia; el que no
  corre es el efecto.
- **3** — `setError(null)` en el `try`, después de `setGrados`. Tu imagen: «un extintor de
  incendios dentro del try». La primera versión decía que la temperatura «llega bien y pinta
  bien». Con la tarjeta delante salió la otra mitad: «pintaría sólo error porque if(error) gana
  en la jerarquía». `if (error)` se pregunta antes y hace `return`, y nunca llega a `{grados}`.
- **4** — **lo hiciste solo.** El diagnóstico era tuyo y estaba bien: `cargando` se queda en
  `false`. El primer arreglo puso `setCargando(true)` dentro de `cargar()`, que es la TRAMPA de
  la Teoría 2: cae en el efecto y no en el manejador. Lo moviste a `reintentar`. Preguntaste si
  `setError(null)` también va ahí: no, porque cambiar de ciudad no pasa por `reintentar` y el
  aviso volvería a quedarse pegado. El post-it se tira cuando contestan, no al rellamar. Porqué:
  primero «la función reintentar» (eso era tu arreglo, no el starter); con el starter delante:
  «Nadie, sigue en false del primer intento».
- **5** — `useClimaConReintento` desde cero, a la primera, con todo lo anterior junto. El
  porqué estaba escrito en el archivo. En el chat se comprobó su última frase («se aborta al
  desmontar el efecto»): «No se desmonta nada, corre porque cambiaron lat y lon». Esa frase
  reemplaza la vieja en el archivo.

**Abierto, decisión tuya** (sin tocar, son tus comentarios):
- Drill 3, l.202: `pedirTemperatura` es una función, no un «molde». En tu material, «molde» es
  un type.
- Drill 3, l.208-210: el bloque no es del todo como un `finally`. Si la petición se abortó, el
  `return` del `catch` se salta `setCargando(false)`.

**Lo que el test no ve.** La TRAMPA de la Teoría 2 habla del cuerpo del efecto, que el lint sí
marca. Tu primer `setCargando(true)`, dentro de `cargar()`, pasa el test y el lint; la Pista 4
del 4 ya lo cuenta (es lo que hace tu `useWeather`, l.198): se pinta una vez el aviso antes de
«Cargando…».

**Incidencia.** El autocompletado metió `import { set } from "zod"` mientras escribías
`setCargando`: era el único error de tipos y de lint.

### Verificación

- Tests 5/5, 0 errores de tipos, lint limpio. Chips 1–5 del 08 en «resuelto».
- Skill `verificar-ejercicio`: todo en orden salvo el largo (325 líneas con tus comentarios).

### Pendiente

- El 09 (polling) y el 10 (tu `useWeather` tipado), sin montar.

## Sesión 23 nov 2026 — `13/09` y `13/10` MONTADOS (0/5 y 0/5): la 13 llega al 10

El temario te lo propuse antes de montar, y dijiste «Montemoslo así». Los dos aterrizan en tu
`useWeather.jsx`.

**`13/09` — el polling: volver a pedir solo** (tu reloj, l.172-179, y tu polling, l.250-256)

- T1 · el intervalo vive en el efecto, sin red (apunta «tic», como el rastro del 08): **1**
  `useTicQueNoPara` (sin limpieza) · **2** `useTicQueNoArranca` (`return clearInterval(id)`: la
  limpieza es la llamada, no una función) · **3** `useSegundos` (`setSegundos(segundos + 1)` con
  las deps vacías se queda en 1; la restricción «las deps se quedan vacías» está declarada, y
  el test cuenta cuántas veces nace el intervalo). En el 08 daba igual qué forma del set usaras;
  aquí solo vale la de función. 💡 el `useState(() => …)` de tu reloj.
- T2 · el intervalo que pide: **4** `useClimaQueSigue` (la limpieza aborta, pero el intervalo de
  Santiago sigue pidiendo).
- TU HOOK: **5** `useClimaQueSeRefresca` + `TarjetaClimaQueSeRefresca`, desde una función vacía.

**`13/10` — tu `useWeather`, tipado**

Lo nuevo es puro TypeScript: tu `tsconfig` tiene `noUncheckedIndexedAccess`, y con eso
`arr[i]` es `T | undefined`. Son justo las 140 líneas de helpers de tu hook.

- T1 · el campo que puede faltar (`.optional()`): **1** `HorasSchema` (is_day obligatorio en el
  starter).
- T2 · arrays paralelos por índice: **2** `temperaturaDe` (una lectura; el test pide que 0 °C
  siga siendo un dato) · **3** `armarPronostico` (tu `buildForecast`: el día con un hueco no
  sale) · **4** `esDeDia` (tu `resolveIsDayValue`: undefined es «no sé», no «no»).
- TU HOOK: **5** `useWeather` + `TarjetaWeather`: Zod, el aire, el reintento y el polling en un
  solo efecto. El test cambia de ciudad con el aire de Santiago en camino: con tu estructura de
  ahora (el controller dentro de `fetchWeather`) sale rojo. `useState` no está en el import a
  propósito: lo dice el bloque TU HOOK.
- Fuera, a propósito: `useMemo` con `nowTick` y `buildCurrentMetrics` con el `reduce` del UV.

### Verificación

- Soluciones en una copia (borrada): 09 5/5 y 10 5/5 tres veces seguidas, 0 errores de tipos,
  lint limpio. Starters: los diez rojos en el test, ninguno verde con el fallo dentro. Errores
  de tipos solo en el 2 y el 3 del 10 (TS2345); aviso del lint solo en el 3 del 09.
- A medias, todos rojos. En el 09: segundos en las deps, clearInterval en lugar de abort, y en
  el 5 sin guardia, sin `setError(null)`, solo abort o solo clearInterval. En el 10: `.nullable()`,
  `if (!grados)`, el día sin comprobar, `is_day === 1` como única pregunta, y en el 5 sin
  intento en las deps, sin `setCargando(true)`, sin `setError(null)`, sin guardia, sin
  clearInterval y con el controller dentro de cargar. Con `Promise.all` también pasa: es válido.
- Pistas: los literales (TS2345, el TS2769 de `new Date(horas.time[i])` y los mensajes del test)
  sacados de la salida real.
- Banco: el Open-Meteo de mentira cuenta las llamadas de cada ciudad (también las que nacen
  canceladas), sube 1 °C por respuesta en las tarjetas del polling, trae los días y responde a
  la API del aire con su propio contador. Tarjetas 1–5 del 09 (`ConTics`, `ConMontaje`,
  `ConPolling`) y 1–5 del 10 (`ProbarCasos` y `ConPolling` con el aire), probadas en jsdom con
  los starters y con las soluciones. No probadas en Chrome.
- Skill `verificar-ejercicio`: sin problemas mecánicos. 217 líneas el 09 y 249 el 10.
- Un tropiezo mío, arreglado: en el test del 09, quitar el reloj falso antes que el espía de
  `setInterval` dejaba el reloj falso puesto para el 4 y el 5.

### Pendiente

- El 09 (0/5) y después el 10 (0/5).
- Nada del montaje está subido.

## Sesión 23 nov 2026 (noche) — `13/09`: drill 3 CERRADO (3/5) y ESCALERAS 4a–4c y 5a–5c MONTADAS (0/6)

- **3** — `setSegundos((prev) => prev + 1)` con las deps vacías. Antes probó con `[segundos]` en
  las deps (la TRAMPA): pintaba bien, pero creaba un intervalo por segundo. Porqué: el intervalo
  nace una vez y ve `segundos = 0` siempre, así que calcula `0 + 1`. Tu comentario dice
  «problemas de cierre»: es el *closure*.
- **«El drill 4 no lo entiendo. Ya me perdí»** → con la tabla de lo que hace React al cambiar
  de ciudad delante, pidió una escalera «que me sirva para entender a la perfección el 4 y el 5».

### La escalera

- Antes del 4, una cosa viva por peldaño: **4a** `useRelojQueSeQueda` (solo el reloj, con
  rastro: al cambiar de ciudad se intercalan las dos) · **4b** `useClimaQueLlegaTarde` (solo la
  petición: Santiago llega tarde y pisa) · **4c** `useClimaQueSeCruza` (las dos, y la limpieza
  solo para el reloj). El 4 es el 4c con la otra mitad rota.
- Antes del 5, el hook entero con una pieza rota: **5a** `useClimaConAvisoQueNoSeVa` (el
  aviso pegado del 08, con el reloj como reintento) · **5b** `useClimaConFalsaAlarma` (sin
  guardia: la cancelada deja aviso) · **5c** `useClimaConMandoPorVuelta` (el controller
  dentro de `cargar`, como tu `useWeather`).
- `ClimaAlDia` se movió a la escalera del 5, con un 📌 junto al drill 5.

### Verificación

- Soluciones en una copia (borrada): los seis peldaños en verde tres veces seguidas, 0 errores
  de tipos, lint limpio. Starters: los seis rojos, cada uno con su mensaje. El 4c, con abort
  EN VEZ de clearInterval, también sale rojo: «suma la otra línea a la limpieza, no la cambies».
- En el 4c y el 5c el test vuelve a pedir cada 0,4 s, para que la respuesta tardía de
  Santiago (0,2 s) se vea antes de la vuelta siguiente.
- Banco: tarjetas 4a–4c y 5a–5c (`ConRelojDeCiudad` nuevo; `ConCiudades` y `ConPolling`
  reutilizados), probadas en jsdom con los starters: el 4a mezcla las dos ciudades en el
  rastro, el 4c enseña 24 °C a los 2,5 s y el 5b, el aviso al cambiar de ciudad. No probadas
  en Chrome.
- Skill `verificar-ejercicio`: sin problemas salvo el largo (453 líneas, como todo archivo con
  escalera).

### Pendiente

- Los peldaños 4a–4c, el 4, los peldaños 5a–5c y el 5. Después, el 10 (0/5).
- En el catch del 4 hay un `setGrados((prev) => prev)` tuyo: no hace nada (devuelve el mismo
  valor). Sin tocar.
- Nada del 09 ni del 10 está subido.

## Sesión 24 nov 2026 — `13/09` CERRADO 5/5 + ESCALERAS 6/6: el polling

- **4a** — `const id = setInterval(…)` + `return () => clearInterval(id)`. Porqué: «Nadie» para el
  reloj de Santiago; en el chat, «Nada, no hay limpieza». Se corrigió el orden: React corre la
  limpieza de Santiago antes del efecto de Valparaíso, pero no tiene nada que llamar.
- **4b** — `return () => controller.abort()`. En el chat: «Porque nadie llamaba a
  controller.abort(), no había limpieza». El controller ya estaba; faltaba apretar el botón.
- **4c** — la limpieza con las dos líneas. El porqué escrito ya nombraba lo que faltaba: solo
  paraba el reloj, no abortaba la petición.
- **4** — la limpieza del 4c. El primer porqué describía el starter del 4c («no había
  limpieza… pisaba»); con la limpieza del starter delante: «Apaga la petición, pero deja vivo el
  intervalo». Matiz: las vueltas de Santiago nacen canceladas (mismo controller, ya abortado),
  así que se siguen pidiendo pero no pisan. El `catch` volvió al comentario del starter: ver
  «Lo que el test no ve».
- **5a** — `setError(null)` después de `setGrados`. Matiz de vocabulario: «limpieza» es el
  `return` del efecto; el aviso lo borra el `try`.
- **5b** — la guardia `if (controller.signal.aborted) return;`. En el chat: «abort() hace que
  la petición falle y cae al catch». Para el `catch`, cancelar y fallar se ven igual.
- **5c** — primero un controller en el efecto, pero con el de `cargar` todavía dentro: dos con
  el mismo nombre, y `cargar` usaba el suyo (test rojo, typecheck y lint callados). Al quitar el
  de dentro, verde. Es la TRAMPA de tu `useWeather`.
- **5** — tu hook, con todo lo de la escalera junto. El porqué pegado venía en markdown y borró
  la última línea de la pregunta; se cambió por tu respuesta del chat. Matiz: más que la
  memoria, lo que importa es que la vuelta en camino ya no escribe en el estado.

**Abierto, decisión tuya** (sin tocar):
- 4b y 4c: `setGrados(null)` en el `catch`. Una cancelada o una vuelta fallida vuelve a
  «Cargando…» aunque ya hubiera temperatura.
- Tus comentarios «null si no se ha podido obtener» (4, 5a, 5b, 5c): en estos hooks, `null` es
  «todavía no llega ninguna»; el fallo va en `error`. Y en el 4c, «a la vez seteamos»: primero
  espera, después escribe.

**Lo que el test no ve.** «Si una vuelta falla, se queda la última» (4, y por herencia el 4c):
ni el test ni el banco hacen fallar una vuelta. `setGrados(null)` pasaba en verde.

**Incidencia.** Otra vez el autocompletado: `import { set, z } from "zod"` al escribir
`setError` en el 5a (TS6133 + lint). Igual que en el 08.

### Verificación

- Tests 11/11, 0 errores de tipos en el 09 (los 3 del starter del 10, aparte), lint limpio.
  Chips 4a–4c, 4, 5a–5c y 5 en «resuelto».
- Skill `verificar-ejercicio`: sin TS6133, enunciados dentro del techo, sin trace lines. 561
  líneas con tus comentarios.

### Pendiente

- El 10 (0/5): tu `useWeather` tipado.
- Nada del 09 de hoy está subido.

## Sesión 25 nov 2026 — `13/10`: drill 1 CERRADO y ESCALERA 3a–3d MONTADA (3/4)

- **1** (24 nov, por la noche) — `is_day: z.array(z.number()).optional()`. Primero con
  `z.boolean()`, por tu comentario del `useWeather`: test rojo. En el chat: «Que is_day venga sí
  o sí, es obligatorio».
- **2** — `temperaturas[i] === undefined ? null : Math.round(temperaturas[i])`. Verde y sin
  errores de tipos: TypeScript recuerda la comprobación de `temperaturas[i]` mientras ni el array
  ni `i` cambien (con `i + 1` ya no). Porqué vacío.
- **`Dia`** — se ensanchó a `min: number | null; max: number | null`, en una línea que decía «ya
  están bien»: los tipos callaron, pero el test del 3 seguía rojo. Devuelto a su forma.
- **3** — `map` → `null` → `.filter((dia): dia is Dia => dia !== null)`. Verde, pero «toda esa
  lógica junta me cuesta entenderla» → escalera, una pieza de tu 3 por peldaño:
  - **3a** `maximasPorDia` — `(fecha, i)`. En el chat: en la vuelta del 2026-11-24, «i vale 1 y
    lee 26.8, que redondea a 27».
  - **3b** `rangoDelDia` — `|| max === undefined`. En el chat: «Hasta la tercera»: el `return`
    sale y a la cuarta solo llega `number`. Porqué ajustado pegado.
  - **3c** `fechasConMaxima` — `null` en el map + `filter` con predicado. «El map no filtra nada,
    solo transforma».
  - **3d** `diasConMaxima` — `dia is Maxima` en lugar de `: boolean`. Sin errores de tipos;
    porqué vacío, sin revisar.
- **4** — resuelto (test verde), sin revisar.
- **Moldes de `Dias`** — un 📌 con los datos del test en columnas encima del 3a–3d y del 3, a
  petición tuya.
- **Trazas** — `rangoDelDia(…, 0)` estaba anotada «14–24 °C» y daba «12–10 °C»: las llamadas se
  ejecutan, pero nada comprueba el comentario. Corregida por ti, con una máxima por encima de la
  mínima. `[15, undefined]` → `[15]`: un día sin máxima es un array más corto, no un `undefined`
  dentro. Fechas de 2024 a 2026.

**Prettier** — «no me gusta que las funciones se reseteen solas al guardar»: `printWidth` de 100
a 120. Solo cambia el formato, nunca la lógica. La firma de `pedirClima` (123) sigue partida, y
un objeto ya desplegado se queda desplegado. Hay 125 archivos de `src` que juntarían líneas al
guardarlos.

**Abierto, decisión tuya:** los comentarios con tono de autocompletado encima del 2, del 3 y del
3a («Utilizamos un operador ternario…», «Primero, usamos .map…»). Ofrecido quitarlos al cerrar.

### Verificación

- Tests 8/9 (falta el 5, en starter), 0 errores de tipos, lint limpio. Chips 1 y 3a–3c en
  «resuelto».
- Escalera probada en una copia: solución y alternativas en verde. Señal de los starters: el 3a
  en el test, el 3b y el 3c en los dos, y el 3d solo en el compilador (el «uno pasa el test con el
  fallo dentro» de la cabecera). Skill `verificar-ejercicio`: sin TS6133, enunciados de 3–4
  líneas. 550 líneas con tus trazas y los moldes.

### Pendiente

- Los porqués del 2, del 3 y del 3d; revisar el 3d y el 4.
- El 5: tu hook.

## Sesión 27 nov 2026 — `13/10` CERRADO 13/13: los porqués, la ESCALERA 5a–5d y tu useWeather

**Prettier** — `printWidth` de 120 a 140, cambio tuyo, para que la firma de `pedirClima` quepa en
una línea; antes del commit lo dejaste en **110**. (El mensaje del commit `0b600` dice 140 por
error: lo que se subió es 110.) Con 110, al guardar, Prettier parte líneas que a 120 cabían.

**Calentamiento: los porqués pendientes, en el chat y de uno en uno.**

- **2** — «undefined»: lo que recibe `Math.round` con una `i` fuera del array.
- **3** — `Math.round(undefined)` en la consola. Primero salió 0.3 (el autocompletado la cambió
  por `Math.random`), luego NaN. «Sale el día, pero con max NaN. Por eso es importante el embudo
  que hacemos con los ifs». Tu porqué escrito decía «revienta»: reemplazado.
- **3d** — primero «TypeScript no conocía el molde de Maxima», pero sí lo conocía: es el tipo de
  retorno. Con el error partido en dos (lo que cree tener / lo que prometiste): «Un null».
- **4** — «Debería devolver un false» y, con la tabla 1 / 0 / hueco, «Ahí tenemos que entrar
  nosotros… a validar mediante la hora». Matiz: con el starter nunca sale un `undefined`, porque
  `=== 1` siempre da un booleano. El hueco se convierte en «de noche» sin hacer ruido.

**ESCALERA 5a–5d** — «Es demasiado». El 5 era tu 5 del 08 más la limpieza de tu 5 del 09; solo era
nuevo pedir dos cosas y juntarlas. Cada peldaño traía el anterior arreglado más una capa rota:

- **5a** `useClimaQueOlvidaElAire` — `Promise.all` + `{ ...climaData, aire: aireData }`. En el
  chat: la tarjeta leía `undefined` en `clima.aire`, no `null`.
- **5b** `useAireConMandoPropio` — sacaste `mandoDelAire` al efecto y lo abortas en la limpieza
  (dos controllers que se abortan juntos). Tu porqué decía «al desmontar el componente». En el
  chat: «Porque cambiaron lat y lon». Comentarios ajustados a lo que hace el código.
- **5c** `useClimaQueSigueEnSantiago` — `id` + `clearInterval`. Tu porqué decía que Santiago
  «podía sobrescribir». En el chat: el controller «Ya está abortado», así que las peticiones nuevas
  nacen canceladas: no pisan, pero se siguen haciendo.
- **5d** `useReintentoQueEspera` — lo resolviste solo con `contador`. En el chat: «Nada
  realmente, el efecto no escucha cargando» → «El re-montaje» → con el glosario de cuatro filas
  (montar · desmontar · el efecto vuelve a correr · una vuelta del intervalo), «La vuelta del
  intervalo».

**5** `useWeather` — tu 5d entero, con `Promise.all`. Porqué escrito: el mismo controller corta el
clima y el aire, y lo aborta la limpieza al desmontar o al cambiar las dependencias.

**Lo que se te cruzó hoy fue vocabulario, no mecanismo:** cuatro veces «desmontar» o «re-montaje»
por «cambiaron las dependencias». Las cuatro veces lo contestaste bien en cuanto se separaron.

**Con esto, la carpeta 13 queda cerrada entera: 110 de 110** (60 drills y 50 peldaños, del 3 al 27
de noviembre).

### Verificación

- Tests 13/13, 0 errores de tipos, lint limpio. Chips 2, 3, 3d, 4, 5a–5d y 5 en «resuelto».
- Escalera probada en una copia, ya borrada, con dos `await` seguidos y con `Promise.all`. Señal de
  los starters: el 5a en los dos (TS2345 + test), y del 5b al 5d en el test. Skill
  `verificar-ejercicio`: sin TS6133, enunciados de 3–6 líneas, 902 líneas con tus comentarios
  (deuda, como el 09).
- Trazas vivas comentadas al cerrar, a petición tuya: `maximasPorDia` ×3, `rangoDelDia` ×2,
  `armarPronostico` ×2 y `esDeDia`.

### Abierto, decisión tuya

- Los comentarios con tono de autocompletado, y en el 5a la línea del 500 sin el matiz del aire.

## Carpeta `14-context-refs` — el temario (27 nov 2026)

Como la 13, aterriza en tu código: el contexto de **Store Pulse** (`datasetContext.ts` +
`DatasetProvider.tsx`, ya en TS) y el de **Sport Mindset** (`CartContext.jsx` + `useCart.js`, en
JS), y los refs de Sport Mindset (`HeaderSearch`, `Carousel`) y de Smart-Cooler (`handleNextRef`
del `WizardModal`). Diez archivos de cinco drills, montados de uno en uno.

| Archivo | Concepto | Dónde lo reconoces |
|---|---|---|
| 14/01 | el contexto: crear, proveer y leer | `<DatasetContext value>`; tu CartContext usa `.Provider` |
| 14/02 | el contexto que puede faltar: `null` y un hook que lanza | `useDatasetState`; tu `useCart` no tiene guardia |
| 14/03 | un valor con estado y funciones, y el Provider propio con `children` | tu `CartProvider` |
| 14/04 | el estado de carga en el contexto (`loading / error / ready`) | `DatasetProvider` |
| 14/05 | ref como caja: un valor que sobrevive a los renders sin repintar | `handleNextRef` de Smart-Cooler; el id de un intervalo que paras desde un botón |
| 14/06 | callback ref: React avisa cuando el elemento aparece y cuando desaparece | el `setTimeout(…, 0)` de tu `HeaderSearch` |
| 14/07 | ref como prop: React 19 sin `forwardRef`, y el componente tipado con `ComponentProps<"input">` | un `<Input>` tuyo que pasa el ref al `<input>` |
| 14/08 | contexto + `useReducer` | el carrito como reducer |
| 14/09 | el `value` que cambia en cada render: `useMemo` y `useCallback` | tu `CartProvider` |
| 14/10 | tu carrito, tipado: el cierre | `CartContext` + `useCart` + `HeaderSearch` |

**Corrección antes de montar:** el primer temario tenía un 14/05 de ref al DOM
(`useRef<HTMLInputElement>(null)`, `.current` en `null`), y eso ya lo hiciste del 12/03 al 12/06 y
en el repaso del 12/10. El 05–07 quedó replanteado como en la tabla, con tu ok, para no repetir la 12.

## Sesión 27 nov 2026 (noche) — `14/01` MONTADO (0/5): el contexto

- **TEORÍA 1** · createContext y su tipo → **1** `TemaContext`: `createContext("claro")` saca
  `string`, y `FONDO[tema]` da TS7053. Solo en el compilador: es el «uno pasa el test con el fallo
  dentro» de la cabecera.
- **TEORÍA 2** · proveer y leer → **2** `AppConUsuario` (el Provider envuelve solo el menú: la
  cabecera saluda a «Invitado») · **3** `AppDeAdmin` (value sin rol: TS2741 + test; el valor por
  defecto no rellena huecos) · **4** `AppConTema` (value escrito a mano en vez del estado).
- **ARMARLO TÚ** · **5** `Pagina`: del idioma de mano en mano a `IdiomaContext`, sin props en
  `Menu` ni en `Enlace`.

### Verificación

- Starters: 1/5 en el test (el 1), TS7053 en el 1 y TS2741 en el 3, lint limpio. Soluciones en una
  copia, ya borrada: 5/5, 0 errores de tipos, 0 de lint.
- Pistas en 4 niveles con los literales de tsc y de vitest. Banco: pestaña 14 nueva (`Bloque14.tsx`
  + `App.tsx`, que ahora abre en la 14), probada en jsdom, no en Chrome.

## Sesión 30 nov 2026 — `14/01` CERRADO (5/5): el contexto

- **1** `TemaContext`: `createContext<Tema>("claro")`. Porqué propio: `string` no sirve de índice
  de `FONDO`. Eslabón que le nombré: de dónde sale el `string` (TypeScript ensancha el valor por
  defecto, como en `let x = "claro"`). Por su cuenta añadió `color` al texto de `Fondo`.
- **2** `AppConUsuario`: el Provider envuelve la cabecera y el menú. El porqué faltaba; lo escribió
  con el starter delante: `Saludo` no encuentra Provider y lee «Invitado».
- **3** `AppDeAdmin`: value con `nombre` y `rol`. Eslabón nombrado: el `rol: "visita"` del valor
  por defecto no rellena el hueco (la TRAMPA de la teoría 2).
- **4** `AppConTema`: `value={tema}`. Eslabón nombrado: el botón cambia porque lee el estado; el
  Provider tenía `"claro"` a mano y no lo leía.
- **5** `Pagina`: `Enlace` con `useContext` y `Pagina` con el Provider (lo escribió con
  `.Provider`, la forma de antes; ofrecido unificar, no exigido). El porqué decía que `Menu` «no
  tiene un Provider por encima»: con su `Pagina` delante dijo «está dentro», y luego «El
  useContext, Menu no lee el contexto». Estar dentro del Provider no basta: solo se entera quien lo
  lee.

### Verificación

- 5/5 en el test, 0 errores de tipos en el archivo y en el proyecto, `pnpm lint` limpio, Prettier
  OK. El verificador avisa de 264 líneas (techo ~230): son sus comentarios, el starter tenía 238.
- Banco: chips 1–5 de la pestaña 14 en «Resuelto».

## Sesión 30 nov 2026 — `14/01` ESCALERA 5a–5c MONTADA (0/3): refuerzo del 5

Pedida por ti tras cerrar el archivo: «quiero reforzar las cosas vistas en el drill 5 con una
escalera». El hueco era el porqué del 5 (Menu «no tiene un Provider por encima»). Va debajo del 5,
con una TRAMPA que lo dice en una frase: estar dentro del Provider no le da el valor a nadie; solo
lo recibe quien llama a useContext.

- **5a** `Bienvenida` — el que lee: está dentro del Provider de Portada, pero sigue con la prop de
  antes (`idioma = "es"`) y dice «Bienvenido» siempre.
- **5b** `PaginaDeAyuda` — el de en medio: MenuDeAyuda lee el idioma solo para pasárselo al enlace,
  y el enlace del pie, al que nadie se lo pasa, dice «Ayuda» en inglés.
- **5c** `Dispositivo` — la cadena entera, con la forma de tu Smart-Cooler (weather va de Shell a
  Screens, Screen1, Header y Nav hasta CardWeather, y a TopBar): PantallaPrincipal no recibe el
  clima y la tarjeta enseña el de relleno. ClimaContext ya está creado y tipado.

### Verificación

- Starters: los tres rojos en el test, cada uno con su mensaje; 0 errores de tipos, lint limpio.
  Soluciones en una copia, ya borrada: 8/8, 0 errores de tipos, 0 de lint, Prettier OK.
- Los tests montan Bienvenida y PantallaPrincipal solas dentro de un Provider: arreglarlo pasando
  props falla.
- Pistas en 4 niveles con la salida literal de vitest. Banco: tarjetas 5a–5c en la pestaña 14 (con
  un `ConIdioma` para los botones), humo en jsdom OK. El archivo pasa a 404 líneas, como las
  escaleras de refuerzo de la 13.

## Sesiones 1–2 dic 2026 — `14/01` ESCALERA 5a–5c CERRADA (3/3)

- **5a** `Bienvenida`: lo resolviste «al azar» y pediste entenderlo. Tu porqué decía que el arreglo
  la metía dentro del Provider (la TRAMPA otra vez). La radio y una tabla de casos no sirvieron; sí
  sirvió el **wifi**: el Provider es el router, estar dentro es estar en la casa (se decide dónde
  está escrito el JSX) y useContext es conectarse. Tu respuesta: «Estaba en la casa, pero no
  conectada». Porqué reescrito: «Con mi arreglo Bienvenida consume el contexto».
- **5b** `PaginaDeAyuda`: primero invertiste router y conexión; buscando la etiqueta
  `<IdiomaContext value>` y la línea `useContext` los ubicaste bien. Las viñetas del porqué son
  mi recapitulación, pegada como notas.
- **5c** `Dispositivo`: «con el 5c entendí más que con los otros de todo el archivo». Porqué
  correcto en lo esencial: llaman a useContext BarraDeEstado y TarjetaClima, los dos que pintan el
  clima. Eslabón nombrado: no es por estar «más abajo» (BarraDeEstado está justo debajo de
  Dispositivo, a la altura de PantallaPrincipal), sino porque usan el valor.

### Verificación

- 8/8 en el test, 0 errores de tipos, lint limpio, Prettier OK. Banco: chips 5a–5c en «Resuelto».

## Sesión 2 dic 2026 — `14/02` y `14/03` MONTADOS (0/5 y 0/5)

Pediste «Montemos los siguientes archivos»: van los dos que permite el CLAUDE.md por delante. El
recordatorio del 02 usa el wifi del 5a (router = Provider, conectarse = useContext).

**14/02 — el contexto que puede faltar: null y un hook que lanza.** Anclado en el
`useDatasetState` de Store Pulse y en tu `useCart` de Sport Mindset (sin guardia).

- **TEORÍA 1** · `createContext<T | null>(null)` → **1** `UsuarioContext` (`createContext(null)`
  saca null: TS2322 en el value; verde de mentira) · **2** `IconoCarrito` (lee `carrito.items` sin
  comprobar null: fuera del Provider tiene que decir «0»).
- **TEORÍA 2** · el hook que lanza → **3** `useCarrito` (devuelve el null tal cual, como tu
  useCart) · **4** `TiendaConCarrito` (el Provider solo envuelve el catálogo: el error de tu 3 dice
  qué falta).
- **ARMARLO TÚ** · **5** `useFavoritos`: de `createContext()` sin nada, como tu CartContext.jsx, al
  patrón de Store Pulse.

**14/03 — un value con estado y funciones, y el Provider propio.** Anclado en tu `CartProvider`.

- **TEORÍA 1** · el value con funciones → **1** `ValorCarrito` (`agregar: () => void`: TS2554 +
  TS2322; verde de mentira) · **2** `ContadorCarrito` (copia `items.length` a un useState y se
  congela en 0).
- **TEORÍA 2** · el Provider propio con children → **3** `ComparadorProvider` (no recibe children:
  TS2559 y la tienda sale en blanco) · **4** `TiendaPartida` (dos Providers, dos listas: la barra
  no se entera).
- **ARMARLO TÚ** · **5** `FavoritosProvider`: useState + value con `alternar` + children.

### Verificación

- 02: starters con señal en los cinco (1 solo en tsc; 2, 3 y 5 en tsc y test; 4 en test).
  Soluciones en una copia, ya borrada: 5/5, 0 errores de tipos, 0 de lint. Un `TS6196` del starter
  del 5 (`Favoritos` sin usar) se arregló dándole uso en `PaginaDeFavoritos`.
- 03: starters con señal en los cinco (1 solo en tsc; 2 y 5 en test; 3 y 4 en tsc y test).
  Soluciones en una copia, ya borrada: 5/5, 0 de tipos, 0 de lint. El aviso del test 3 se cambió a
  `.not.toBeNull()`, porque con `toHaveTextContent` sobre null se perdía el mensaje.
- Pistas en 4 niveles con los literales de tsc y vitest. Banco: secciones 02 y 03 en la pestaña 14,
  con un `Atrapa` para los starters que lanzan; humo en jsdom OK. El 03 tiene 283 líneas, por
  encima del techo de ~230.

## Sesión 2–3 dic 2026 — `14/02` CERRADO (5/5)

- **1** `UsuarioContext` → `createContext<Usuario | null>(null)`. Primero explicó su versión («el
  molde puede ser 2 cosas»); con el mensaje de tsc delante: «Solo cabía una cosa: null».
- **2** `IconoCarrito` → `carrito ? carrito.items.length : 0`. Porqué correcto. Su comentario de
  `CarritoContext` dice «vacío o no existir»: null no es vacío.
- **3** `useCarrito` → guardia con el mensaje. Añadió `carrito ? … : 0` en `ResumenCarrito`, que
  no hace nada después de la guardia («No puede. useCarrito lo atrapa»).
- **4** `TiendaConCarrito` → el Provider sube y envuelve cabecera y catálogo. Porqué correcto: el
  error de su guardia y `ResumenCarrito`.
- **5** `useFavoritos` → del `createContext()` vacío al patrón de Store Pulse. El primer porqué
  describía su versión, no el starter; con las líneas del starter y el error delante dio con el
  `undefined`. Preguntó si `createContext()` vale siempre `undefined`: solo el valor por defecto,
  y solo sin Provider. Queda en su porqué que el error de `undefined` «nos dice que falta el
  Provider» (no lo dice: es lo que arregla la guardia).

Banco: tarjetas 1–5 del 02 en «resuelto».

## Sesión 3 dic 2026 — `14/03` drill 1 CERRADO (1/5)

- **1** `ValorCarrito` → `agregar: (producto: string) => void`. En el chat dijo que `agregar` «no
  acepta type»: glosario sobre su línea (parámetro `producto`, su type `string`, y el argumento de
  `agregar(producto)`). El porqué escrito ya dice «no recibía parámetro».
- **Banco, error del montaje:** la tarjeta 1 pintaba `Tienda`, cuyo único reflejo es el contador
  del drill 2, que con el starter se queda en 0: al pulsar no se veía nada. Ahora la tarjeta tiene
  sus dos botones y una línea, «agregar recibió: …», que enseña lo que le llega. Tarjeta 1 en
  «resuelto».

## Sesión 4 dic 2026 — `14/03`: drill 2 CERRADO y ESCALERA 3a–3c MONTADA (0/3)

- **2** `ContadorCarrito` → pinta `items.length` directo. El primer porqué escrito decía que no
  recibía la actualización y que se arregló «suscribiéndolo»: con el starter y su versión lado a
  lado contestó «Quité el useState, que guardaba una copia congelada». Antes, en el chat, creyó que
  el fallo era que el useState «no tiene función de seteo»: se le enseñó que con setter sigue en 0,
  porque nadie lo llama.
- **3** `ComparadorProvider` → resuelto en verde, pero sin porqué: «No entendí lo que hice.
  Necesito una escalera», «¿qué parte me tiene estancado? Todo». Queda ABIERTO.
- **ESCALERA 3a–3c**, entre el 3 y el 4, una pieza de children por peldaño: **3a**
  `MarcoDeOfertas` (no recibe children: el mismo TS2559 del 3, sin contexto) · **3b**
  `SesionProvider` (recibe children y los pinta al lado del Provider: solo test) · **3c**
  `AppSportMindset` (la forma de su App.jsx con sus nombres, CartProvider, HeaderCart y
  DetailsProduct: `<CartProvider />` cerrado y lo demás al lado; TS2741 + test). Analogía: la casa
  con el router dentro, children = las habitaciones, {children} = dónde las construye.
- Verificación: señal en los tres starters; soluciones en una copia, ya borrada (6/8, el 4 y el 5
  siguen en starter; 0 de tipos, 0 de lint). El error del 3b nombra `<SesionContext>` y no
  `<SesionProvider>`, porque Saludo sí está escrito entre las etiquetas de SesionProvider. Pistas en
  4 niveles con los literales. Banco: tarjetas 3a–3c (3b y 3c con `Atrapa`) y la del 2 en
  «resuelto». El archivo queda en 449 líneas, por encima del techo de ~230.

## Sesión 4 dic 2026 (tarde) — `14/03`: ESCALERA 3a–3c CERRADA (3/3)

- **3a** `MarcoDeOfertas` → recibe `children: ReactNode` y lo pinta bajo el h2. Su porqué decía que
  no se renderiza «porque no se pasa como children»: sí se pasa (TS2559 dice `{ children: Element }`);
  lo que faltaba era recibirlo. Es la mitad que el 3c pone al revés.
- **3b** `SesionProvider` → `{children}` entre las etiquetas del Provider. Porqué correcto en el
  chat («el contexto no envolvía al children»); la línea libre seguía vacía y se le dio su texto para
  pegar. Usó `SesionContext.Provider` (forma vieja, su hábito de Sport Mindset): avisado, sin bloquear.
- **3c** `AppSportMindset` → `CartProvider` envuelve el header y el main. Porqué en el chat: «no
  rodear los componentes con el provider es no pasarles nada de contexto» ✔, pero dijo que la
  etiqueta «no cerraba»: sí cerraba, en el mismo `/>`, y por eso entre sus etiquetas no había nada.
  Pegó su texto con esa corrección.
- Test 6/8 (el 4 y el 5 sin empezar), 0 de tipos en el 03, 0 de lint. Banco: tarjetas 3a–3c en
  «resuelto». Queda ABIERTO el porqué del drill 3: la escalera se montó para volver a él.

## Sesión 6 dic 2026 — `14/03` CERRADO (5/5)

- **Corrección de la entrada anterior:** el commit `085b9` ya llevaba el drill 4 resuelto, con su
  porqué. Lo terminó entre el último test y el commit, y no se volvió a correr el test antes de subir.
  El mensaje del commit y la entrada del 4 dic dicen que el 4 estaba sin empezar.
- **4** `TiendaPartida` → un solo ComparadorProvider envuelve el header y el main. Porqué: «dos
  listas» ✔, pero su primera frase describe el arreglo, no el starter: en el starter había dos
  `<ComparadorProvider>`, uno dentro de cada uno, y cada uno con su propio useState.
- **5** `FavoritosProvider` (ARMARLO TÚ) → `useState<number[]>([])` + alternar con includes,
  filter y spread, escrito por él entero. Porqué correcto: la lista vive en el estado del Provider y
  llega a BotonFavorito por el contexto, con useFavoritos. Usó `.Provider` otra vez. Su comentario
  de FavoritosContext dice que null indica «que no hay favoritos»: null es que no hay Provider; «sin
  favoritos» es el `[]` del useState (tercera vez).
- **3** `ComparadorProvider` → tras la escalera, contestado en el chat comparando starter y arreglo:
  el return `<ComparadorContext value={valor} />` «no está cumpliendo su responsabilidad: envolver a
  sus hijos» y la primera línea «no recibía children, así que no los podía pintar». Dijo también que
  la lógica del starter era «demasiado redundante»: no lo era; su `agregarModelo` arma el mismo
  `comparar`, y el fallo estaba solo en esas dos líneas.
- 8/8, 0 de tipos en el 03, 0 de lint. Banco: tarjetas 1–5 y 3a–3c en «resuelto».

## Sesión 6 dic 2026 (tarde) — `14/04` y `14/05` MONTADOS (0/6 y 0/5)

Pidió montar el 4 y el 5 «con una distinción: darme el espacio en el archivo 4 de reforzar el drill
5 del archivo 3». Eligió el refuerzo **al principio del 04**, con el tema del 04 detrás (sabiendo
que el archivo queda más denso), y reforzar **todo el drill, en otras formas**. El temario no se
corre.

- **14/04 — el Provider propio, otra vez, y la carga en el contexto** (372 líneas, por encima del
  techo de ~230 por el repaso). REPASO 1–3, el FavoritosProvider con otros datos y cada vez con menos
  ayuda: **1** `FiltrosProvider` (alternar categorías; el enunciado dice cómo cambia la lista) ·
  **2** `CarritoProvider` (agregar, quitar y vaciar; solo lo que se ve) · **3**
  `ComparadorProvider` (escribe también el contexto y el hook; el starter devuelve una lista fija).
  TEORÍA, anclada en el DatasetProvider y la StorePage de Store Pulse: **4** `EstanteDeProductos`
  (lee productos sin preguntar la fase: TS2339 + test) · **5** `CatalogoProvider` (el useState
  empieza en null y el hook cree que falta el Provider: solo test) · ARMARLO TÚ **6**
  `SemanaProvider` (su DatasetProvider en pequeño, cargar se llama una vez). El 3 y el 5 apuntan a su
  confusión de null = «vacío» (en el contexto, null = no hay Provider).
- **14/05 — el ref como caja** (213 líneas), anclado en el handleNextRef del WizardModal de
  Smart-Cooler: **1** `EnvioSinRepetir` (useRef(null) sin tipo: solo TS2322, pasa el test) · **2**
  `BuscadorConEspera` (let en vez de ref: busca una vez por tecla; lint react-hooks/immutability) ·
  **3** `ContadorDeAperturas` (pinta ref.current: no repinta; lint react-hooks/refs) · **4**
  `AsistenteDeAlta` (listener con [] y avanzar vieja; el test exige un solo registro, así que meter
  avanzar en las deps no vale) · ARMARLO TÚ **5** `PuertaAbierta` (id del intervalo en un ref,
  segundos en un useState, limpieza al desmontar).
- Verificación: soluciones en una copia, ya borrada (6/6 y 5/5, 0 de tipos, 0 de lint); señal en los
  11 starters; la variante «avanzar en las deps» falla el 4 con su mensaje; verificar.sh sin
  problemas salvo las 372 líneas del 04; prueba de humo del banco con los starters puestos. Pistas en
  4 niveles con los literales. Banco: secciones 04 y 05 (E04/E05, cargas de mentira de 1,5 s y
  «Volver a cargar»).

## Sesión 6 dic 2026 (noche) — RAMPA del `14/04` MONTADA (0/10)

Al empezar el 04 dijo que el repaso estaba «heavy», y lo diagnosticó él: «en vez de montar una
escalera, montaste copias del 5 directas y sin exigencia progresiva». Tenía razón: el drill 1 era el
ARMARLO TÚ del 03 calcado, y el 2 y el 3 subían desde ahí. Ningún drill daba el Provider escrito con
una sola pieza rota. Mientras se lo proponía, armó el drill 1 entero (en verde, sin revisar, con el
porqué de la l.70 vacío). Aun así pidió la rampa: «necesita 10 drills que abarquen todo lo del 5… De
verdad necesito dominar bien esto». Los drills 1–6 del 04 se quedan como estaban: con la rampa hecha,
los hará solo.

- **`exercise-04-rampa.tsx`** (337 líneas, en su propio archivo porque el 04 ya tenía 388), anclado
  en el CartProvider y el useCart de Sport Mindset. En cada peldaño viene casi todo escrito y falla
  una sola pieza. BLOQUE A, el Provider por dentro, con el mismo TallasContext y el mismo
  SelectorDeTallas: **1** `CascoProvider` ({children} al lado del contexto: revienta useTallas) ·
  **2** `JerseyProvider` (el value reparte una lista vacía; una línea del propio Provider sí cuenta) ·
  **3** `GuantesProvider` (la lista en un let: no repinta; lint react-hooks/immutability) · **4**
  `CulotteProvider` (useState([]) = never[], como su CartContext.jsx l.5: solo TS2345, pasa el test)
  · **5** `CalcetinesProvider` (alternar solo añade: «S, L, S») · **6** `ZapatillasProvider` (push
  sobre la lista de antes: React no ve el cambio). BLOQUE B, el contexto y su hook: **7**
  `ColoresContext` (createContext(null) sin tipo: solo TS2322, pasa el test) · **8** `useFavoritos`
  (sin guardia, como su useCart.js l.4: TS2322 + «Cannot destructure…»). BLOQUE C, dónde va el
  Provider y quién lo lee: **9** `TiendaConFavoritos` (dos Providers, dos listas) · **10**
  `MenuDeFavoritos` (copia la lista en un useState y se queda en 0).
- Verificación: soluciones en una copia, ya borrada (10/10, 0 de tipos, 0 de lint); en los starters,
  8 rojos en el test y 2 verdes con el fallo dentro (4 y 7), como dice la cabecera. El primer
  montaje del 2 dejaba un TS6133 (marcadas sin usar, que señalaba el fallo): lo arreglé con la línea
  que pinta el propio Provider. verificar.sh sin problemas salvo las 337 líneas. Pistas en 4 niveles,
  con los literales. Banco: sección «exercise-04-rampa» antes de la del 04 (R04), con humo OK.

## Sesión 7 dic 2026 — RAMPA del `14/04`: peldaños 1–5 CERRADOS (5/10)

- **1** `CascoProvider`: {children} dentro de TallasContext. Porqué correcto («se cierra en sí
  mismo, no está envolviendo a los children»). Avisos sin bloquear: sus comentarios llaman a
  children «una etiqueta HTML» (es SelectorDeTallas, un componente: lo que va entre las etiquetas),
  el porqué escribe el return con .Provider y su código usa la forma de React 19, y queda un
  fragmento <> que ya no hace nada.
- **2** `JerseyProvider`: value con marcadas. Porqué sobre el starter («value recibía marcadas: []»).
  Eslabón: el value sí se renovaba en cada render, pero con un [] nuevo cada vez.
- **3** `GuantesProvider`: let → useState<string[]>([]) + setMarcadas. Porqué correcto. Eslabón: el
  aviso a React lo da llamar al setter, y useState guarda la lista entre renders (un let vuelve a []).
- **4** `CulotteProvider`: useState<string[]>([]). Su primer porqué decía que «cabe de todo tipo de
  dato» (al revés). Con la línea del starter y el TS2345 delante («parameter of type 'never'»),
  contestó «never significa que no cabe nada». Pidió que pegara yo el porqué corregido (l.181).
- **5** `CalcetinesProvider`: includes ? filter : spread. Su porqué decía que el starter «sólo mira
  si la talla está»; con la línea del starter delante: «En ninguna». Dijo «pushea al principio»: es
  el spread y va al final (push vs spread es el peldaño 6). Texto corregido de la l.196 dado en el
  chat.
- Las cinco veces describió el starter y no su arreglo, al contrario que en los archivos 01–03. Banco:
  tarjetas 1–5 de la rampa en «resuelto». Siguen el 6–10, el drill 1 del 04 (en verde, sin revisar,
  porqué de la l.70 vacío) y el resto del 04. Nada subido.

## Sesión 8 dic 2026 — RAMPA del `14/04` CERRADA (10/10)

- **6** `ZapatillasProvider`: push → `[...antes, talla]`. Su porqué decía «la lista anterior sin
  cambios»; a la pregunta «¿tras el push la talla está dentro?» contestó «No, porque no hay manejo
  de estado». Le sirvió separar las dos preguntas (¿está dentro? es JavaScript: push sí la mete;
  ¿React se entera? es el estado) y la analogía de la hoja: React no lee la hoja, solo mira si le
  das la misma u otra. Con el starter delante: «React no se enteraba del cambio». Pegó él el texto
  corregido (l.213–215).
- **7** `ColoresContext`: `createContext<ValorMarcadas | null>(null)`. Primera frase correcta (solo
  cabía null). La segunda dice que «el hook no podía leer el valor y lanzaba un error». Eslabón
  nombrado: tsc se quejaba en el value del Provider (guardar, no leer) y al ejecutar no fallaba
  nada (el test ya estaba verde con el starter). Texto corregido dado en el chat, sin pegar (l.258).
  Su comentario de la l.261 dice que el contexto «sólo acepta ValorMarcadas» (acepta también null).
- **8** `useFavoritos`: guardia `if (valor === null) throw`. Pidió el starter. Porqué en el chat:
  «dejaba pasar null» ✔. Eslabón: fuera del Provider, ContadorDeFavoritos revienta con «Cannot
  destructure property 'marcadas'», que no dice qué falta; la guardia sí. Pegó el texto en la l.319.
- **9** `TiendaConFavoritos`: un solo FavoritosProvider envolviendo header y main. Escribió el porqué
  antes de tocar el código (avisado: test rojo). Porqué correcto y sobre el starter: es el fallo del
  drill 4 del 14/03, que entonces explicó mezclando starter y arreglo.
- **10** `MenuDeFavoritos`: `const cuantos = marcadas.length`. Porqué correcto; para comprobarlo, en
  el chat: en el segundo pintado del starter, «marcadas.length vale 1 y cuantos sigue en 0» ✔. Es el
  fallo del drill 2 del 14/03, donde creía que faltaba el setter.
- Rampa: 10/10 en el test, la rampa sin errores de tipos, lint 0, Prettier OK. Banco: tarjetas 1–10
  de la rampa en «resuelto». Pendientes suyos, sin bloquear: la l.196 (porqué del 5) y la segunda
  frase de la l.258 (porqué del 7). Sigue el `14/04`: drill 1 en verde sin revisar (porqué de la
  l.70 vacío) y drills 2–6.

## Sesión 12 dic 2026 — `14/04`: drills 1 y 2 CERRADOS (2/6) y ESCALERA del 04 MONTADA (0/8)

- Vuelve tras casi una semana sin código.
- **1** `FiltrosProvider`: código del 6 dic, en verde y sin revisar hasta hoy. Porqué escrito bien
  encaminado (useFiltros → contexto → la lista), pero decía que BotonDeCategoria «actualiza» la
  lista. Pregunta en el chat («al pulsar Ruta, ¿quién cambia la lista?») → «FiltrosProvider, el
  botón solo llama a alternar» ✔. Eslabón: setMarcadas → el Provider repinta → value nuevo → el botón
  relee marcadas. Pegó él el final corregido (l.70). Su comentario de FiltrosContext ya dice «puede
  ser ValorFiltros o null» (en el peldaño 7 de la rampa decía «sólo acepta»).
- **2** `CarritoProvider`: agregar y quitar con la flecha de prevProductos, vaciar con
  `setProductos([])`. Porqué correcto («vaciar»). Para comprobarlo, con las tres líneas delante:
  «¿qué tienen agregar y quitar que vaciar no tiene?» → «La lista previa a la función» ✔. Matiz
  nombrado: es la lista justo antes de este cambio, la que React le pasa a la flecha.
- Después pidió «una escalera que me haga entender» sus agregar/quitar/vaciar y su alternar →
  **ESCALERA DEL 04 MONTADA (0/8)** en `exercise-04-escalera.tsx` (archivo propio, como la rampa;
  299 líneas, sobre el techo): TEORÍA A lista nueva (1 estaEnLaLista `lista[0]` · 2 sinEste filter
  con `===` · 3 conEste `[lista, producto]`, TS) · TEORÍA B la flecha de setProductos, con
  cambiarLista como React en pequeño (4 conLuces `(prevLista) => prevLista` · 5 PackDeSeguridad dos
  `setProductos([...productos, …])` en un clic) · TEORÍA C flechas con llaves (6 CarritoDeLaTienda
  llaves sin return, TS + lint · 7 FiltrosDeRuta caminos del if cambiados) · ARMARLO TÚ 8
  ChecklistDeSalida. Los 8 starters en rojo en el test, ninguno verde de mentira. Verificado en
  copia borrada (8/8, TS 0, lint 0). Banco: sección de la escalera entre la rampa y el 04, con
  `Resultado` para los peldaños sin React. Sigue la escalera y después el drill 3 del 04. Nada
  subido.

## Sesiones 12–15 dic 2026 — ESCALERA del `14/04`: peldaños 1–6 CERRADOS (6/8)

- **1** `estaEnLaLista` (12 dic): `lista.includes(producto)`. Porqué suyo sobre el starter: «sólo
  miraba el primer elemento… por eso decía que "Luces" no estaba» ✔.
- **2** `sinEste`: `filter((p) => p !== producto)`. Porqué correcto: `===` solo da true con «Luces»,
  por eso sobrevivía ✔. Eslabón: filter se queda con los que la flecha devuelve true. Cambió la l.77
  del enunciado (lo que devolvía el starter); se le dio la original.
- **3** `conEste`: `[...lista, producto]`. Porqué escrito erróneo («agregaba a la lista original»,
  «un solo elemento»). En el chat, sustituyendo nombres por valores: «[["Casco"], "Luces"], dos
  elementos, el primero es la lista» ✔. Pegó él el porqué corregido.
- **4** `conLuces`: `(prevLista) => [...prevLista, "Luces"]`. Porqué correcto: el valor de prevLista
  lo da cambiarLista, no conLuces ✔. Eslabón: la línea es `return cambio(lista);`; con setProductos,
  esa línea la ejecuta React.
- **5** `PackDeSeguridad`: juntó las dos llamadas en una, `(antes) => [...antes, "Casco", "Luces"]`.
  Porqué correcto pero sin la causa; en el chat: «Productos sigue estando vacío» en la segunda
  línea ✔. Eslabón: productos es la foto del render y no cambia hasta el siguiente.
- **6** `CarritoDeLaTienda`: quitó las llaves. Porqué escrito contradictorio («devuelve la lista
  nueva» y después `undefined`). En el chat: «por las llaves, pero no sé qué problema generan» →
  explicado con su `estaEnLaLista` (llaves = bloque, el resultado se entrega con return) → cómo
  arreglarlo sin quitarlas: «poniendo el return a la izquierda de los corchetes» ✔.
- Añadió comentarios descriptivos y llamadas de ejemplo bajo 1, 2 y cambiarLista (se comentan al
  cerrar). Chips 1–6 de la escalera en «resuelto». Sigue el peldaño 7 (FiltrosDeRuta).

## Sesión 16 dic 2026 — ESCALERA del `14/04`: peldaño 7 CERRADO (7/8)

- **7** `FiltrosDeRuta`: puso cada `return` en su camino (filter si la categoría está, spread si no).
  Primero dio el diagnóstico: «estaba volteado». A la pregunta del chat, con el starter delante: el
  array vacío no incluye la categoría → va por el else → el filter la deja «en la misma situación» ✔.
  Eslabón: la lista nunca sale de `[]`, así que el camino del if no llega a ejecutarse; TypeScript
  calla porque los dos caminos devuelven un `string[]`.
- A petición suya, Claude copió su respuesta en el porqué del 7 (con sus palabras) y cambió los puntos
  4 y 5 de sus comentarios sobre alternar, que aún describían el starter.
- Chip 7 de la escalera en «resuelto». Sigue el peldaño 8 (ChecklistDeSalida, lo arma él entero) y
  después el drill 3 del 04.

## Sesión 17 dic 2026 — ESCALERA del `14/04`: peldaño 8 CERRADO → ESCALERA CERRADA 8/8

- **8** `ChecklistDeSalida` (armado entero por él): `useState<string[]>([])`, `alternar` con flecha e
  if/else (filter si está, spread si no) y `onPulsar={() => alternar("Casco")}` en cada botón. Porqué
  escrito correcto pero pulido; en el chat, segundo clic en «Casco» con `["Casco", "Luces"]`: «lo que
  llama a la flecha es el if» ✗ y «devuelve la lista con el objeto quitado» ✔. Corregido con una tabla
  de 5 pasos (el if es el paso 4, dentro de la flecha) y su `conLuces` del peldaño 4 → «React, y le pasa
  ["Casco", "Luces"] en prevListos» ✔.
- Chips 1–8 de la escalera en «resuelto». Sigue el drill 3 del 04.

## Sesiones 17–18 dic 2026 — `14/04` CERRADO 6/6 (drills 3–6)

- **3** `ComparadorProvider` (17 dic): contexto en null, `useComparador` con guardia y Provider, los tres
  suyos; `comparar` devuelve `prevModelos` si ya está. Porqué: creía que el Provider «inicializa» el
  null y que fuera de él los componentes «no reciben contexto». Regla nombrada: sin Provider por
  encima, useContext devuelve lo que se le pasó a createContext → «vale null; el if lo atrapa y lanza
  el Error» ✔. La tarjeta 3 enseña ese error en rojo y parecía un fallo: se aclaró su texto.
- **4** `EstanteDeProductos`: tres `catalogo.fase === … && …`. «Daba undefined porque esa fase no
  contiene nada más que cargando» ✔. Matiz: leer la propiedad no falla, revienta el .map.
- **5** `CatalogoProvider`: `useState<EstadoCatalogo>({ fase: "cargando" })`, sin el `| null`. Se le
  explicó que en el starter null tenía dos significados («no hay Provider» y «estoy cargando») y el
  hook solo conoce el primero → con su arreglo «lo que llega es el objeto que contiene cargando» ✔.
- **6** `SemanaProvider`, armado entero: estado en cargando, efecto con `ignorar`, .then/.catch y
  `[cargar]`. Con un tercer componente que lea la semana, cargar «se sigue llamando una vez» ✔.
  Mezcló reduce con useReducer: aclarado.
- Chips 3–6 en «resuelto». Sigue el `14/05` (la ref como caja), montado 0/5.
