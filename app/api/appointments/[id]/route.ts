import { AppointmentStatus } from "@/backend/models/db/appointment.db.model";
import { appointmentService } from "@/backend/services/appointment.service";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const VALID_STATUSES: AppointmentStatus[] = ["booked", "completed", "cancelled"];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    if (!id || typeof id !== "string") {
      return NextResponse.json(
        { error: "Termin-ID fehlt." },
        { status: 400 },
      );
    }

    const body = await request.json().catch(() => null);
    const status =
      body && typeof body === "object"
        ? (body as { status?: unknown }).status
        : undefined;

    if (
      typeof status !== "string" ||
      !VALID_STATUSES.includes(status as AppointmentStatus)
    ) {
      return NextResponse.json(
        { error: "Ungültiger Status (erlaubt: booked, completed, cancelled)." },
        { status: 400 },
      );
    }

    const updated = await appointmentService.updateAppointmentStatus(
      id,
      status as AppointmentStatus,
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
      { error: "Interner Serverfehler beim Aktualisieren des Termins." },
      { status: 500 },
    );
  }
}