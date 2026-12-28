import { appointmentService } from "@/backend/services/appointment.service";
import { NextRequest, NextResponse } from "next/server";

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const date = request.nextUrl.searchParams.get("date");

    if (!date || !ISO_DATE_REGEX.test(date)) {
      return NextResponse.json(
        { error: "Query-Parameter 'date' ist erforderlich (Format: YYYY-MM-DD)." },
        { status: 400 },
      );
    }

    const data = await appointmentService.getAppointmentsAroundDate(date);
    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Interner Serverfehler beim Laden der Termine." },
      { status: 500 },
    );
  }
}