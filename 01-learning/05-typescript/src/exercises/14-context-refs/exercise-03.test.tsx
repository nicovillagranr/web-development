import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  CarritoContext,
  BotonAgregar,
  Tienda,
  TiendaDeBicis,
  TiendaPartida,
  PaginaDeFavoritos,
} from "./exercise-03";

function pulsar(nombre: string) {
  fireEvent.click(screen.getByRole("button", { name: nombre }));
}

describe("14-context-refs / exercise-03 — un value con estado y funciones, y el Provider propio", () => {
  it("1) ValorCarrito — BotonAgregar llama a agregar con su producto", () => {
    const agregar = vi.fn();
    render(
      <CarritoContext value={{ items: [], agregar }}>
        <BotonAgregar producto="Casco" />
      </CarritoContext>,
    );

    pulsar("Agregar Casco");
    expect(agregar).toHaveBeenCalledWith("Casco");
  });

  it("2) ContadorCarrito — sigue al carrito del contexto", () => {
    render(<Tienda />);
    expect(screen.getByText(/^Carrito/)).toHaveTextContent("Carrito: 0");

    pulsar("Agregar Casco");
    expect(
      screen.getByText(/^Carrito/),
      "El contador tiene que leer el carrito del contexto, no una copia",
    ).toHaveTextContent("Carrito: 1");

    pulsar("Agregar Luces");
    expect(screen.getByText(/^Carrito/)).toHaveTextContent("Carrito: 2");
  });

  it("3) ComparadorProvider — pinta lo que envuelve y le da el comparador", () => {
    render(<TiendaDeBicis />);
    expect(
      screen.queryByText(/^Comparando/),
      "ComparadorProvider tiene que pintar lo que va entre sus etiquetas",
    ).not.toBeNull();
    expect(screen.getByText(/^Comparando/)).toHaveTextContent("Comparando: 0");

    pulsar("Comparar Ruta");
    expect(screen.getByText(/^Comparando/)).toHaveTextContent("Comparando: 1");
  });

  it("4) TiendaPartida — la cabecera y los botones comparten la misma lista", () => {
    render(<TiendaPartida />);
    pulsar("Comparar Ruta");
    pulsar("Comparar Montaña");
    expect(
      screen.getByText(/^Comparando/),
      "La barra tiene que ver lo que comparan los botones: un solo Provider para los dos",
    ).toHaveTextContent("Comparando: 2");
  });

  it("5) FavoritosProvider — guarda y quita favoritos, y todos lo ven", () => {
    render(<PaginaDeFavoritos />);
    expect(screen.getByText(/^Favoritos/)).toHaveTextContent("Favoritos: 0");

    pulsar("Guardar 7");
    expect(screen.getByText(/^Favoritos/)).toHaveTextContent("Favoritos: 1");
    expect(screen.getByRole("button", { name: "Quitar 7" })).toBeInTheDocument();

    pulsar("Guardar 12");
    expect(screen.getByText(/^Favoritos/)).toHaveTextContent("Favoritos: 2");

    pulsar("Quitar 7");
    expect(screen.getByText(/^Favoritos/), "alternar quita el id si ya estaba").toHaveTextContent(
      "Favoritos: 1",
    );
    expect(screen.getByRole("button", { name: "Guardar 7" })).toBeInTheDocument();
  });
});
