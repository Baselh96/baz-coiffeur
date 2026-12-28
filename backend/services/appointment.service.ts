import {
  IAppointmentRepository,
  MongoAppointmentRepository,
} from "../interfaces/appointment.repository.interface";
import { AppointmentStatus } from "../models/db/appointment.db.model";
import {
  AppointmentDto,
  AppointmentsResponseDto,
} from "../models/dto/appointment.dto.model";

declare global {
  var _lastCleanup: number | undefined;
}

export class AppointmentService {
  constructor(private readonly repository: IAppointmentRepository) {}

  public async getAppointmentsAroundDate(
    anchorDate: string,
  ): Promise<AppointmentsResponseDto> {
    //Cleanup the old appointments
    this.cleanupOldAppointments();
    
    const from = this.addMonthsIso(anchorDate, -3);
    const to = this.addMonthsIso(anchorDate, 3);

    const dbRecords = await this.repository.findInDateRange(from, to);
    const items = dbRecords.map(AppointmentDto.fromDbModel);

    return {
      anchorDate,
      range: { from, to },
      total: items.length,
      items,
    };
  }

  public async findBookedAppointmentsByCustomer(
    name: string,
    email: string,
  ): Promise<AppointmentDto[]> {
    const records = await this.repository.findByNameAndEmail(name, email);
    return records.map(AppointmentDto.fromDbModel);
  }

  public async updateAppointmentStatus(
    id: string,
    status: AppointmentStatus,
  ): Promise<AppointmentDto | null> {
    const updated = await this.repository.updateStatus(id, status);
    return updated ? AppointmentDto.fromDbModel(updated) : null;
  }

  public async cleanupOldAppointments() {
    const now = Date.now();
    const ONE_DAY = 24 * 60 * 60 * 1000;

    // Höchstens 1x pro Tag wirklich löschen, nicht bei jedem Laden
    if (global._lastCleanup && now - global._lastCleanup < ONE_DAY) return;
    global._lastCleanup = now;

    const cutoff = new Date();
    cutoff.setMonth(cutoff.getMonth() - 3);
    const cutoffDate = cutoff.toISOString().slice(0, 10);

    const result = await this.repository.cleanupOldAppointments(cutoffDate);
    if (result.deletedCount > 0) {
      console.log(`[Cleanup] ${result.deletedCount} alte Termine gelöscht`);
    } else {
      console.log("0 Datensätze gelöscht");
    }
  }

  // Service Functions
  private parseIsoDate(iso: string): Date {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  }

  private toIsoUtc(date: Date): string {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, "0");
    const d = String(date.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  private addMonthsIso(iso: string, months: number): string {
    const src = this.parseIsoDate(iso);
    const targetYear = src.getUTCFullYear();
    const targetMonth = src.getUTCMonth() + months;
    const lastDayOfTargetMonth = new Date(
      Date.UTC(targetYear, targetMonth + 1, 0),
    ).getUTCDate();
    const clampedDay = Math.min(src.getUTCDate(), lastDayOfTargetMonth);
    return this.toIsoUtc(
      new Date(Date.UTC(targetYear, targetMonth, clampedDay)),
    );
  }
}

// Singleton für den aktuellen Mock-Stand (später durch DB-Repository ersetzen)
const defaultRepository = new MongoAppointmentRepository();
export const appointmentService = new AppointmentService(defaultRepository);
