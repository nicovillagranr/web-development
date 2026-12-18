import { Component, useState, type ReactNode } from "react";
import {
  TemaContext,
  Fondo,
  AppConUsuario,
  AppDeAdmin,
  AppConTema,
  Pagina,
  Portada,
  PaginaDeAyuda,
  Dispositivo,
} from "../exercises/14-context-refs/exercise-01";
/* Del 02 en adelante hay nombres repetidos (CarritoContext, PaginaDeFavoritos,
 * ComparadorProvider): cada uno entra con su prefijo, E02.Algo, E03.Algo, E04.Algo… */
import * as E02 from "../exercises/14-context-refs/exercise-02";
import * as E03 from "../exercises/14-context-refs/exercise-03";
import * as R04 from "../exercises/14-context-refs/exercise-04-rampa";
import * as ES04 from "../exercises/14-context-refs/exercise-04-escalera";
import * as E04 from "../exercises/14-context-refs/exercise-04";
import * as E05 from "../exercises/14-context-refs/exercise-05";
import { Seccion, Tarjeta } from "./piezas";

/* BLOQUE 14 — `14-context-refs`. Cada archivo nuevo de la carpeta se AÑADE aquí, en el
 * orden de su número. */

/* Para los drills 1 y 4 del 01: Fondo pinta su color sin tocar el del texto, así que
 * el marco le da un gris que se lee sobre el blanco y sobre el oscuro. */
function MarcoDeFondo({ children }: { children: ReactNode }) {
  return (
    <div className="w-72 text-[#86868b] [&_[data-tema]]:rounded-xl [&_[data-tema]]:px-4 [&_[data-tema]]:py-3">
      {children}
    </div>
  );
}

/* Para el drill 5 del 01: dos botones eligen el idioma que recibe Pagina. */
function PaginaConIdioma() {
  const [idioma, setIdioma] = useState<"es" | "en">("es");

  return (
    <div>
      <div>
        <button type="button" onClick={() => setIdioma("es")}>
          Español
        </button>
        <button type="button" onClick={() => setIdioma("en")}>
          Inglés
        </button>
      </div>
      <p className="mt-3 font-mono text-[13px] text-[#86868b]">Idioma de Pagina: {idioma}</p>
      <div className="mt-2 text-[#2997ff]">
        <Pagina idioma={idioma} />
      </div>
    </div>
  );
}

/* Para el drill 1 del 03: la Tienda del archivo pinta el contador del drill 2, que con
 * su starter se queda en 0. Aquí la línea de abajo enseña lo que le llega a agregar
 * desde cada BotonAgregar. */
function CarritoDelDrill1() {
  const [items, setItems] = useState<string[]>([]);

  return (
    <E03.CarritoContext value={{ items, agregar: (producto) => setItems((antes) => [...antes, producto]) }}>
      <div>
        <E03.BotonAgregar producto="Casco" />
        <E03.BotonAgregar producto="Luces" />
      </div>
      <p className="mt-3 font-mono text-[13px] text-[#86868b]">
        agregar recibió: {items.length === 0 ? "nada todavía" : items.join(", ")}
      </p>
    </E03.CarritoContext>
  );
}

/* Para los peldaños 1–4 de la escalera del 04: son funciones sin React, así que la
 * tarjeta pinta la llamada y lo que devuelve, tal cual. */
function Resultado({ llamada, valor }: { llamada: string; valor: unknown }) {
  return (
    <p className="font-mono text-[13px] text-[#86868b]">
      {llamada} → <span className="text-[#f5f5f7]">{JSON.stringify(valor)}</span>
    </p>
  );
}

