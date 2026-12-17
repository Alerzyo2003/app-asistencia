/**
 * POST /api/marcar/intento — el celular avisa que un intento falló antes de
 * llegar a guardarse (huella cancelada, sin señal, demora…). Se envía con
 * sendBeacon, así llega aunque la persona cierre la página.
 */
import { anotarIntento } from "@/lib/marcaje";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const { tipo, motivo } = (await request.json()) as { tipo?: unknown; motivo?: unknown };
    await anotarIntento(String(tipo ?? ""), `En el celular: ${String(motivo ?? "").slice(0, 250)}`);
  } catch {
    // nada: es solo un registro de apoyo
  }
  return new Response(null, { status: 204 });
}
