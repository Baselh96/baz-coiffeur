import { appointmentService } from "@/backend/services/appointment.service";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const name = request.nextUrl.searchParams.get("name")?.trim() ?? "";
    const email = request.nextUrl.searchParams.get("email")?.trim() ?? "";

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name und E-Mail sind erforderlich." },
        { status: 400 },
      );
    }

    const items = await appointmentService.findBookedAppointmentsByCustomer(
      name,
      email,
    );

    return NextResponse.json({ items }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Interner Serverfehler bei der Terminsuche." },
      { status: 500 },
    );
  }
}