export function Bloque14() {
  return (
    <>
      <header className="mb-4">
        <h1 className="text-[56px] leading-[1.05] font-semibold tracking-[-0.03em] text-[#f5f5f7]">
          Lo que llega
          <br />
          sin pasar de mano en mano.
        </h1>
        <p className="mt-6 max-w-xl text-[21px] leading-[1.4] text-[#86868b]">
          El bloque 14: el contexto y los refs. Cada archivo sale de una pieza de tu Store Pulse, tu Sport
          Mindset o tu Smart-Cooler.
        </p>
      </header>

      <Seccion archivo="exercise-01" titulo="El contexto: crear, proveer y leer." />

      <Tarjeta
        n={1}
        nombre="TemaContext"
        mirar="Arriba, Fondo sin Provider: «Tema claro», en blanco. Abajo, dentro de un Provider oscuro: «Tema oscuro». Con el starter ya se ve así: su fallo solo lo ve pnpm typecheck."
        campos='Fondo sin Provider · Fondo dentro de <TemaContext value="oscuro">'
        estado="resuelto"
      >
        <MarcoDeFondo>
          <Fondo />
        </MarcoDeFondo>
        <MarcoDeFondo>
          <TemaContext value="oscuro">
            <Fondo />
          </TemaContext>
        </MarcoDeFondo>
      </Tarjeta>

      <Tarjeta
        n={2}
        nombre="AppConUsuario"
        mirar="«Hola, Nico» y «Cuenta de Nico». Con el starter, la cabecera dice «Hola, Invitado»."
        campos='AppConUsuario con nombre="Nico" · el saludo de la cabecera y el menú de la cuenta'
        estado="resuelto"
      >
        <AppConUsuario nombre="Nico" />
      </Tarjeta>

      <Tarjeta
        n={3}
        nombre="AppDeAdmin"
        mirar="«Nico · admin». Con el starter, «Nico ·», sin rol."
        campos="la insignia de AppDeAdmin"
        estado="resuelto"
      >
        <AppDeAdmin />
      </Tarjeta>

      <Tarjeta
        n={4}
        nombre="AppConTema"
        mirar="Pulsa el botón: el fondo pasa a oscuro y el botón ofrece volver a claro. Con el starter, el botón cambia de texto y el fondo se queda claro."
        campos="el botón del tema · Fondo"
        estado="resuelto"
      >
        <MarcoDeFondo>
          <AppConTema />
        </MarcoDeFondo>
      </Tarjeta>

      <Tarjeta
        n={5}
        nombre="Pagina"
        mirar="Pulsa Inglés: el enlace dice «Home». Español: «Inicio». Con el starter, «Inicio» siempre."
        campos="botones Español e Inglés · el idioma que recibe Pagina · el enlace del menú"
        estado="resuelto"
      >
        <PaginaConIdioma />
      </Tarjeta>

      <Tarjeta
        n="5a"
        nombre="Bienvenida"
        mirar="Pulsa Inglés: dice «Welcome». Español: «Bienvenido». Con el starter, «Bienvenido» siempre."
        campos="botones Español e Inglés · el idioma que recibe Portada · Bienvenida"
        estado="resuelto"
      >
        <ConIdioma pintar={(idioma) => <Portada idioma={idioma} />} />
      </Tarjeta>

      <Tarjeta
        n="5b"
        nombre="PaginaDeAyuda"
        mirar="Pulsa Inglés: los dos enlaces dicen «Help». Con el starter, el del menú dice «Help» y el del pie, «Ayuda»."
        campos="botones Español e Inglés · el idioma que recibe PaginaDeAyuda · el enlace del menú · el del pie"
        estado="resuelto"
      >
        <ConIdioma pintar={(idioma) => <PaginaDeAyuda idioma={idioma} />} />
      </Tarjeta>

      <Tarjeta
        n="5c"
        nombre="Dispositivo"
        mirar="La barra de estado dice «24°» y la tarjeta, «24 °C, de noche». Con el starter, la tarjeta enseña el clima de relleno: «0 °C, de día»."
        campos="Dispositivo con 24 °C de noche · la barra de estado · la tarjeta"
        estado="resuelto"
      >
        <Dispositivo clima={{ temperatura: 24, esDeDia: false }} />
      </Tarjeta>

      <Seccion archivo="exercise-02" titulo="El contexto que puede faltar: null y un hook que lanza." />

      <Tarjeta
        n={1}
        nombre="UsuarioContext"
        mirar="Arriba, dentro del Provider: «Sesión iniciada». Abajo, fuera: «Sin sesión». Con el starter ya se ve así: su fallo solo lo ve pnpm typecheck."
        campos="AppConSesion con Nico · EstadoDeSesion sin Provider"
        estado="resuelto"
      >
        <E02.AppConSesion usuario={{ nombre: "Nico" }} />
        <E02.EstadoDeSesion />
      </Tarjeta>

      <Tarjeta
        n={2}
        nombre="IconoCarrito"
        mirar="Arriba, dentro de un Provider con dos productos: «2». Abajo, fuera de cualquier Provider: «0». Con el starter, el de abajo revienta."
        campos="IconoCarrito con casco y luces · IconoCarrito sin Provider"
        estado="resuelto"
      >
        <E02.CarritoContext value={{ items: ["Casco", "Luces"] }}>
          <E02.IconoCarrito />
        </E02.CarritoContext>
        <Atrapa>
          <E02.IconoCarrito />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={3}
        nombre="useCarrito"
        mirar="Arriba: «2 productos». Abajo, fuera del Provider, el error tiene que decir «useCarrito debe usarse dentro de <CarritoContext>». Con el starter, dice «Cannot read properties of null»."
        campos="ResumenCarrito con casco y luces · ResumenCarrito sin Provider"
        estado="resuelto"
      >
        <E02.CarritoContext value={{ items: ["Casco", "Luces"] }}>
          <E02.ResumenCarrito />
        </E02.CarritoContext>
        <Atrapa>
          <E02.ResumenCarrito />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={4}
        nombre="TiendaConCarrito"
        mirar="«2 productos» en la cabecera, y debajo el casco y las luces. Con el starter, la tarjeta enseña el error."
        campos="la cabecera · el catálogo"
        estado="resuelto"
      >
        <Atrapa>
          <E02.TiendaConCarrito />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={5}
        nombre="useFavoritos"
        mirar="Arriba: «3 favoritos». Abajo, fuera del Provider, el error tiene que decir «useFavoritos debe usarse dentro de <FavoritosContext>». Con el starter, dice «Cannot read properties of undefined»."
        campos="PaginaDeFavoritos con tres ids · ListaDeFavoritos sin Provider"
        estado="resuelto"
      >
        <E02.PaginaDeFavoritos ids={[4, 8, 15]} />
        <Atrapa>
          <E02.ListaDeFavoritos />
        </Atrapa>
      </Tarjeta>

      <Seccion archivo="exercise-03" titulo="Un value con estado y funciones, y el Provider propio." />

      <Tarjeta
        n={1}
        nombre="ValorCarrito"
        mirar="Pulsa «Agregar Casco» y «Agregar Luces»: cada botón le pasa su producto a agregar, y la línea de abajo enseña lo que recibió. Con el starter ya se veía igual: su fallo solo lo ve pnpm typecheck."
        campos="Agregar Casco · Agregar Luces · lo que recibió agregar"
        estado="resuelto"
      >
        <CarritoDelDrill1 />
      </Tarjeta>

      <Tarjeta
        n={2}
        nombre="ContadorCarrito"
        mirar="Pulsa «Agregar Casco»: el contador pasa de «Carrito: 0» a «Carrito: 1». Con el starter, se queda en 0."
        campos="Tienda: el contador · Agregar Casco · Agregar Luces"
        estado="resuelto"
      >
        <E03.Tienda />
      </Tarjeta>

      <Tarjeta
        n={3}
        nombre="ComparadorProvider"
        mirar="«Comparando: 0» y dos botones; al pulsar uno, el número sube. Con el starter, la tarjeta sale vacía."
        campos="TiendaDeBicis: la barra · Comparar Ruta · Comparar Montaña"
        estado="resuelto"
      >
        <E03.TiendaDeBicis />
      </Tarjeta>

      <Tarjeta
        n="3a"
        nombre="MarcoDeOfertas"
        mirar="El título «Ofertas» y, debajo, «Casco con 20% de descuento». Con el starter, solo el título."
        campos="PaginaDeOfertas: el título · el párrafo de entre sus etiquetas"
        estado="resuelto"
      >
        <E03.PaginaDeOfertas />
      </Tarjeta>

      <Tarjeta
        n="3b"
        nombre="SesionProvider"
        mirar="«Hola, Nico». Con el starter, la tarjeta enseña el error de useSesion: Saludo se pinta, pero al lado del Provider."
        campos="PaginaDeCuenta: Saludo"
        estado="resuelto"
      >
        <Atrapa>
          <E03.PaginaDeCuenta />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n="3c"
        nombre="AppSportMindset"
        mirar="«Carrito: 0», y al pulsar «Agregar Casco», «Carrito: 1». Con el starter, la tarjeta enseña el error de useCart."
        campos="la cabecera: HeaderCart · el main: Agregar Casco"
        estado="resuelto"
      >
        <Atrapa>
          <E03.AppSportMindset />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={4}
        nombre="TiendaPartida"
        mirar="Pulsa «Comparar Ruta»: la barra de arriba pasa a «Comparando: 1». Con el starter, se queda en 0."
        campos="la barra de la cabecera · Comparar Ruta · Comparar Montaña"
        estado="resuelto"
      >
        <E03.TiendaPartida />
      </Tarjeta>

      <Tarjeta
        n={5}
        nombre="FavoritosProvider"
        mirar="«Favoritos: 0» y dos botones. «Guardar 7» lo guarda, sube a 1 y el botón pasa a «Quitar 7». Con el starter, la tarjeta enseña el error de useFavoritos."
        campos="PaginaDeFavoritos: el contador · Guardar 7 · Guardar 12"
        estado="resuelto"
      >
        <Atrapa>
          <E03.PaginaDeFavoritos />
        </Atrapa>
      </Tarjeta>

      <Seccion archivo="exercise-04-rampa" titulo="Rampa del 04: el Provider propio, pieza a pieza." />

      <Tarjeta
        n={1}
        nombre="CascoProvider"
        mirar="«Tallas: ninguna» y tres botones. «S» y «L» se suman al resumen, y pulsar «S» otra vez la quita. Con el starter, la tarjeta enseña el error de useTallas."
        campos="CascoProvider envolviendo SelectorDeTallas: el resumen · S · M · L"
        estado="resuelto"
      >
        <Atrapa>
          <R04.CascoProvider>
            <R04.SelectorDeTallas />
          </R04.CascoProvider>
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={2}
        nombre="JerseyProvider"
        mirar="Lo mismo que el 1, más una línea que pinta el propio Provider. Con el starter, esa línea cuenta y el resumen se queda en «Tallas: ninguna»."
        campos="JerseyProvider envolviendo SelectorDeTallas"
        estado="resuelto"
      >
        <Atrapa>
          <R04.JerseyProvider>
            <R04.SelectorDeTallas />
          </R04.JerseyProvider>
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={3}
        nombre="GuantesProvider"
        mirar="Lo mismo que el 1. Con el starter, pulsas y no cambia nada."
        campos="GuantesProvider envolviendo SelectorDeTallas"
        estado="resuelto"
      >
        <Atrapa>
          <R04.GuantesProvider>
            <R04.SelectorDeTallas />
          </R04.GuantesProvider>
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={4}
        nombre="CulotteProvider"
        mirar="Lo mismo que el 1. Con el starter ya se ve así: su fallo solo lo ve pnpm typecheck."
        campos="CulotteProvider envolviendo SelectorDeTallas"
        estado="resuelto"
      >
        <Atrapa>
          <R04.CulotteProvider>
            <R04.SelectorDeTallas />
          </R04.CulotteProvider>
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={5}
        nombre="CalcetinesProvider"
        mirar="Lo mismo que el 1. Con el starter, pulsar «S» otra vez la repite: «Tallas: S, L, S»."
        campos="CalcetinesProvider envolviendo SelectorDeTallas"
        estado="resuelto"
      >
        <Atrapa>
          <R04.CalcetinesProvider>
            <R04.SelectorDeTallas />
          </R04.CalcetinesProvider>
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={6}
        nombre="ZapatillasProvider"
        mirar="Lo mismo que el 1. Con el starter, pulsar una talla que no estaba no cambia el resumen."
        campos="ZapatillasProvider envolviendo SelectorDeTallas"
        estado="resuelto"
      >
        <Atrapa>
          <R04.ZapatillasProvider>
            <R04.SelectorDeTallas />
          </R04.ZapatillasProvider>
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={7}
        nombre="ColoresContext"
        mirar="«Colores: ninguno», y «Negro» y «Rojo» se marcan y se desmarcan. Con el starter ya se ve así: su fallo solo lo ve pnpm typecheck."
        campos="FiltroDeColores: el resumen · Negro · Rojo"
        estado="resuelto"
      >
        <R04.FiltroDeColores />
      </Tarjeta>

      <Tarjeta
        n={8}
        nombre="useFavoritos"
        mirar="Arriba, dentro del Provider: «Guardar Ruta» sube el contador a 1. Abajo, el contador solo, sin Provider: tiene que enseñar el error de useFavoritos. Con el starter, el de abajo enseña «Cannot destructure property…»."
        campos="ContadorDeFavoritos y Guardar Ruta dentro del Provider · ContadorDeFavoritos sin Provider"
        estado="resuelto"
      >
        <R04.FavoritosProvider>
          <R04.ContadorDeFavoritos />
          <R04.BotonFavorito modelo="Ruta" />
        </R04.FavoritosProvider>
        <div className="mt-4">
          <Atrapa>
            <R04.ContadorDeFavoritos />
          </Atrapa>
        </div>
      </Tarjeta>

      <Tarjeta
        n={9}
        nombre="TiendaConFavoritos"
        mirar="«Guardar Ruta» pasa a «Quitar Ruta», y la cabecera sube a «Favoritos: 1». Con el starter, la cabecera se queda en 0."
        campos="la cabecera: ContadorDeFavoritos · el main: Guardar Ruta · Guardar Gravel"
        estado="resuelto"
      >
        <R04.TiendaConFavoritos />
      </Tarjeta>

      <Tarjeta
        n={10}
        nombre="MenuDeFavoritos"
        mirar="Guarda los dos modelos: el menú sube a 2, y baja a 1 al quitar uno. Con el starter, se queda en 0."
        campos="PaginaDeFavoritos: el menú · Guardar Ruta · Guardar Gravel"
        estado="resuelto"
      >
        <R04.PaginaDeFavoritos />
      </Tarjeta>

      <Seccion archivo="exercise-04-escalera" titulo="Escalera del 04: las funciones que cambian la lista." />

      <Tarjeta
        n={1}
        nombre="estaEnLaLista"
        mirar="Tres preguntas sobre la misma lista: Casco y Luces dan true, Agua da false. Con el starter, Luces da false."
        campos="tres llamadas con ['Casco', 'Luces']"
        estado="resuelto"
      >
        <Resultado
          llamada='estaEnLaLista(["Casco", "Luces"], "Casco")'
          valor={ES04.estaEnLaLista(["Casco", "Luces"], "Casco")}
        />
        <Resultado
          llamada='estaEnLaLista(["Casco", "Luces"], "Luces")'
          valor={ES04.estaEnLaLista(["Casco", "Luces"], "Luces")}
        />
        <Resultado
          llamada='estaEnLaLista(["Casco", "Luces"], "Agua")'
          valor={ES04.estaEnLaLista(["Casco", "Luces"], "Agua")}
        />
      </Tarjeta>

      <Tarjeta
        n={2}
        nombre="sinEste"
        mirar="Sin «Luces», la lista queda en Casco y Candado. Con el starter, sale otra cosa."
        campos="una llamada"
        estado="resuelto"
      >
        <Resultado
          llamada='sinEste(["Casco", "Luces", "Candado"], "Luces")'
          valor={ES04.sinEste(["Casco", "Luces", "Candado"], "Luces")}
        />
      </Tarjeta>

      <Tarjeta
        n={3}
        nombre="conEste"
        mirar="Con «Luces» al final, la lista queda en Casco y Luces. Con el starter, sale otra cosa: cuenta los corchetes."
        campos="una llamada"
        estado="resuelto"
      >
        <Resultado llamada='conEste(["Casco"], "Luces")' valor={ES04.conEste(["Casco"], "Luces")} />
      </Tarjeta>

      <Tarjeta
        n={4}
        nombre="conLuces"
        mirar="El carrito sale con «Luces» al final. Con el starter, sale tal cual entró."
        campos="una llamada"
        estado="resuelto"
      >
        <Resultado llamada='conLuces(["Casco"])' valor={ES04.conLuces(["Casco"])} />
      </Tarjeta>

      <Tarjeta
        n={5}
        nombre="PackDeSeguridad"
        mirar="«Agregar pack» deja «Carrito: Casco, Luces», y otro clic los suma detrás. Con el starter, solo queda «Luces»."
        campos="el carrito · Agregar pack · Vaciar"
        estado="resuelto"
      >
        <ES04.PackDeSeguridad />
      </Tarjeta>

      <Tarjeta
        n={6}
        nombre="CarritoDeLaTienda"
        mirar="Cada botón suma su producto al final del carrito. Con el starter, el primer clic revienta la tarjeta: recarga la página para volver a probar."
        campos="el carrito · Agregar Casco · Agregar Luces"
        estado="resuelto"
      >
        <Atrapa>
          <ES04.CarritoDeLaTienda />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={7}
        nombre="FiltrosDeRuta"
        mirar="«Ruta» y «Urbana» se suman al resumen, y pulsar «Ruta» otra vez la quita. Con el starter, el resumen no sale de «ninguno»."
        campos="el resumen · Ruta · Gravel · Urbana"
        estado="resuelto"
      >
        <ES04.FiltrosDeRuta />
      </Tarjeta>

      <Tarjeta
        n={8}
        nombre="ChecklistDeSalida"
        mirar="Cada objeto se marca al pulsarlo y se desmarca al pulsarlo otra vez, y el resumen los lista. Con el starter, no cambia nada."
        campos="el resumen · Casco · Luces · Agua"
        estado="resuelto"
      >
        <ES04.ChecklistDeSalida />
      </Tarjeta>

      <Seccion archivo="exercise-04" titulo="El Provider propio, otra vez, y la carga en el contexto." />

      <Tarjeta
        n={1}
        nombre="FiltrosProvider"
        mirar="«Filtros: ninguno» y tres botones. «Ruta» y «Urbana» se suman al resumen, y pulsar «Ruta» otra vez lo quita. Con el starter, la tarjeta enseña el error de useFiltros."
        campos="PaginaDeFiltros: el resumen · Ruta · Montaña · Urbana"
        estado="resuelto"
      >
        <Atrapa>
          <E04.PaginaDeFiltros />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={2}
        nombre="CarritoProvider"
        mirar="«Carrito: vacío». Los botones agregan y quitan cada producto, y «Vaciar» lo deja vacío otra vez. Con el starter, la tarjeta enseña el error de useCarrito."
        campos="PaginaDelCarrito: el resumen · Agregar y Quitar Casco · Agregar y Quitar Luces · Vaciar"
        estado="resuelto"
      >
        <Atrapa>
          <E04.PaginaDelCarrito />
        </Atrapa>
      </Tarjeta>

      <Tarjeta
        n={3}
        nombre="ComparadorProvider"
        mirar="Arriba, la tienda: «Comparar Ruta» dos veces la añade una sola vez, y «Limpiar» vuelve a «nada». Abajo, la barra sola, sin Provider: aquí el rojo es el acierto, y tiene que decir «El componente reventó: useComparador debe usarse dentro de <ComparadorProvider>». Con el starter, nada cambia y la barra sola dice «Comparando: nada»."
        campos="TiendaConComparador · BarraComparador sin Provider"
        estado="resuelto"
      >
        <E04.TiendaConComparador />
        <div className="mt-4">
          <Atrapa>
            <E04.BarraComparador />
          </Atrapa>
        </div>
      </Tarjeta>

      <Tarjeta
        n={4}
        nombre="EstanteDeProductos"
        mirar="El mismo estante en las tres fases: «Cargando…», el mensaje en rojo y la lista. Con el starter, los dos primeros revientan."
        campos="fase cargando · fase error · fase listo"
        estado="resuelto"
      >
        <EstanteEnTresFases />
      </Tarjeta>

      <Tarjeta
        n={5}
        nombre="CatalogoProvider"
        mirar="«Fase: cargando» durante un segundo y medio, y después «Fase: listo». «Volver a cargar» lo repite. Con el starter, la tarjeta enseña el error de useCatalogo."
        campos="CatalogoProvider con AvisoDeFase · Volver a cargar"
        estado="resuelto"
      >
        <ConRecarga>
          <Atrapa>
            <E04.CatalogoProvider cargar={cargarCatalogo}>
              <E04.AvisoDeFase />
            </E04.CatalogoProvider>
          </Atrapa>
        </ConRecarga>
      </Tarjeta>

      <Tarjeta
        n={6}
        nombre="SemanaProvider"
        mirar="Con red: «Cargando…» y, al segundo y medio, «Pedidos: 1240» y «Mejor día: 310». Sin red: el mensaje de error en rojo. Con el starter, las dos enseñan el error de useSemana."
        campos="PaginaDeLaSemana con red · sin red · Volver a cargar"
        estado="resuelto"
      >
        <ConRecarga>
          <p className="font-mono text-[13px] text-[#86868b]">con red</p>
          <Atrapa>
            <E04.PaginaDeLaSemana cargar={cargarSemana} />
          </Atrapa>
          <p className="mt-4 font-mono text-[13px] text-[#86868b]">sin red</p>
          <Atrapa>
            <E04.PaginaDeLaSemana cargar={cargarSemanaSinRed} />
          </Atrapa>
        </ConRecarga>
      </Tarjeta>

      <Seccion archivo="exercise-05" titulo="El ref como caja: un valor que sobrevive sin repintar." />

      <Tarjeta
        n={1}
        nombre="EnvioSinRepetir"
        mirar="Escribe y pulsa «Enviar» dos veces: la línea de abajo lo apunta una sola vez. Ya funciona con el starter: el fallo está en los tipos, y lo enseña pnpm typecheck."
        campos="el campo Mensaje · Enviar · enviados"
      >
        <EnvioConRegistro />
      </Tarjeta>

      <Tarjeta
        n={2}
        nombre="BuscadorConEspera"
        mirar="Escribe rápido «casco»: medio segundo después, la línea de abajo apunta una sola búsqueda. Con el starter, apunta una por cada letra."
        campos="el campo Buscar · búsquedas"
      >
        <BuscadorConRegistro />
      </Tarjeta>

      <Tarjeta
        n={3}
        nombre="ContadorDeAperturas"
        mirar="«Aperturas: 0», y cada «Abrir puerta» suma uno. Con el starter se queda en 0."
        campos="el contador · Abrir puerta"
      >
        <E05.ContadorDeAperturas />
      </Tarjeta>

      <Tarjeta
        n={4}
        nombre="AsistenteDeAlta"
        mirar="Escribe un nombre en el campo y pulsa Enter: «Paso 2». Con el campo vacío, Enter no avanza. Con el starter, se queda en «Paso 1» aunque escribas."
        campos="el paso · el campo Nombre del producto"
      >
        <E05.AsistenteDeAlta />
      </Tarjeta>

      <Tarjeta
        n={5}
        nombre="PuertaAbierta"
        mirar="«Abrir» cuenta los segundos, pulsarlo otra vez no acelera la cuenta, y «Cerrar» la deja quieta en el último número. Con el starter, nada se mueve."
        campos="el contador · Abrir · Cerrar"
      >
        <E05.PuertaAbierta />
      </Tarjeta>
    </>
  );
}

