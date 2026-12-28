import { DeleteResult } from "mongodb";
import { getMongoDb } from "../lib/mongodb";
import {
  AppointmentDbModel,
  AppointmentDbProps,
  AppointmentStatus,
} from "../models/db/appointment.db.model";
import { randomUUID } from "crypto";

export interface IAppointmentRepository {
  findInDateRange(from: string, to: string): Promise<AppointmentDbModel[]>;

  findByNameAndEmail(
    name: string,
    email: string,
  ): Promise<AppointmentDbModel[]>;

  updateStatus(
    id: string,
    status: AppointmentStatus,
  ): Promise<AppointmentDbModel | null>;

  cleanupOldAppointments(cutoffDate: string): Promise<DeleteResult>;
}

export class MongoAppointmentRepository implements IAppointmentRepository {
  private readonly collectionName = "appointments";

  private async collection() {
    const db = await getMongoDb();
    return db.collection<AppointmentDbProps>(this.collectionName);
  }

  public async findInDateRange(
    from: string,
    to: string,
  ): Promise<AppointmentDbModel[]> {
    const col = await this.collection();
    const docs = await col
      .find({ date: { $gte: from, $lte: to } })
      .sort({ date: 1, startTime: 1 })
      .toArray();

    return docs.map(
      (doc) =>
        new AppointmentDbModel({
          id: doc.id,
          date: doc.date,
          startTime: doc.startTime,
          durationMinutes: doc.durationMinutes,
          chairGroup: doc.chairGroup,
          customerName: doc.customerName,
          customerEmail: doc.customerEmail,
          customerPhone: doc.customerPhone,
          serviceSummary: doc.serviceSummary,
          notes: doc.notes,
          status: doc.status,
          createdAt: new Date(doc.createdAt),
          updatedAt: new Date(doc.updatedAt),
        }),
    );
  }

  public async findByNameAndEmail(
    name: string,
    email: string,
  ): Promise<AppointmentDbModel[]> {
    const col = await this.collection();
    const safeName = new RegExp(`^${this.escapeRegex(name.trim())}$`, "i");
    const safeEmail = new RegExp(`^${this.escapeRegex(email.trim())}$`, "i");

    const docs = await col
      .find({
        status: "booked",
        customerName: safeName,
        customerEmail: safeEmail,
      })
      .sort({ date: 1, startTime: 1 })
      .toArray();

    return docs.map(
      (doc) =>
        new AppointmentDbModel({
          id: doc.id,
          date: doc.date,
          startTime: doc.startTime,
          durationMinutes: doc.durationMinutes,
          chairGroup: doc.chairGroup,
          customerName: doc.customerName,
          customerEmail: doc.customerEmail,
          customerPhone: undefined,
          serviceSummary: doc.serviceSummary,
          notes: undefined,
          status: doc.status,
          createdAt: new Date(doc.createdAt),
          updatedAt: new Date(doc.updatedAt),
        }),
    );
  }

/*  
 /*  this.insertSampleAppointment()
      .then((saved) => {
        console.log("Inserted:", saved.id);
      })
      .catch((err) => {
        console.error("Insert failed:", err);
      }); 
      
      private async insertSampleAppointment() {
    const now = new Date();

    const model = new AppointmentDbModel({
      ...sampleInput,
      id: randomUUID(),
      status: "booked",
      createdAt: now,
      updatedAt: now,
    });

    const db = await getMongoDb();
    const col = db.collection<AppointmentDbProps>("appointments");

    await col.insertOne(model.toDocument());
    return model;
  } */

  public async updateStatus(
    id: string,
    status: AppointmentStatus,
  ): Promise<AppointmentDbModel | null> {
    const col = await this.collection();
    const updatedDoc = await col.findOneAndUpdate(
      { id },
      { $set: { status, updatedAt: new Date() } },
      { returnDocument: "after" },
    );

    if (!updatedDoc) return null;

    return new AppointmentDbModel({
      id: updatedDoc.id,
      date: updatedDoc.date,
      startTime: updatedDoc.startTime,
      durationMinutes: updatedDoc.durationMinutes,
      chairGroup: updatedDoc.chairGroup,
      customerName: updatedDoc.customerName,
      customerEmail: updatedDoc.customerEmail,
      customerPhone: updatedDoc.customerPhone,
      serviceSummary: updatedDoc.serviceSummary,
      notes: updatedDoc.notes,
      status: updatedDoc.status,
      createdAt: new Date(updatedDoc.createdAt),
      updatedAt: new Date(updatedDoc.updatedAt),
    });
  }

  public async cleanupOldAppointments(
    cutoffDate: string,
  ): Promise<DeleteResult> {
    const col = await this.collection();
    return await col.deleteMany({ date: { $lt: cutoffDate } });
  }

  private escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}

/* 
const sampleInput = {
  date: "2026-12-29",
  startTime: "10:00",
  durationMinutes: 30,
  chairGroup: "men" as const,
  customerName: "Basel Meier",
  customerEmail: "Basel@example.ch",
  customerPhone: "+41 79 412 33 10",
  serviceSummary: "Herren – Waschen, Schneiden & Föhnen (30 Min.)",
  notes: "Stuhl 1",
}; */