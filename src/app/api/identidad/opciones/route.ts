/**
 * GET /api/identidad/opciones — desafío para pedir la huella al marcar.
 * Ruta normal (no Server Action) para no hacer fila con la marca.
 */
import { NextResponse } from "next/server";

import { prepararVerificacion } from "@/app/marcar/identidad-actions";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const opciones = await prepararVerificacion();
    return NextResponse.json({ opciones }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[api/identidad/opciones]", e);
    return NextResponse.json({ opciones: null }, { status: 500 });
  }
}