/* Para los starters del 02 al 04 que lanzan un error al pintarse: Atrapa lo recoge
 * y lo enseña dentro de la tarjeta, en vez de tumbar la pestaña. Con el drill
 * resuelto, en algunas tarjetas el error es justo lo que hay que ver. */
class Atrapa extends Component<{ children: ReactNode }, { error: Error | null }> {
  override state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: unknown) {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  override render() {
    if (this.state.error) {
      return <p role="alert">El componente reventó: {this.state.error.message}</p>;
    }
    return this.props.children;
  }
}

/* Para los peldaños 5a y 5b: los mismos dos botones del 5, para cualquier componente
 * que reciba el idioma. */
function ConIdioma({ pintar }: { pintar: (idioma: "es" | "en") => ReactNode }) {
  const [idioma, setIdioma] = useState<"es" | "en">("es");

  return (
    <div>
      <div>
        <button type="button" onClick={() => setIdioma("es")}>
          Español
        </button>
        <button type="button" onClick={() => setIdioma("en")}>
          Inglés
        </button>
      </div>
      <p className="mt-3 font-mono text-[13px] text-[#86868b]">Idioma que recibe: {idioma}</p>
      <div className="mt-2 text-[#2997ff]">{pintar(idioma)}</div>
    </div>
  );
}

