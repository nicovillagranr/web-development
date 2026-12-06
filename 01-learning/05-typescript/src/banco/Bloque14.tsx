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
/* El 02 y el 03 tienen nombres repetidos (CarritoContext, PaginaDeFavoritos): cada uno
 * entra con su prefijo, E02.Algo y E03.Algo. */
import * as E02 from "../exercises/14-context-refs/exercise-02";
import * as E03 from "../exercises/14-context-refs/exercise-03";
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
    </>
  );
}

/* Para los starters del 02 y el 03 que lanzan un error al pintarse: Atrapa lo recoge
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
