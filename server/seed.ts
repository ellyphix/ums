import { db } from "./db";
import { users, members, coaches, coachGyms, gyms, membershipPlans } from "@shared/schema";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function seed() {
  try {
    console.log("Starting database seeding...");

    // Create a default gym
    const [gym] = await db
      .insert(gyms)
      .values({
        name: "Nexus Fitness Hub",
        address: "123 Main Street, Nairobi",
        phone: "+254 712 345 678",
        email: "info@nexusfitness.com",
        capacity: 200,
        isActive: true,
      })
      .returning();
    console.log("✓ Created gym:", gym.name);

    // Create membership plans
    const [basicPlan] = await db
      .insert(membershipPlans)
      .values({
        name: "Basic",
        description: "Basic gym access",
        price: "2999.00",
        duration: 1,
        durationUnit: "months",
        features: ["Gym access", "Locker"],
        isActive: true,
      })
      .returning();
    console.log("✓ Created membership plan:", basicPlan.name);

    // Admin profile
    const adminPassword = await hashPassword("admin123");
    const [adminUser] = await db
      .insert(users)
      .values({
        email: "admin@nexusgym.com",
        password: adminPassword,
        firstName: "Admin",
        lastName: "User",
        phone: "+254 700 000 001",
        role: "admin",
        isActive: true,
      })
      .returning();
    console.log("✓ Created admin user:", adminUser.email);

    // Coach profile
    const coachPassword = await hashPassword("coach123");
    const [coachUser] = await db
      .insert(users)
      .values({
        email: "coach@nexusgym.com",
        password: coachPassword,
        firstName: "John",
        lastName: "Coach",
        phone: "+254 700 000 002",
        role: "coach",
        isActive: true,
      })
      .returning();
    console.log("✓ Created coach user:", coachUser.email);

    // Add coach profile details
    const [coach] = await db
      .insert(coaches)
      .values({
        userId: coachUser.id,
        specialties: ["CrossFit", "Strength Training", "HIIT"],
        bio: "Certified fitness coach with 5+ years of experience",
        certifications: "ACE, NASM",
        isActive: true,
      })
      .returning();
    console.log("✓ Created coach profile");

    // Assign coach to gym
    await db
      .insert(coachGyms)
      .values({
        coachId: coach.id,
        gymId: gym.id,
      });
    console.log("✓ Assigned coach to gym");

    // Client profile
    const clientPassword = await hashPassword("client123");
    const [clientUser] = await db
      .insert(users)
      .values({
        email: "client@nexusgym.com",
        password: clientPassword,
        firstName: "Jane",
        lastName: "Member",
        phone: "+254 700 000 003",
        role: "client",
        isActive: true,
      })
      .returning();
    console.log("✓ Created client user:", clientUser.email);

    // Add member profile details
    const [member] = await db
      .insert(members)
      .values({
        userId: clientUser.id,
        gymId: gym.id,
        coachId: coach.id,
        gender: "female",
        dateOfBirth: "1995-05-15",
        address: "456 Fitness Ave, Nairobi",
        emergencyContact: "+254 700 000 099",
        membershipPlan: basicPlan.id,
        membershipStatus: "active",
        membershipStart: new Date().toISOString().split("T")[0],
        membershipEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        goals: "Build strength and improve cardio",
      })
      .returning();
    console.log("✓ Created member profile");

    console.log("\n✅ Database seeding completed!");
    console.log("\nLogin credentials:");
    console.log("Admin: admin@nexusgym.com / admin123");
    console.log("Coach: coach@nexusgym.com / coach123");
    console.log("Client: client@nexusgym.com / client123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
