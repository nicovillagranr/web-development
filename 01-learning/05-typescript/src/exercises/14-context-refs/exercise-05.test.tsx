import { afterEach, describe, it, expect, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  EnvioSinRepetir,
  BuscadorConEspera,
  ContadorDeAperturas,
  AsistenteDeAlta,
  PuertaAbierta,
} from "./exercise-05";

function pulsar(nombre: string) {
  fireEvent.click(screen.getByRole("button", { name: nombre }));
}

function escribir(etiqueta: string, texto: string) {
  fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: texto } });
}

/* Los temporizadores de los drills 2 y 5 son de mentira (vi.useFakeTimers): el test
 * adelanta el reloj con pasar(ms) en vez de esperar de verdad, y vi.getTimerCount()
 * cuenta los que siguen pendientes. */
const pasar = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("14-context-refs / exercise-05 — el ref como caja", () => {
  it("1) EnvioSinRepetir — no manda dos veces seguidas el mismo texto", () => {
    const enviar = vi.fn();
    render(<EnvioSinRepetir enviar={enviar} />);

    escribir("Mensaje", "Hola");
    pulsar("Enviar");
    pulsar("Enviar");
    expect(enviar).toHaveBeenCalledTimes(1);

    escribir("Mensaje", "Chao");
    pulsar("Enviar");
    expect(enviar).toHaveBeenLastCalledWith("Chao");
    expect(enviar).toHaveBeenCalledTimes(2);
  });

  it("2) BuscadorConEspera — busca una sola vez, medio segundo después de la última tecla", () => {
    vi.useFakeTimers();
    const buscar = vi.fn();
    render(<BuscadorConEspera buscar={buscar} />);

    escribir("Buscar", "c");
    escribir("Buscar", "ca");
    escribir("Buscar", "cas");
    pasar(499);
    expect(buscar).not.toHaveBeenCalled();

    pasar(1);
    expect(buscar, "Cada tecla cancela la espera anterior: una sola búsqueda").toHaveBeenCalledTimes(1);
    expect(buscar).toHaveBeenCalledWith("cas");
  });

  it("3) ContadorDeAperturas — el número sube al pulsar", () => {
    render(<ContadorDeAperturas />);
    expect(screen.getByText(/^Aperturas/)).toHaveTextContent("Aperturas: 0");

    pulsar("Abrir puerta");
    pulsar("Abrir puerta");
    expect(screen.getByText(/^Aperturas/), "Lo que se pinta tiene que repintar al cambiar").toHaveTextContent(
      "Aperturas: 2",
    );
  });

  it("4) AsistenteDeAlta — Enter avanza con el nombre de ahora, y el listener se pone una vez", () => {
    const registrar = vi.spyOn(window, "addEventListener");
    render(<AsistenteDeAlta />);

    fireEvent.keyDown(window, { key: "Enter" });
    expect(screen.getByText(/^Paso/), "Con el nombre vacío, Enter no avanza").toHaveTextContent("Paso 1");

    escribir("Nombre del producto", "Leche");
    fireEvent.keyDown(window, { key: "Enter" });
    expect(
      screen.getByText(/^Paso/),
      "Enter tiene que ver el nombre que acabas de escribir",
    ).toHaveTextContent("Paso 2");

    const veces = registrar.mock.calls.filter(([tipo]) => tipo === "keydown").length;
    expect(
      veces,
      "El listener del Enter se registra una sola vez: lo que cambia es la función que llama",
    ).toBe(1);
  });

  it("5) PuertaAbierta — cuenta al abrir, para al cerrar y al desaparecer", () => {
    vi.useFakeTimers();
    const puerta = render(<PuertaAbierta />);
    expect(screen.getByText(/^Abierta/)).toHaveTextContent("Abierta: 0 s");

    pulsar("Abrir");
    pasar(2000);
    expect(screen.getByText(/^Abierta/), "Abrir cuenta un segundo cada segundo").toHaveTextContent(
      "Abierta: 2 s",
    );

    pulsar("Abrir");
    pasar(1000);
    expect(screen.getByText(/^Abierta/), "Abrir con la puerta ya abierta no cambia nada").toHaveTextContent(
      "Abierta: 3 s",
    );

    pulsar("Cerrar");
    pasar(2000);
    expect(screen.getByText(/^Abierta/), "Cerrar para la cuenta").toHaveTextContent("Abierta: 3 s");
    expect(vi.getTimerCount()).toBe(0);

    pulsar("Abrir");
    pasar(1000);
    puerta.unmount();
    expect(vi.getTimerCount(), "Si el componente desaparece, la cuenta también para").toBe(0);
  });
});
