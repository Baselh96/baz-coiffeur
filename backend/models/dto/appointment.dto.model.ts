import {
  AppointmentDbModel,
  AppointmentStatus,
  ChairGroup,
} from "@/backend/models/db/appointment.db.model";


export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
  }
}

// Request all appoitments
export interface AppointmentsByDateQueryDto {
  date: string; // YYYY-MM-DD (Referenzdatum)
}

export class AppointmentDto {
  public readonly id: string;
  public readonly date: string;
  public readonly startTime: string;
  public readonly durationMinutes: number;
  public readonly chairGroup: ChairGroup;
  public readonly name: string;
  public readonly email: string;
  public readonly phone?: string;
  public readonly serviceSummary: string;
  public readonly notes?: string;
  public readonly status: AppointmentStatus;

  constructor(data: AppointmentDto) {
    this.id = data.id;
    this.date = data.date;
    this.startTime = data.startTime;
    this.durationMinutes = data.durationMinutes;
    this.chairGroup = data.chairGroup;
    this.name = data.name;
    this.email = data.email;
    this.phone = data.phone;
    this.serviceSummary = data.serviceSummary;
    this.notes = data.notes;
    this.status = data.status;
  }

  public static fromDbModel(model: AppointmentDbModel): AppointmentDto {
    return new AppointmentDto({
      id: model.id,
      date: model.date,
      startTime: model.startTime,
      durationMinutes: model.durationMinutes,
      chairGroup: model.chairGroup,
      name: model.customerName,
      email: model.customerEmail,
      phone: model.customerPhone,
      serviceSummary: model.serviceSummary,
      notes: model.notes,
      status: model.status,
    });
  }
}

export interface AppointmentsResponseDto {
  anchorDate: string;
  range: {
    from: string;
    to: string;
  };
  total: number;
  items: AppointmentDto[];
}


// Update Status of one appointment
export interface UpdateAppointmentStatusDto {
  status: AppointmentStatus;
}