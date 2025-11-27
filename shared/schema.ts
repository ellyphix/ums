import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, decimal, pgEnum, date } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userRoleEnum = pgEnum("user_role", ["admin", "manager", "staff", "coach", "client"]);
export const membershipStatusEnum = pgEnum("membership_status", ["active", "expired", "pending", "cancelled"]);
export const lockerStatusEnum = pgEnum("locker_status", ["available", "occupied", "maintenance"]);
export const paymentStatusEnum = pgEnum("payment_status", ["completed", "pending", "failed", "refunded"]);
export const genderEnum = pgEnum("gender", ["male", "female", "other"]);

export const gyms = pgTable("gyms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  address: text("address").notNull(),
  phone: text("phone"),
  email: text("email"),
  capacity: integer("capacity").default(100),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone"),
  role: userRoleEnum("role").notNull().default("client"),
  avatarUrl: text("avatar_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const members = pgTable("members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  gymId: varchar("gym_id").notNull().references(() => gyms.id),
  coachId: varchar("coach_id").references(() => coaches.id),
  gender: genderEnum("gender"),
  dateOfBirth: date("date_of_birth"),
  address: text("address"),
  emergencyContact: text("emergency_contact"),
  membershipPlan: text("membership_plan").notNull(),
  membershipStatus: membershipStatusEnum("membership_status").default("pending"),
  membershipStart: date("membership_start"),
  membershipEnd: date("membership_end"),
  goals: text("goals"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const coaches = pgTable("coaches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  specialties: text("specialties").array(),
  bio: text("bio"),
  certifications: text("certifications"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const coachGyms = pgTable("coach_gyms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  coachId: varchar("coach_id").notNull().references(() => coaches.id),
  gymId: varchar("gym_id").notNull().references(() => gyms.id),
});

export const lockers = pgTable("lockers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  gymId: varchar("gym_id").notNull().references(() => gyms.id),
  lockerNumber: text("locker_number").notNull(),
  status: lockerStatusEnum("status").default("available"),
  memberId: varchar("member_id").references(() => members.id),
  pin: text("pin"),
  qrCode: text("qr_code"),
  assignedAt: timestamp("assigned_at"),
});

export const attendance = pgTable("attendance", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memberId: varchar("member_id").notNull().references(() => members.id),
  gymId: varchar("gym_id").notNull().references(() => gyms.id),
  checkIn: timestamp("check_in").defaultNow(),
  checkOut: timestamp("check_out"),
  markedBy: varchar("marked_by").references(() => users.id),
});

export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memberId: varchar("member_id").notNull().references(() => members.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").default("KES"),
  status: paymentStatusEnum("status").default("pending"),
  paymentMethod: text("payment_method"),
  transactionRef: text("transaction_ref"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const invoices = pgTable("invoices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  memberId: varchar("member_id").notNull().references(() => members.id),
  paymentId: varchar("payment_id").references(() => payments.id),
  invoiceNumber: text("invoice_number").notNull().unique(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  dueDate: date("due_date"),
  paidAt: timestamp("paid_at"),
  pdfUrl: text("pdf_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").notNull().references(() => users.id),
  recipientType: text("recipient_type").notNull(),
  recipientFilter: text("recipient_filter"),
  channel: text("channel").notNull(),
  subject: text("subject"),
  content: text("content").notNull(),
  sentAt: timestamp("sent_at").defaultNow(),
  status: text("status").default("sent"),
});

export const sessionNotes = pgTable("session_notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  coachId: varchar("coach_id").notNull().references(() => coaches.id),
  memberId: varchar("member_id").notNull().references(() => members.id),
  note: text("note").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const auditLogs = pgTable("audit_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: varchar("entity_id"),
  details: text("details"),
  ipAddress: text("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const membershipPlans = pgTable("membership_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  duration: integer("duration").notNull(),
  durationUnit: text("duration_unit").default("months"),
  features: text("features").array(),
  isActive: boolean("is_active").default(true),
});

export const gymsRelations = relations(gyms, ({ many }) => ({
  members: many(members),
  lockers: many(lockers),
  coachGyms: many(coachGyms),
  attendance: many(attendance),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  member: one(members, { fields: [users.id], references: [members.userId] }),
  coach: one(coaches, { fields: [users.id], references: [coaches.userId] }),
  auditLogs: many(auditLogs),
  messages: many(messages),
}));

export const membersRelations = relations(members, ({ one, many }) => ({
  user: one(users, { fields: [members.userId], references: [users.id] }),
  gym: one(gyms, { fields: [members.gymId], references: [gyms.id] }),
  coach: one(coaches, { fields: [members.coachId], references: [coaches.id] }),
  locker: one(lockers),
  attendance: many(attendance),
  payments: many(payments),
  invoices: many(invoices),
  sessionNotes: many(sessionNotes),
}));

export const coachesRelations = relations(coaches, ({ one, many }) => ({
  user: one(users, { fields: [coaches.userId], references: [users.id] }),
  coachGyms: many(coachGyms),
  members: many(members),
  sessionNotes: many(sessionNotes),
}));

export const coachGymsRelations = relations(coachGyms, ({ one }) => ({
  coach: one(coaches, { fields: [coachGyms.coachId], references: [coaches.id] }),
  gym: one(gyms, { fields: [coachGyms.gymId], references: [gyms.id] }),
}));

export const lockersRelations = relations(lockers, ({ one }) => ({
  gym: one(gyms, { fields: [lockers.gymId], references: [gyms.id] }),
  member: one(members, { fields: [lockers.memberId], references: [members.id] }),
}));

export const attendanceRelations = relations(attendance, ({ one }) => ({
  member: one(members, { fields: [attendance.memberId], references: [members.id] }),
  gym: one(gyms, { fields: [attendance.gymId], references: [gyms.id] }),
  markedByUser: one(users, { fields: [attendance.markedBy], references: [users.id] }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  member: one(members, { fields: [payments.memberId], references: [members.id] }),
}));

export const invoicesRelations = relations(invoices, ({ one }) => ({
  member: one(members, { fields: [invoices.memberId], references: [members.id] }),
  payment: one(payments, { fields: [invoices.paymentId], references: [payments.id] }),
}));

export const sessionNotesRelations = relations(sessionNotes, ({ one }) => ({
  coach: one(coaches, { fields: [sessionNotes.coachId], references: [coaches.id] }),
  member: one(members, { fields: [sessionNotes.memberId], references: [members.id] }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, { fields: [auditLogs.userId], references: [users.id] }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  sender: one(users, { fields: [messages.senderId], references: [users.id] }),
}));

export const insertGymSchema = createInsertSchema(gyms).omit({ id: true, createdAt: true });
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertMemberSchema = createInsertSchema(members).omit({ id: true, createdAt: true });
export const insertCoachSchema = createInsertSchema(coaches).omit({ id: true, createdAt: true });
export const insertCoachGymSchema = createInsertSchema(coachGyms).omit({ id: true });
export const insertLockerSchema = createInsertSchema(lockers).omit({ id: true });
export const insertAttendanceSchema = createInsertSchema(attendance).omit({ id: true });
export const insertPaymentSchema = createInsertSchema(payments).omit({ id: true, createdAt: true });
export const insertInvoiceSchema = createInsertSchema(invoices).omit({ id: true, createdAt: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, sentAt: true });
export const insertSessionNoteSchema = createInsertSchema(sessionNotes).omit({ id: true, createdAt: true });
export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({ id: true, createdAt: true });
export const insertMembershipPlanSchema = createInsertSchema(membershipPlans).omit({ id: true });

export type Gym = typeof gyms.$inferSelect;
export type InsertGym = z.infer<typeof insertGymSchema>;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Member = typeof members.$inferSelect;
export type InsertMember = z.infer<typeof insertMemberSchema>;
export type Coach = typeof coaches.$inferSelect;
export type InsertCoach = z.infer<typeof insertCoachSchema>;
export type CoachGym = typeof coachGyms.$inferSelect;
export type InsertCoachGym = z.infer<typeof insertCoachGymSchema>;
export type Locker = typeof lockers.$inferSelect;
export type InsertLocker = z.infer<typeof insertLockerSchema>;
export type Attendance = typeof attendance.$inferSelect;
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;
export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = z.infer<typeof insertInvoiceSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type SessionNote = typeof sessionNotes.$inferSelect;
export type InsertSessionNote = z.infer<typeof insertSessionNoteSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type MembershipPlan = typeof membershipPlans.$inferSelect;
export type InsertMembershipPlan = z.infer<typeof insertMembershipPlanSchema>;

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const signupSchema = insertUserSchema.extend({
  confirmPassword: z.string().min(6),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
