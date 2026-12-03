import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  AppConSesion,
  EstadoDeSesion,
  CarritoContext,
  IconoCarrito,
  ResumenCarrito,
  TiendaConCarrito,
  PaginaDeFavoritos,
  ListaDeFavoritos,
} from "./exercise-02";

/* React avisa por la consola cuando un componente lanza un error al pintarse. En los
 * tests que esperan ese error, se silencia para que la salida se lea. */
function esperarError(pintar: () => void, mensaje: string) {
  const consola = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    expect(pintar).toThrow(mensaje);
  } finally {
    consola.mockRestore();
  }
}

describe("14-context-refs / exercise-02 — el contexto que puede faltar: null y un hook que lanza", () => {
  it("1) UsuarioContext — dentro del Provider hay sesión, y fuera no", () => {
    const conSesion = render(<AppConSesion usuario={{ nombre: "Nico" }} />);
    expect(screen.getByText(/sesión/i)).toHaveTextContent("Sesión iniciada");
    conSesion.unmount();

    render(<EstadoDeSesion />);
    expect(screen.getByText(/sesión/i)).toHaveTextContent("Sin sesión");
  });

  it("2) IconoCarrito — cuenta los productos, y fuera del Provider dice 0", () => {
    const conCarrito = render(
      <CarritoContext value={{ items: ["Casco", "Luces"] }}>
        <IconoCarrito />
      </CarritoContext>,
    );
    expect(screen.getByText(/\d/)).toHaveTextContent("2");
    conCarrito.unmount();

    render(<IconoCarrito />);
    expect(screen.getByText(/\d/), "Fuera del Provider no hay carrito: el icono dice 0").toHaveTextContent(
      "0",
    );
  });

  it("3) useCarrito — lee el carrito, y fuera del Provider lanza un error que lo dice", () => {
    const conCarrito = render(
      <CarritoContext value={{ items: ["Casco", "Luces"] }}>
        <ResumenCarrito />
      </CarritoContext>,
    );
    expect(screen.getByText(/productos/)).toHaveTextContent("2 productos");
    conCarrito.unmount();

    esperarError(() => render(<ResumenCarrito />), "useCarrito debe usarse dentro de <CarritoContext>");
  });

  it("4) TiendaConCarrito — la cabecera y el catálogo leen el mismo carrito", () => {
    render(<TiendaConCarrito />);
    expect(screen.getByText(/productos/)).toHaveTextContent("2 productos");
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["Casco", "Luces"]);
  });

  it("5) useFavoritos — cuenta los favoritos, y fuera del Provider lanza un error que lo dice", () => {
    const conFavoritos = render(<PaginaDeFavoritos ids={[4, 8, 15]} />);
    expect(screen.getByText(/favoritos/)).toHaveTextContent("3 favoritos");
    conFavoritos.unmount();

    esperarError(() => render(<ListaDeFavoritos />), "useFavoritos debe usarse dentro de <FavoritosContext>");
  });
});