/* Para los drills 5 y 6 del 04: cargas de mentira, con un segundo y medio de espera
 * para que se vea la fase «cargando». Van fuera de los componentes para que no
 * cambien en cada render: el useEffect del Provider las tiene en sus deps. */
function cargarCatalogo() {
  return new Promise<string[]>((resolver) => setTimeout(() => resolver(["Casco", "Luces", "Candado"]), 1500));
}

function cargarSemana() {
  return new Promise<number[]>((resolver) =>
    setTimeout(() => resolver([120, 310, 95, 180, 240, 205, 90]), 1500),
  );
}

function cargarSemanaSinRed() {
  return new Promise<number[]>((_, rechazar) => setTimeout(() => rechazar(new Error("sin red")), 1500));
}

/* Para los drills 5 y 6 del 04: «Volver a cargar» monta de nuevo lo que envuelve, así
 * que la carga empieza otra vez desde «cargando». */
function ConRecarga({ children }: { children: ReactNode }) {
  const [vez, setVez] = useState(0);

  return (
    <div>
      <div key={vez}>{children}</div>
      <button type="button" className="mt-4" onClick={() => setVez((antes) => antes + 1)}>
        Volver a cargar
      </button>
    </div>
  );
}

/* Para el drill 4 del 04: el mismo EstanteDeProductos con el catálogo en cada una de
 * sus tres fases. Cada uno va en su Atrapa: con el starter, los dos primeros revientan. */
