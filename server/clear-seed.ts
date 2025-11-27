import { db } from "./db";
import { members, coaches, coachGyms, users, gyms, membershipPlans, auditLogs, messages, sessionNotes, lockers, attendance, payments, invoices } from "@shared/schema";

async function clearAndSeed() {
  try {
    console.log("Clearing existing data...");
    await db.delete(invoices);
    await db.delete(payments);
    await db.delete(attendance);
    await db.delete(lockers);
    await db.delete(sessionNotes);
    await db.delete(messages);
    await db.delete(auditLogs);
    await db.delete(members);
    await db.delete(coachGyms);
    await db.delete(coaches);
    await db.delete(users);
    await db.delete(gyms);
    await db.delete(membershipPlans);
    console.log("✓ All data cleared");
  } catch (error) {
    console.error("Clear failed:", error);
  }
}

clearAndSeed().then(() => process.exit(0));
