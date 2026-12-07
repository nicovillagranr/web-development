import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import {
  SelectorDeTallas,
  CascoProvider,
  JerseyProvider,
  GuantesProvider,
  CulotteProvider,
  CalcetinesProvider,
  ZapatillasProvider,
  FiltroDeColores,
  FavoritosProvider,
  ContadorDeFavoritos,
  BotonFavorito,
  TiendaConFavoritos,
  PaginaDeFavoritos,
} from "./exercise-04-rampa";

function pulsar(nombre: string) {
  fireEvent.click(screen.getByRole("button", { name: nombre }));
}

/* React avisa por la consola cuando un componente lanza un error al pintarse. En el
 * test que espera ese error se silencia para que la salida se lea. */
function silenciarConsola() {
  return vi.spyOn(console, "error").mockImplementation(() => {});
}

/* Los peldaños 1–6 comprueban lo mismo con su Provider: marcar dos tallas y desmarcar
 * una. */
function marcaYDesmarca(Provider: (props: { children: ReactNode }) => ReactNode) {
  render(
    <Provider>
      <SelectorDeTallas />
    </Provider>,
  );
  expect(screen.getByText(/^Tallas/)).toHaveTextContent("Tallas: ninguna");

  pulsar("S");
  pulsar("L");
  expect(screen.getByText(/^Tallas/), "pulsar una talla la marca").toHaveTextContent("Tallas: S, L");
  expect(screen.getByRole("button", { name: "S" })).toHaveAttribute("aria-pressed", "true");

  pulsar("S");
  expect(screen.getByText(/^Tallas/), "pulsarla otra vez la quita").toHaveTextContent("Tallas: L");
  expect(screen.getByRole("button", { name: "S" })).toHaveAttribute("aria-pressed", "false");
}

describe("14-context-refs / exercise-04-rampa — el Provider propio, pieza a pieza", () => {
  it("1) CascoProvider — lo que envuelve queda dentro del contexto", () => {
    marcaYDesmarca(CascoProvider);
  });

  it("2) JerseyProvider — el value reparte la lista del estado", () => {
    marcaYDesmarca(JerseyProvider);
  });

  it("3) GuantesProvider — la lista vive en un estado que repinta", () => {
    marcaYDesmarca(GuantesProvider);
  });

  it("4) CulotteProvider — marca y desmarca", () => {
    marcaYDesmarca(CulotteProvider);
  });

  it("5) CalcetinesProvider — alternar quita la talla que ya estaba", () => {
    marcaYDesmarca(CalcetinesProvider);
  });

  it("6) ZapatillasProvider — alternar arma una lista nueva", () => {
    marcaYDesmarca(ZapatillasProvider);
  });

  it("7) ColoresContext — marca y desmarca colores", () => {
    render(<FiltroDeColores />);
    expect(screen.getByText(/^Colores/)).toHaveTextContent("Colores: ninguno");

    pulsar("Negro");
    expect(screen.getByText(/^Colores/)).toHaveTextContent("Colores: Negro");

    pulsar("Negro");
    expect(screen.getByText(/^Colores/)).toHaveTextContent("Colores: ninguno");
  });

  it("8) useFavoritos — dentro del Provider cuenta, y fuera dice qué falta", () => {
    render(
      <FavoritosProvider>
        <ContadorDeFavoritos />
        <BotonFavorito modelo="Ruta" />
      </FavoritosProvider>,
    );
    pulsar("Guardar Ruta");
    expect(screen.getByText(/^Favoritos/)).toHaveTextContent("Favoritos: 1");

    const consola = silenciarConsola();
    try {
      expect(
        () => render(<ContadorDeFavoritos />),
        "Fuera del Provider, useFavoritos tiene que lanzar su error",
      ).toThrow("useFavoritos debe usarse dentro de <FavoritosProvider>");
    } finally {
      consola.mockRestore();
    }
  });

  it("9) TiendaConFavoritos — la cabecera ve lo que guarda el catálogo", () => {
    render(<TiendaConFavoritos />);
    expect(screen.getByText(/^Favoritos/)).toHaveTextContent("Favoritos: 0");

    pulsar("Guardar Ruta");
    expect(screen.getByRole("button", { name: "Quitar Ruta" })).toBeInTheDocument();
    expect(
      screen.getByText(/^Favoritos/),
      "la cabecera lee la misma lista que los botones",
    ).toHaveTextContent("Favoritos: 1");
  });

  it("10) MenuDeFavoritos — el menú sigue a la lista del Provider", () => {
    render(<PaginaDeFavoritos />);
    expect(screen.getByText(/^Favoritos/)).toHaveTextContent("Favoritos: 0");

    pulsar("Guardar Ruta");
    pulsar("Guardar Gravel");
    expect(screen.getByText(/^Favoritos/), "el menú cuenta lo que hay ahora").toHaveTextContent(
      "Favoritos: 2",
    );

    pulsar("Quitar Ruta");
    expect(screen.getByText(/^Favoritos/)).toHaveTextContent("Favoritos: 1");
  });
});
