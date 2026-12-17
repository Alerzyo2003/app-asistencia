"use server";

/**
 * Acciones de servidor de compatibilidad. El celular ahora usa /api/marcar
 * (ver MarcajePanel): las Server Actions se ejecutan de a una y, si una se
 * queda pegada por mala señal, todo lo que viene después queda esperando.
 */

import { anotarIntento, registrarMarcaje as registrar } from "@/lib/marcaje";
import type { ResultadoMarcaje } from "@/lib/asistencia";

export async function registrarMarcaje(fd: FormData): Promise<ResultadoMarcaje> {
  return registrar(fd);
}

export async function registrarIntentoFallido(tipo: string, motivo: string): Promise<void> {
  await anotarIntento(tipo, `En el celular: ${String(motivo ?? "").slice(0, 250)}`);
}
