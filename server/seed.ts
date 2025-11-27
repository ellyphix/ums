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

    const [gym] = await db.insert(gyms).values({
      name: "Nexus Fitness Hub",
      address: "123 Main Street, Nairobi",
      phone: "+254 712 345 678",
      email: "info@nexusfitness.com",
      capacity: 200,
      isActive: true,
    }).returning();
    console.log("✓ Created gym:", gym.name);

    const [basicPlan] = await db.insert(membershipPlans).values({
      name: "Basic",
      description: "Basic gym access",
      price: "2999.00",
      duration: 1,
      durationUnit: "months",
      features: ["Gym access", "Locker"],
      isActive: true,
    }).returning();
    console.log("✓ Created membership plan:", basicPlan.name);

    console.log("\n📋 Creating Admin Accounts:");
    for (let i = 1; i <= 3; i++) {
      const pwd = await hashPassword("admin123");
      await db.insert(users).values({
        email: `admin${i}@nexusgym.com`,
        password: pwd,
        firstName: "Admin",
        lastName: `User ${i}`,
        phone: `+254 700 000 00${i}`,
        role: "admin",
        isActive: true,
      });
      console.log(`  ✓ admin${i}@nexusgym.com / admin123`);
    }

    console.log("\n📋 Creating Coach Accounts:");
    const coachNames = ["John Coach", "Sarah Trainer", "Mike Fitness"];
    const coachSpecs = [
      ["CrossFit", "Strength Training"],
      ["Yoga", "Pilates", "Flexibility"],
      ["HIIT", "Cardio", "Weight Loss"],
    ];

    for (let i = 1; i <= 3; i++) {
      const pwd = await hashPassword("coach123");
      const [coachUser] = await db.insert(users).values({
        email: `coach${i}@nexusgym.com`,
        password: pwd,
        firstName: coachNames[i - 1].split(" ")[0],
        lastName: coachNames[i - 1].split(" ")[1],
        phone: `+254 700 100 00${i}`,
        role: "coach",
        isActive: true,
      }).returning();

      const [coachProfile] = await db.insert(coaches).values({
        userId: coachUser.id,
        specialties: coachSpecs[i - 1],
        bio: `Certified fitness coach with ${3 + i} years of experience`,
        certifications: "ACE, NASM",
        isActive: true,
      }).returning();

      await db.insert(coachGyms).values({
        coachId: coachProfile.id,
        gymId: gym.id,
      });

      console.log(`  ✓ coach${i}@nexusgym.com / coach123`);
    }

    console.log("\n📋 Creating Client Accounts:");
    const clientNames = [
      { first: "Jane", last: "Member" },
      { first: "Alex", last: "Fitness" },
      { first: "Maria", last: "Health" },
    ];
    const genders = ["female", "male", "female"];
    const goals = [
      "Build strength and improve cardio",
      "Lose weight and gain muscle",
      "Improve flexibility and wellness",
    ];

    const allCoaches = await db.select().from(coaches);

    for (let i = 1; i <= 3; i++) {
      const pwd = await hashPassword("client123");
      const [clientUser] = await db.insert(users).values({
        email: `client${i}@nexusgym.com`,
        password: pwd,
        firstName: clientNames[i - 1].first,
        lastName: clientNames[i - 1].last,
        phone: `+254 700 200 00${i}`,
        role: "client",
        isActive: true,
      }).returning();

      await db.insert(members).values({
        userId: clientUser.id,
        gymId: gym.id,
        coachId: allCoaches[i - 1].id,
        gender: genders[i - 1] as any,
        dateOfBirth: `199${i}-05-15`,
        address: `${456 + i * 10} Fitness Ave, Nairobi`,
        emergencyContact: `+254 700 900 00${i}`,
        membershipPlan: basicPlan.id,
        membershipStatus: "active",
        membershipStart: new Date().toISOString().split("T")[0],
        membershipEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        goals: goals[i - 1],
      });

      console.log(`  ✓ client${i}@nexusgym.com / client123`);
    }

    console.log("\n✅ Database seeding completed!");
    console.log("\n🔐 Admin Accounts:");
    console.log("  • admin1@nexusgym.com / admin123");
    console.log("  • admin2@nexusgym.com / admin123");
    console.log("  • admin3@nexusgym.com / admin123");
    console.log("\n🔐 Coach Accounts:");
    console.log("  • coach1@nexusgym.com / coach123");
    console.log("  • coach2@nexusgym.com / coach123");
    console.log("  • coach3@nexusgym.com / coach123");
    console.log("\n🔐 Client Accounts:");
    console.log("  • client1@nexusgym.com / client123");
    console.log("  • client2@nexusgym.com / client123");
    console.log("  • client3@nexusgym.com / client123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

seed();
