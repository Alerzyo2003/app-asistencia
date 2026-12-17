/**
 * POST /api/marcar — registra una entrada o salida (FormData, foto opcional).
 *
 * Es una ruta normal y no una Server Action a propósito: las Server Actions
 * se ejecutan de a una por pestaña, así que si una se queda pegada por mala
 * señal, la marca siguiente queda "cargando" para siempre. Con fetch el
 * celular puede cortar la espera y reintentar.
 */
import { NextResponse } from "next/server";

import { anotarIntento, registrarMarcaje } from "@/lib/marcaje";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, mensaje: "Datos incompletos. Intenta otra vez." }, { status: 400 });
  }

  try {
    const resultado = await registrarMarcaje(fd);
    return NextResponse.json(resultado, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[api/marcar]", e);
    await anotarIntento(String(fd.get("tipo") ?? ""), "Error inesperado en el servidor");
    return NextResponse.json(
      { ok: false, mensaje: "Error en el servidor. Intenta otra vez." },
      { status: 500 },
    );
  }
}
