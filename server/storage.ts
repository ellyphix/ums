import { eq, and, desc, gte, lte, sql, count } from "drizzle-orm";
import { db } from "./db";
import {
  users, gyms, members, coaches, coachGyms, lockers, attendance,
  payments, invoices, messages, sessionNotes, auditLogs, membershipPlans,
  type User, type InsertUser, type Gym, type InsertGym,
  type Member, type InsertMember, type Coach, type InsertCoach,
  type CoachGym, type InsertCoachGym, type Locker, type InsertLocker,
  type Attendance, type InsertAttendance, type Payment, type InsertPayment,
  type Invoice, type InsertInvoice, type Message, type InsertMessage,
  type SessionNote, type InsertSessionNote, type AuditLog, type InsertAuditLog,
  type MembershipPlan, type InsertMembershipPlan
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  
  getGym(id: string): Promise<Gym | undefined>;
  getAllGyms(): Promise<Gym[]>;
  createGym(gym: InsertGym): Promise<Gym>;
  updateGym(id: string, gym: Partial<InsertGym>): Promise<Gym | undefined>;
  deleteGym(id: string): Promise<boolean>;
  
  getMember(id: string): Promise<Member | undefined>;
  getMemberByUserId(userId: string): Promise<Member | undefined>;
  getMembersByGym(gymId: string): Promise<Member[]>;
  getMembersByCoach(coachId: string): Promise<Member[]>;
  getAllMembers(): Promise<Member[]>;
  createMember(member: InsertMember): Promise<Member>;
  updateMember(id: string, member: Partial<InsertMember>): Promise<Member | undefined>;
  deleteMember(id: string): Promise<boolean>;
  getMembersCount(): Promise<number>;
  getActiveMembersCount(): Promise<number>;
  
  getCoach(id: string): Promise<Coach | undefined>;
  getCoachByUserId(userId: string): Promise<Coach | undefined>;
  getAllCoaches(): Promise<Coach[]>;
  getCoachesByGym(gymId: string): Promise<Coach[]>;
  createCoach(coach: InsertCoach): Promise<Coach>;
  updateCoach(id: string, coach: Partial<InsertCoach>): Promise<Coach | undefined>;
  deleteCoach(id: string): Promise<boolean>;
  getCoachesCount(): Promise<number>;
  
  assignCoachToGym(coachGym: InsertCoachGym): Promise<CoachGym>;
  removeCoachFromGym(coachId: string, gymId: string): Promise<boolean>;
  getCoachGyms(coachId: string): Promise<CoachGym[]>;
  
  getLocker(id: string): Promise<Locker | undefined>;
  getLockersByGym(gymId: string): Promise<Locker[]>;
  getLockerByMember(memberId: string): Promise<Locker | undefined>;
  createLocker(locker: InsertLocker): Promise<Locker>;
  updateLocker(id: string, locker: Partial<InsertLocker>): Promise<Locker | undefined>;
  deleteLocker(id: string): Promise<boolean>;
  assignLocker(lockerId: string, memberId: string, pin: string): Promise<Locker | undefined>;
  releaseLocker(lockerId: string): Promise<Locker | undefined>;
  getLockersCount(): Promise<number>;
  getAvailableLockersCount(): Promise<number>;
  
  getAttendance(id: string): Promise<Attendance | undefined>;
  getAttendanceByMember(memberId: string): Promise<Attendance[]>;
  getAttendanceByGym(gymId: string): Promise<Attendance[]>;
  getAttendanceByDate(gymId: string, date: Date): Promise<Attendance[]>;
  createAttendance(attendance: InsertAttendance): Promise<Attendance>;
  updateAttendance(id: string, attendance: Partial<InsertAttendance>): Promise<Attendance | undefined>;
  getTodayAttendanceCount(gymId?: string): Promise<number>;
  
  getPayment(id: string): Promise<Payment | undefined>;
  getPaymentsByMember(memberId: string): Promise<Payment[]>;
  getAllPayments(): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment | undefined>;
  getMonthlyRevenue(): Promise<number>;
  
  getInvoice(id: string): Promise<Invoice | undefined>;
  getInvoicesByMember(memberId: string): Promise<Invoice[]>;
  getAllInvoices(): Promise<Invoice[]>;
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice | undefined>;
  
  getMessage(id: string): Promise<Message | undefined>;
  getMessagesBySender(senderId: string): Promise<Message[]>;
  getAllMessages(): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  
  getSessionNotesByCoach(coachId: string): Promise<SessionNote[]>;
  getSessionNotesByMember(memberId: string): Promise<SessionNote[]>;
  createSessionNote(note: InsertSessionNote): Promise<SessionNote>;
  updateSessionNote(id: string, note: Partial<InsertSessionNote>): Promise<SessionNote | undefined>;
  deleteSessionNote(id: string): Promise<boolean>;
  
  createAuditLog(log: InsertAuditLog): Promise<AuditLog>;
  getAuditLogsByUser(userId: string): Promise<AuditLog[]>;
  getRecentAuditLogs(limit: number): Promise<AuditLog[]>;
  
  getMembershipPlan(id: string): Promise<MembershipPlan | undefined>;
  getAllMembershipPlans(): Promise<MembershipPlan[]>;
  createMembershipPlan(plan: InsertMembershipPlan): Promise<MembershipPlan>;
  updateMembershipPlan(id: string, plan: Partial<InsertMembershipPlan>): Promise<MembershipPlan | undefined>;
  deleteMembershipPlan(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(users).orderBy(desc(users.createdAt));
  }

  async getGym(id: string): Promise<Gym | undefined> {
    const [gym] = await db.select().from(gyms).where(eq(gyms.id, id));
    return gym;
  }

  async getAllGyms(): Promise<Gym[]> {
    return db.select().from(gyms).orderBy(desc(gyms.createdAt));
  }

  async createGym(insertGym: InsertGym): Promise<Gym> {
    const [gym] = await db.insert(gyms).values(insertGym).returning();
    return gym;
  }

  async updateGym(id: string, updates: Partial<InsertGym>): Promise<Gym | undefined> {
    const [gym] = await db.update(gyms).set(updates).where(eq(gyms.id, id)).returning();
    return gym;
  }

  async deleteGym(id: string): Promise<boolean> {
    const result = await db.delete(gyms).where(eq(gyms.id, id));
    return true;
  }

  async getMember(id: string): Promise<Member | undefined> {
    const [member] = await db.select().from(members).where(eq(members.id, id));
    return member;
  }

  async getMemberByUserId(userId: string): Promise<Member | undefined> {
    const [member] = await db.select().from(members).where(eq(members.userId, userId));
    return member;
  }

  async getMembersByGym(gymId: string): Promise<Member[]> {
    return db.select().from(members).where(eq(members.gymId, gymId));
  }

  async getMembersByCoach(coachId: string): Promise<Member[]> {
    return db.select().from(members).where(eq(members.coachId, coachId));
  }

  async getAllMembers(): Promise<Member[]> {
    return db.select().from(members).orderBy(desc(members.createdAt));
  }

  async createMember(insertMember: InsertMember): Promise<Member> {
    const [member] = await db.insert(members).values(insertMember).returning();
    return member;
  }

  async updateMember(id: string, updates: Partial<InsertMember>): Promise<Member | undefined> {
    const [member] = await db.update(members).set(updates).where(eq(members.id, id)).returning();
    return member;
  }

  async deleteMember(id: string): Promise<boolean> {
    await db.delete(members).where(eq(members.id, id));
    return true;
  }

  async getMembersCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(members);
    return result?.count || 0;
  }

  async getActiveMembersCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(members).where(eq(members.membershipStatus, "active"));
    return result?.count || 0;
  }

  async getCoach(id: string): Promise<Coach | undefined> {
    const [coach] = await db.select().from(coaches).where(eq(coaches.id, id));
    return coach;
  }

  async getCoachByUserId(userId: string): Promise<Coach | undefined> {
    const [coach] = await db.select().from(coaches).where(eq(coaches.userId, userId));
    return coach;
  }

  async getAllCoaches(): Promise<Coach[]> {
    return db.select().from(coaches).orderBy(desc(coaches.createdAt));
  }

  async getCoachesByGym(gymId: string): Promise<Coach[]> {
    const coachGymsList = await db.select().from(coachGyms).where(eq(coachGyms.gymId, gymId));
    const coachIds = coachGymsList.map(cg => cg.coachId);
    if (coachIds.length === 0) return [];
    return db.select().from(coaches).where(sql`${coaches.id} = ANY(ARRAY[${sql.join(coachIds.map(id => sql`${id}`), sql`, `)}]::varchar[])`);
  }

  async createCoach(insertCoach: InsertCoach): Promise<Coach> {
    const [coach] = await db.insert(coaches).values(insertCoach).returning();
    return coach;
  }

  async updateCoach(id: string, updates: Partial<InsertCoach>): Promise<Coach | undefined> {
    const [coach] = await db.update(coaches).set(updates).where(eq(coaches.id, id)).returning();
    return coach;
  }

  async deleteCoach(id: string): Promise<boolean> {
    await db.delete(coaches).where(eq(coaches.id, id));
    return true;
  }

  async getCoachesCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(coaches);
    return result?.count || 0;
  }

  async assignCoachToGym(insertCoachGym: InsertCoachGym): Promise<CoachGym> {
    const [coachGym] = await db.insert(coachGyms).values(insertCoachGym).returning();
    return coachGym;
  }

  async removeCoachFromGym(coachId: string, gymId: string): Promise<boolean> {
    await db.delete(coachGyms).where(and(eq(coachGyms.coachId, coachId), eq(coachGyms.gymId, gymId)));
    return true;
  }

  async getCoachGyms(coachId: string): Promise<CoachGym[]> {
    return db.select().from(coachGyms).where(eq(coachGyms.coachId, coachId));
  }

  async getLocker(id: string): Promise<Locker | undefined> {
    const [locker] = await db.select().from(lockers).where(eq(lockers.id, id));
    return locker;
  }

  async getLockersByGym(gymId: string): Promise<Locker[]> {
    return db.select().from(lockers).where(eq(lockers.gymId, gymId));
  }

  async getLockerByMember(memberId: string): Promise<Locker | undefined> {
    const [locker] = await db.select().from(lockers).where(eq(lockers.memberId, memberId));
    return locker;
  }

  async createLocker(insertLocker: InsertLocker): Promise<Locker> {
    const [locker] = await db.insert(lockers).values(insertLocker).returning();
    return locker;
  }

  async updateLocker(id: string, updates: Partial<InsertLocker>): Promise<Locker | undefined> {
    const [locker] = await db.update(lockers).set(updates).where(eq(lockers.id, id)).returning();
    return locker;
  }

  async deleteLocker(id: string): Promise<boolean> {
    await db.delete(lockers).where(eq(lockers.id, id));
    return true;
  }

  async assignLocker(lockerId: string, memberId: string, pin: string): Promise<Locker | undefined> {
    const qrCode = `LOCKER-${lockerId}-${Date.now()}`;
    const [locker] = await db.update(lockers).set({
      memberId,
      pin,
      qrCode,
      status: "occupied",
      assignedAt: new Date()
    }).where(eq(lockers.id, lockerId)).returning();
    return locker;
  }

  async releaseLocker(lockerId: string): Promise<Locker | undefined> {
    const [locker] = await db.update(lockers).set({
      memberId: null,
      pin: null,
      qrCode: null,
      status: "available",
      assignedAt: null
    }).where(eq(lockers.id, lockerId)).returning();
    return locker;
  }

  async getLockersCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(lockers);
    return result?.count || 0;
  }

  async getAvailableLockersCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(lockers).where(eq(lockers.status, "available"));
    return result?.count || 0;
  }

  async getAttendance(id: string): Promise<Attendance | undefined> {
    const [record] = await db.select().from(attendance).where(eq(attendance.id, id));
    return record;
  }

  async getAttendanceByMember(memberId: string): Promise<Attendance[]> {
    return db.select().from(attendance).where(eq(attendance.memberId, memberId)).orderBy(desc(attendance.checkIn));
  }

  async getAttendanceByGym(gymId: string): Promise<Attendance[]> {
    return db.select().from(attendance).where(eq(attendance.gymId, gymId)).orderBy(desc(attendance.checkIn));
  }

  async getAttendanceByDate(gymId: string, date: Date): Promise<Attendance[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    return db.select().from(attendance).where(
      and(
        eq(attendance.gymId, gymId),
        gte(attendance.checkIn, startOfDay),
        lte(attendance.checkIn, endOfDay)
      )
    );
  }

  async createAttendance(insertAttendance: InsertAttendance): Promise<Attendance> {
    const [record] = await db.insert(attendance).values(insertAttendance).returning();
    return record;
  }

  async updateAttendance(id: string, updates: Partial<InsertAttendance>): Promise<Attendance | undefined> {
    const [record] = await db.update(attendance).set(updates).where(eq(attendance.id, id)).returning();
    return record;
  }

  async getTodayAttendanceCount(gymId?: string): Promise<number> {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    
    if (gymId) {
      const [result] = await db.select({ count: count() }).from(attendance).where(
        and(eq(attendance.gymId, gymId), gte(attendance.checkIn, startOfDay))
      );
      return result?.count || 0;
    }
    
    const [result] = await db.select({ count: count() }).from(attendance).where(gte(attendance.checkIn, startOfDay));
    return result?.count || 0;
  }

  async getPayment(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment;
  }

  async getPaymentsByMember(memberId: string): Promise<Payment[]> {
    return db.select().from(payments).where(eq(payments.memberId, memberId)).orderBy(desc(payments.createdAt));
  }

  async getAllPayments(): Promise<Payment[]> {
    return db.select().from(payments).orderBy(desc(payments.createdAt));
  }

  async createPayment(insertPayment: InsertPayment): Promise<Payment> {
    const [payment] = await db.insert(payments).values(insertPayment).returning();
    return payment;
  }

  async updatePayment(id: string, updates: Partial<InsertPayment>): Promise<Payment | undefined> {
    const [payment] = await db.update(payments).set(updates).where(eq(payments.id, id)).returning();
    return payment;
  }

  async getMonthlyRevenue(): Promise<number> {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const result = await db.select({ 
      total: sql<string>`COALESCE(SUM(${payments.amount}), 0)` 
    }).from(payments).where(
      and(
        eq(payments.status, "completed"),
        gte(payments.createdAt, startOfMonth)
      )
    );
    return parseFloat(result[0]?.total || "0");
  }

  async getInvoice(id: string): Promise<Invoice | undefined> {
    const [invoice] = await db.select().from(invoices).where(eq(invoices.id, id));
    return invoice;
  }

  async getInvoicesByMember(memberId: string): Promise<Invoice[]> {
    return db.select().from(invoices).where(eq(invoices.memberId, memberId)).orderBy(desc(invoices.createdAt));
  }

  async getAllInvoices(): Promise<Invoice[]> {
    return db.select().from(invoices).orderBy(desc(invoices.createdAt));
  }

  async createInvoice(insertInvoice: InsertInvoice): Promise<Invoice> {
    const [invoice] = await db.insert(invoices).values(insertInvoice).returning();
    return invoice;
  }

  async updateInvoice(id: string, updates: Partial<InsertInvoice>): Promise<Invoice | undefined> {
    const [invoice] = await db.update(invoices).set(updates).where(eq(invoices.id, id)).returning();
    return invoice;
  }

  async getMessage(id: string): Promise<Message | undefined> {
    const [message] = await db.select().from(messages).where(eq(messages.id, id));
    return message;
  }

  async getMessagesBySender(senderId: string): Promise<Message[]> {
    return db.select().from(messages).where(eq(messages.senderId, senderId)).orderBy(desc(messages.sentAt));
  }

  async getAllMessages(): Promise<Message[]> {
    return db.select().from(messages).orderBy(desc(messages.sentAt));
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  async getSessionNotesByCoach(coachId: string): Promise<SessionNote[]> {
    return db.select().from(sessionNotes).where(eq(sessionNotes.coachId, coachId)).orderBy(desc(sessionNotes.createdAt));
  }

  async getSessionNotesByMember(memberId: string): Promise<SessionNote[]> {
    return db.select().from(sessionNotes).where(eq(sessionNotes.memberId, memberId)).orderBy(desc(sessionNotes.createdAt));
  }

  async createSessionNote(insertNote: InsertSessionNote): Promise<SessionNote> {
    const [note] = await db.insert(sessionNotes).values(insertNote).returning();
    return note;
  }

  async updateSessionNote(id: string, updates: Partial<InsertSessionNote>): Promise<SessionNote | undefined> {
    const [note] = await db.update(sessionNotes).set(updates).where(eq(sessionNotes.id, id)).returning();
    return note;
  }

  async deleteSessionNote(id: string): Promise<boolean> {
    await db.delete(sessionNotes).where(eq(sessionNotes.id, id));
    return true;
  }

  async createAuditLog(insertLog: InsertAuditLog): Promise<AuditLog> {
    const [log] = await db.insert(auditLogs).values(insertLog).returning();
    return log;
  }

  async getAuditLogsByUser(userId: string): Promise<AuditLog[]> {
    return db.select().from(auditLogs).where(eq(auditLogs.userId, userId)).orderBy(desc(auditLogs.createdAt));
  }

  async getRecentAuditLogs(limit: number): Promise<AuditLog[]> {
    return db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(limit);
  }

  async getMembershipPlan(id: string): Promise<MembershipPlan | undefined> {
    const [plan] = await db.select().from(membershipPlans).where(eq(membershipPlans.id, id));
    return plan;
  }

  async getAllMembershipPlans(): Promise<MembershipPlan[]> {
    return db.select().from(membershipPlans);
  }

  async createMembershipPlan(insertPlan: InsertMembershipPlan): Promise<MembershipPlan> {
    const [plan] = await db.insert(membershipPlans).values(insertPlan).returning();
    return plan;
  }

  async updateMembershipPlan(id: string, updates: Partial<InsertMembershipPlan>): Promise<MembershipPlan | undefined> {
    const [plan] = await db.update(membershipPlans).set(updates).where(eq(membershipPlans.id, id)).returning();
    return plan;
  }

  async deleteMembershipPlan(id: string): Promise<boolean> {
    await db.delete(membershipPlans).where(eq(membershipPlans.id, id));
    return true;
  }
}

export const storage = new DatabaseStorage();
