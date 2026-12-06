import { describe, it, expect, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  PaginaDeFiltros,
  PaginaDelCarrito,
  TiendaConComparador,
  BarraComparador,
  CatalogoContext,
  EstanteDeProductos,
  CatalogoProvider,
  AvisoDeFase,
  PaginaDeLaSemana,
} from "./exercise-04";

function pulsar(nombre: string) {
  fireEvent.click(screen.getByRole("button", { name: nombre }));
}

/* React avisa por la consola cuando un componente lanza un error al pintarse. En los
 * tests que esperan ese error, o que comprueban que no sale, se silencia para que la
 * salida se lea. */
function silenciarConsola() {
  return vi.spyOn(console, "error").mockImplementation(() => {});
}

/* Una carga que el test termina cuando quiere: así se ve la fase «cargando» antes de
 * que lleguen los datos. */
function cargaPendiente<T>() {
  let terminar: (datos: T) => void = () => {};
  let fallar: () => void = () => {};
  const cargar = vi.fn(
    () =>
      new Promise<T>((resolver, rechazar) => {
        terminar = resolver;
        fallar = () => rechazar(new Error("sin red"));
      }),
  );
  return {
    cargar,
    terminar: (datos: T) => act(async () => terminar(datos)),
    fallar: () => act(async () => fallar()),
  };
}

describe("14-context-refs / exercise-04 — el Provider propio, otra vez, y la carga en el contexto", () => {
  it("1) FiltrosProvider — marca y desmarca categorías, y todos lo ven", () => {
    render(<PaginaDeFiltros />);
    expect(screen.getByText(/^Filtros/)).toHaveTextContent("Filtros: ninguno");

    pulsar("Ruta");
    pulsar("Urbana");
    expect(screen.getByText(/^Filtros/)).toHaveTextContent("Filtros: Ruta, Urbana");
    expect(screen.getByRole("button", { name: "Ruta" })).toHaveAttribute("aria-pressed", "true");

    pulsar("Ruta");
    expect(screen.getByText(/^Filtros/), "alternar quita la categoría si ya estaba").toHaveTextContent(
      "Filtros: Urbana",
    );
    expect(screen.getByRole("button", { name: "Ruta" })).toHaveAttribute("aria-pressed", "false");
  });

  it("2) CarritoProvider — agrega, quita y vacía", () => {
    render(<PaginaDelCarrito />);
    expect(screen.getByText(/^Carrito/)).toHaveTextContent("Carrito: vacío");

    pulsar("Agregar Casco");
    pulsar("Agregar Luces");
    expect(screen.getByText(/^Carrito/)).toHaveTextContent("Carrito: Casco, Luces");

    pulsar("Quitar Casco");
    expect(screen.getByText(/^Carrito/), "quitar saca ese producto").toHaveTextContent("Carrito: Luces");

    pulsar("Agregar Casco");
    pulsar("Vaciar");
    expect(screen.getByText(/^Carrito/), "vaciar los saca todos").toHaveTextContent("Carrito: vacío");
  });

  it("3) ComparadorProvider — compara sin repetir, limpia, y su hook exige el Provider", () => {
    render(<TiendaConComparador />);
    expect(screen.getByText(/^Comparando/)).toHaveTextContent("Comparando: nada");

    pulsar("Comparar Ruta");
    expect(screen.getByText(/^Comparando/), "comparar añade el modelo").toHaveTextContent("Comparando: Ruta");

    pulsar("Comparar Ruta");
    pulsar("Comparar Montaña");
    expect(screen.getByText(/^Comparando/), "comparar no repite un modelo que ya está").toHaveTextContent(
      "Comparando: Ruta, Montaña",
    );

    pulsar("Limpiar");
    expect(screen.getByText(/^Comparando/)).toHaveTextContent("Comparando: nada");

    const consola = silenciarConsola();
    try {
      expect(
        () => render(<BarraComparador />),
        "Fuera del Provider, useComparador tiene que lanzar su error",
      ).toThrow("useComparador debe usarse dentro de <ComparadorProvider>");
    } finally {
      consola.mockRestore();
    }
  });

  it("4) EstanteDeProductos — pinta según la fase: cargando, error o listo", () => {
    const cargando = render(
      <CatalogoContext value={{ fase: "cargando" }}>
        <EstanteDeProductos />
      </CatalogoContext>,
    );
    expect(screen.getByText("Cargando…")).toBeInTheDocument();
    cargando.unmount();

    const conError = render(
      <CatalogoContext value={{ fase: "error", mensaje: "Sin conexión" }}>
        <EstanteDeProductos />
      </CatalogoContext>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Sin conexión");
    conError.unmount();

    render(
      <CatalogoContext value={{ fase: "listo", productos: ["Casco", "Luces"] }}>
        <EstanteDeProductos />
      </CatalogoContext>,
    );
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["Casco", "Luces"]);
  });

  it("5) CatalogoProvider — mientras carga reparte la fase, no null", async () => {
    const { cargar, terminar } = cargaPendiente<string[]>();

    const consola = silenciarConsola();
    try {
      expect(
        () =>
          render(
            <CatalogoProvider cargar={cargar}>
              <AvisoDeFase />
            </CatalogoProvider>,
          ),
        "Mientras carga, CatalogoProvider tiene que repartir algo que no sea null",
      ).not.toThrow();
    } finally {
      consola.mockRestore();
    }
    expect(screen.getByText(/^Fase/)).toHaveTextContent("Fase: cargando");

    await terminar(["Casco"]);
    expect(screen.getByText(/^Fase/)).toHaveTextContent("Fase: listo");
  });

  it("6) SemanaProvider — carga una vez para los dos, y avisa si falla", async () => {
    const bien = cargaPendiente<number[]>();
    const pagina = render(<PaginaDeLaSemana cargar={bien.cargar} />);
    expect(screen.getByText("Cargando…")).toBeInTheDocument();

    await bien.terminar([120, 310, 95]);
    expect(screen.getByText(/^Pedidos/)).toHaveTextContent("Pedidos: 525");
    expect(screen.getByText(/^Mejor día/)).toHaveTextContent("Mejor día: 310");
    expect(bien.cargar, "Los dos leen la misma carga: cargar se llama una sola vez").toHaveBeenCalledTimes(1);
    pagina.unmount();

    const mal = cargaPendiente<number[]>();
    render(<PaginaDeLaSemana cargar={mal.cargar} />);
    await mal.fallar();
    expect(screen.getByRole("alert")).toHaveTextContent("No se pudo cargar la semana");
  });
});