function EstanteEnTresFases() {
  return (
    <div className="space-y-4">
      <div>
        <p className="font-mono text-[13px] text-[#86868b]">fase: cargando</p>
        <Atrapa>
          <E04.CatalogoContext value={{ fase: "cargando" }}>
            <E04.EstanteDeProductos />
          </E04.CatalogoContext>
        </Atrapa>
      </div>
      <div>
        <p className="font-mono text-[13px] text-[#86868b]">fase: error</p>
        <Atrapa>
          <E04.CatalogoContext value={{ fase: "error", mensaje: "Sin conexión" }}>
            <E04.EstanteDeProductos />
          </E04.CatalogoContext>
        </Atrapa>
      </div>
      <div>
        <p className="font-mono text-[13px] text-[#86868b]">fase: listo</p>
        <Atrapa>
          <E04.CatalogoContext value={{ fase: "listo", productos: ["Casco", "Luces", "Candado"] }}>
            <E04.EstanteDeProductos />
          </E04.CatalogoContext>
        </Atrapa>
      </div>
    </div>
  );
}

/* Para el drill 1 del 05: la línea de abajo apunta cada texto que llega a enviar. */
function EnvioConRegistro() {
  const [enviados, setEnviados] = useState<string[]>([]);

  return (
    <div>
      <E05.EnvioSinRepetir enviar={(texto) => setEnviados((antes) => [...antes, texto])} />
      <p className="mt-3 font-mono text-[13px] text-[#86868b]">
        enviados: {enviados.length === 0 ? "nada todavía" : enviados.join(" · ")}
      </p>
    </div>
  );
}

/* Para el drill 2 del 05: la línea de abajo apunta cada búsqueda que se lanza. */
function BuscadorConRegistro() {
  const [busquedas, setBusquedas] = useState<string[]>([]);

  return (
    <div>
      <E05.BuscadorConEspera buscar={(texto) => setBusquedas((antes) => [...antes, texto])} />
      <p className="mt-3 font-mono text-[13px] text-[#86868b]">
        búsquedas: {busquedas.length === 0 ? "ninguna todavía" : busquedas.join(" · ")}
      </p>
    </div>
  );
}
