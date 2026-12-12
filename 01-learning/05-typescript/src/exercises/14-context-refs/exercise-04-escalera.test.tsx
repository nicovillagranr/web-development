import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  estaEnLaLista,
  sinEste,
  conEste,
  conLuces,
  PackDeSeguridad,
  CarritoDeLaTienda,
  FiltrosDeRuta,
  ChecklistDeSalida,
} from "./exercise-04-escalera";

function pulsar(nombre: string) {
  fireEvent.click(screen.getByRole("button", { name: nombre }));
}

/* React avisa por la consola cuando un componente lanza un error al pintarse. En el
 * test que puede reventar se silencia para que la salida se lea. */
function silenciarConsola() {
  return vi.spyOn(console, "error").mockImplementation(() => {});
}

describe("14-context-refs / exercise-04-escalera — las funciones que cambian la lista, pieza a pieza", () => {
  it("1) estaEnLaLista — mira la lista entera, no solo el primero", () => {
    expect(estaEnLaLista(["Casco", "Luces"], "Casco")).toBe(true);
    expect(estaEnLaLista(["Casco", "Luces"], "Luces"), "«Luces» es el segundo de la lista").toBe(true);
    expect(estaEnLaLista(["Casco", "Luces"], "Agua")).toBe(false);
    expect(estaEnLaLista([], "Casco")).toBe(false);
  });

  it("2) sinEste — deja fuera el producto y conserva el resto", () => {
    const lista = ["Casco", "Luces", "Candado"];
    expect(sinEste(lista, "Luces"), "fuera «Luces», y el resto en su orden").toEqual(["Casco", "Candado"]);
    expect(lista, "la lista de antes no se toca").toEqual(["Casco", "Luces", "Candado"]);
    expect(sinEste(lista, "Agua"), "si no está, se quedan todos").toEqual(["Casco", "Luces", "Candado"]);
  });

  it("3) conEste — copia la lista y añade el producto al final", () => {
    const lista = ["Casco"];
    expect(conEste(lista, "Luces"), "los de la lista, y «Luces» al final").toEqual(["Casco", "Luces"]);
    expect(lista, "la lista de antes no se toca").toEqual(["Casco"]);
    expect(conEste([], "Agua")).toEqual(["Agua"]);
  });

  it("4) conLuces — la flecha arma la lista nueva a partir de prevLista", () => {
    const carrito = ["Casco"];
    expect(conLuces(carrito), "el carrito, y «Luces» al final").toEqual(["Casco", "Luces"]);
    expect(carrito, "el carrito de antes no se toca").toEqual(["Casco"]);
    expect(conLuces([])).toEqual(["Luces"]);
  });

  it("5) PackDeSeguridad — un clic suma los dos productos", () => {
    render(<PackDeSeguridad />);
    expect(screen.getByText(/^Carrito/)).toHaveTextContent("Carrito: vacío");

    pulsar("Agregar pack");
    expect(screen.getByText(/^Carrito/), "un clic suma Casco y Luces").toHaveTextContent(
      "Carrito: Casco, Luces",
    );

    pulsar("Agregar pack");
    expect(screen.getByText(/^Carrito/), "el segundo pack va detrás del primero").toHaveTextContent(
      "Carrito: Casco, Luces, Casco, Luces",
    );

    pulsar("Vaciar");
    expect(screen.getByText(/^Carrito/)).toHaveTextContent("Carrito: vacío");
  });

  it("6) CarritoDeLaTienda — la flecha devuelve la lista nueva", () => {
    const consola = silenciarConsola();
    try {
      render(<CarritoDeLaTienda />);
      expect(
        () => pulsar("Agregar Casco"),
        "al pulsar, la flecha tiene que devolverle a React la lista nueva, no undefined",
      ).not.toThrow();
      pulsar("Agregar Luces");
      expect(screen.getByText(/^Carrito/)).toHaveTextContent("Carrito: Casco, Luces");
    } finally {
      consola.mockRestore();
    }
  });

  it("7) FiltrosDeRuta — añade si no está, quita si está", () => {
    render(<FiltrosDeRuta />);
    expect(screen.getByText(/^Filtros/)).toHaveTextContent("Filtros: ninguno");

    pulsar("Ruta");
    pulsar("Urbana");
    expect(screen.getByText(/^Filtros/), "pulsar una categoría que no está la añade").toHaveTextContent(
      "Filtros: Ruta, Urbana",
    );
    expect(screen.getByRole("button", { name: "Ruta" })).toHaveAttribute("aria-pressed", "true");

    pulsar("Ruta");
    expect(screen.getByText(/^Filtros/), "pulsarla otra vez la quita").toHaveTextContent("Filtros: Urbana");
    expect(screen.getByRole("button", { name: "Ruta" })).toHaveAttribute("aria-pressed", "false");
  });

  it("8) ChecklistDeSalida — marca y desmarca lo que llevas", () => {
    render(<ChecklistDeSalida />);
    expect(screen.getByText(/^Listo/)).toHaveTextContent("Listo: nada");

    pulsar("Casco");
    pulsar("Agua");
    expect(screen.getByText(/^Listo/), "pulsar uno lo marca").toHaveTextContent("Listo: Casco, Agua");
    expect(screen.getByRole("button", { name: "Casco" })).toHaveAttribute("aria-pressed", "true");

    pulsar("Casco");
    expect(screen.getByText(/^Listo/), "pulsarlo otra vez lo desmarca").toHaveTextContent("Listo: Agua");
    expect(screen.getByRole("button", { name: "Casco" })).toHaveAttribute("aria-pressed", "false");
  });
});
