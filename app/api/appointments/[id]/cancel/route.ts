import { appointmentService } from "@/backend/services/appointment.service";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const trimmedId = id?.trim();

    if (!trimmedId) {
      return NextResponse.json(
        { error: "Termin-ID fehlt." },
        { status: 400 },
      );
    }

    const updated = await appointmentService.updateAppointmentStatus(
      trimmedId,
      "cancelled",
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Termin nicht gefunden." },
        { status: 404 },
      );
    }

    return NextResponse.json(updated, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Interner Serverfehler beim Stornieren des Termins." },
      { status: 500 },
    );
  }
}