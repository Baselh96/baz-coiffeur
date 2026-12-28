export type ChairGroup = "women" | "men" | "kids";
export type AppointmentStatus = "booked" | "completed" | "cancelled";

export interface AppointmentDbProps {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  durationMinutes: number;
  chairGroup: ChairGroup;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  serviceSummary: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class AppointmentDbModel {
  public readonly id: string;
  public date: string;
  public startTime: string;
  public durationMinutes: number;
  public chairGroup: ChairGroup;
  public customerName: string;
  public customerEmail: string;
  public customerPhone?: string;
  public serviceSummary: string;
  public notes?: string;
  public status: AppointmentStatus;
  public readonly createdAt: Date;
  public updatedAt: Date;

  constructor(props: AppointmentDbProps) {
    this.id = props.id;
    this.date = props.date;
    this.startTime = props.startTime;
    this.durationMinutes = props.durationMinutes;
    this.chairGroup = props.chairGroup;
    this.customerName = props.customerName;
    this.customerEmail = props.customerEmail;
    this.customerPhone = props.customerPhone;
    this.serviceSummary = props.serviceSummary;
    this.notes = props.notes;
    this.status = props.status;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  public toDocument(): AppointmentDbProps {
    return {
      id: this.id,
      date: this.date,
      startTime: this.startTime,
      durationMinutes: this.durationMinutes,
      chairGroup: this.chairGroup,
      customerName: this.customerName,
      customerEmail: this.customerEmail,
      customerPhone: this.customerPhone,
      serviceSummary: this.serviceSummary,
      notes: this.notes,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  public updateStatus(status: AppointmentStatus): void {
    this.status = status;
    this.updatedAt = new Date();
  }
}