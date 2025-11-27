import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { storage } from "./storage";
import { 
  loginSchema, signupSchema, insertGymSchema, insertMemberSchema,
  insertCoachSchema, insertLockerSchema, insertPaymentSchema,
  insertAttendanceSchema, insertMessageSchema, insertSessionNoteSchema,
  insertMembershipPlanSchema
} from "@shared/schema";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import MemoryStore from "memorystore";

const scryptAsync = promisify(scrypt);
const MemoryStoreSession = MemoryStore(session);

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePassword(password: string, stored: string): Promise<boolean> {
  const [hashedPassword, salt] = stored.split(".");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return timingSafeEqual(Buffer.from(hashedPassword, "hex"), buf);
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const user = req.user as any;
    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "nexus-gym-secret-key",
      resave: false,
      saveUninitialized: false,
      store: new MemoryStoreSession({
        checkPeriod: 86400000,
      }),
      cookie: {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
      },
    })
  );

  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(
      { usernameField: "email" },
      async (email, password, done) => {
        try {
          const user = await storage.getUserByEmail(email);
          if (!user) {
            return done(null, false, { message: "Invalid email or password" });
          }
          const isValid = await comparePassword(password, user.password);
          if (!isValid) {
            return done(null, false, { message: "Invalid email or password" });
          }
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user || null);
    } catch (err) {
      done(err);
    }
  });

  app.post("/api/auth/signup", async (req, res) => {
    try {
      const result = signupSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }

      const existingUser = await storage.getUserByEmail(result.data.email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const hashedPassword = await hashPassword(result.data.password);
      const { confirmPassword, ...userData } = result.data;
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Login failed after signup" });
        }
        const { password, ...userWithoutPassword } = user;
        return res.status(201).json(userWithoutPassword);
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Signup failed" });
    }
  });

  app.post("/api/auth/login", (req, res, next) => {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ message: result.error.errors[0].message });
    }

    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: "Authentication error" });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Invalid credentials" });
      }
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Login failed" });
        }
        const { password, ...userWithoutPassword } = user;
        return res.json(userWithoutPassword);
      });
    })(req, res, next);
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", (req, res) => {
    if (!req.user) {
      return res.json(null);
    }
    const { password, ...userWithoutPassword } = req.user as any;
    res.json(userWithoutPassword);
  });

  app.get("/api/users", requireRole("admin", "manager"), async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users.map(u => {
        const { password, ...user } = u;
        return user;
      }));
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/users/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const user = req.user as any;
      
      if (user.id !== id && user.role !== "admin") {
        return res.status(403).json({ message: "Forbidden" });
      }

      const updatedUser = await storage.updateUser(id, req.body);
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      const { password, ...userWithoutPassword } = updatedUser;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/gyms", requireAuth, async (req, res) => {
    try {
      const gyms = await storage.getAllGyms();
      res.json(gyms);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/gyms/:id", requireAuth, async (req, res) => {
    try {
      const gym = await storage.getGym(req.params.id);
      if (!gym) {
        return res.status(404).json({ message: "Gym not found" });
      }
      res.json(gym);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/gyms", requireRole("admin"), async (req, res) => {
    try {
      const result = insertGymSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const gym = await storage.createGym(result.data);
      res.status(201).json(gym);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/gyms/:id", requireRole("admin"), async (req, res) => {
    try {
      const gym = await storage.updateGym(req.params.id, req.body);
      if (!gym) {
        return res.status(404).json({ message: "Gym not found" });
      }
      res.json(gym);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/gyms/:id", requireRole("admin"), async (req, res) => {
    try {
      await storage.deleteGym(req.params.id);
      res.json({ message: "Gym deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/members", requireRole("admin", "manager", "coach"), async (req, res) => {
    try {
      const { gymId, coachId } = req.query;
      let members;
      if (gymId) {
        members = await storage.getMembersByGym(gymId as string);
      } else if (coachId) {
        members = await storage.getMembersByCoach(coachId as string);
      } else {
        members = await storage.getAllMembers();
      }
      res.json(members);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/members/me", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const member = await storage.getMemberByUserId(user.id);
      if (!member) {
        return res.status(404).json({ message: "Member profile not found" });
      }
      res.json(member);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/members/:id", requireAuth, async (req, res) => {
    try {
      const member = await storage.getMember(req.params.id);
      if (!member) {
        return res.status(404).json({ message: "Member not found" });
      }
      res.json(member);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/members", requireRole("admin", "manager"), async (req, res) => {
    try {
      const result = insertMemberSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const member = await storage.createMember(result.data);
      res.status(201).json(member);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/members/:id", requireAuth, async (req, res) => {
    try {
      const member = await storage.updateMember(req.params.id, req.body);
      if (!member) {
        return res.status(404).json({ message: "Member not found" });
      }
      res.json(member);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/members/:id", requireRole("admin"), async (req, res) => {
    try {
      await storage.deleteMember(req.params.id);
      res.json({ message: "Member deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/coaches", requireAuth, async (req, res) => {
    try {
      const { gymId } = req.query;
      let coaches;
      if (gymId) {
        coaches = await storage.getCoachesByGym(gymId as string);
      } else {
        coaches = await storage.getAllCoaches();
      }
      res.json(coaches);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/coaches/me", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const coach = await storage.getCoachByUserId(user.id);
      if (!coach) {
        return res.status(404).json({ message: "Coach profile not found" });
      }
      res.json(coach);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/coaches/:id", requireAuth, async (req, res) => {
    try {
      const coach = await storage.getCoach(req.params.id);
      if (!coach) {
        return res.status(404).json({ message: "Coach not found" });
      }
      res.json(coach);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/coaches", requireRole("admin"), async (req, res) => {
    try {
      const result = insertCoachSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const coach = await storage.createCoach(result.data);
      res.status(201).json(coach);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/coaches/:id", requireRole("admin", "coach"), async (req, res) => {
    try {
      const coach = await storage.updateCoach(req.params.id, req.body);
      if (!coach) {
        return res.status(404).json({ message: "Coach not found" });
      }
      res.json(coach);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/coaches/:id", requireRole("admin"), async (req, res) => {
    try {
      await storage.deleteCoach(req.params.id);
      res.json({ message: "Coach deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/coaches/:id/gyms", requireRole("admin"), async (req, res) => {
    try {
      const { gymId } = req.body;
      const coachGym = await storage.assignCoachToGym({ coachId: req.params.id, gymId });
      res.status(201).json(coachGym);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/coaches/:id/gyms/:gymId", requireRole("admin"), async (req, res) => {
    try {
      await storage.removeCoachFromGym(req.params.id, req.params.gymId);
      res.json({ message: "Coach removed from gym" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/lockers", requireAuth, async (req, res) => {
    try {
      const { gymId } = req.query;
      if (gymId) {
        const lockers = await storage.getLockersByGym(gymId as string);
        return res.json(lockers);
      }
      res.status(400).json({ message: "gymId required" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/lockers/me", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const member = await storage.getMemberByUserId(user.id);
      if (!member) {
        return res.status(404).json({ message: "Member not found" });
      }
      const locker = await storage.getLockerByMember(member.id);
      res.json(locker || null);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/lockers", requireRole("admin", "manager"), async (req, res) => {
    try {
      const result = insertLockerSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const locker = await storage.createLocker(result.data);
      res.status(201).json(locker);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/lockers/:id", requireRole("admin", "manager"), async (req, res) => {
    try {
      const locker = await storage.updateLocker(req.params.id, req.body);
      if (!locker) {
        return res.status(404).json({ message: "Locker not found" });
      }
      res.json(locker);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/lockers/:id/assign", requireRole("admin", "manager"), async (req, res) => {
    try {
      const { memberId, pin } = req.body;
      if (!memberId || !pin) {
        return res.status(400).json({ message: "memberId and pin required" });
      }
      const locker = await storage.assignLocker(req.params.id, memberId, pin);
      if (!locker) {
        return res.status(404).json({ message: "Locker not found" });
      }
      res.json(locker);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/lockers/:id/release", requireRole("admin", "manager"), async (req, res) => {
    try {
      const locker = await storage.releaseLocker(req.params.id);
      if (!locker) {
        return res.status(404).json({ message: "Locker not found" });
      }
      res.json(locker);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/lockers/:id", requireRole("admin"), async (req, res) => {
    try {
      await storage.deleteLocker(req.params.id);
      res.json({ message: "Locker deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/attendance", requireAuth, async (req, res) => {
    try {
      const { gymId, memberId, date } = req.query;
      if (memberId) {
        const records = await storage.getAttendanceByMember(memberId as string);
        return res.json(records);
      }
      if (gymId) {
        if (date) {
          const records = await storage.getAttendanceByDate(gymId as string, new Date(date as string));
          return res.json(records);
        }
        const records = await storage.getAttendanceByGym(gymId as string);
        return res.json(records);
      }
      res.status(400).json({ message: "gymId or memberId required" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/attendance", requireAuth, async (req, res) => {
    try {
      const result = insertAttendanceSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const user = req.user as any;
      const record = await storage.createAttendance({
        ...result.data,
        markedBy: user.id,
      });
      res.status(201).json(record);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/attendance/:id/checkout", requireAuth, async (req, res) => {
    try {
      const record = await storage.updateAttendance(req.params.id, {
        checkOut: new Date(),
      });
      if (!record) {
        return res.status(404).json({ message: "Attendance record not found" });
      }
      res.json(record);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/payments", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const { memberId } = req.query;
      
      if (user.role === "client") {
        const member = await storage.getMemberByUserId(user.id);
        if (!member) {
          return res.json([]);
        }
        const payments = await storage.getPaymentsByMember(member.id);
        return res.json(payments);
      }
      
      if (memberId) {
        const payments = await storage.getPaymentsByMember(memberId as string);
        return res.json(payments);
      }
      
      const payments = await storage.getAllPayments();
      res.json(payments);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/payments", requireAuth, async (req, res) => {
    try {
      const result = insertPaymentSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const payment = await storage.createPayment(result.data);
      res.status(201).json(payment);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/payments/:id", requireRole("admin", "manager"), async (req, res) => {
    try {
      const payment = await storage.updatePayment(req.params.id, req.body);
      if (!payment) {
        return res.status(404).json({ message: "Payment not found" });
      }
      res.json(payment);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/invoices", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const { memberId } = req.query;
      
      if (user.role === "client") {
        const member = await storage.getMemberByUserId(user.id);
        if (!member) {
          return res.json([]);
        }
        const invoices = await storage.getInvoicesByMember(member.id);
        return res.json(invoices);
      }
      
      if (memberId) {
        const invoices = await storage.getInvoicesByMember(memberId as string);
        return res.json(invoices);
      }
      
      const invoices = await storage.getAllInvoices();
      res.json(invoices);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/invoices", requireRole("admin", "manager"), async (req, res) => {
    try {
      const invoice = await storage.createInvoice(req.body);
      res.status(201).json(invoice);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/invoices/:id", requireRole("admin", "manager"), async (req, res) => {
    try {
      const invoice = await storage.updateInvoice(req.params.id, req.body);
      if (!invoice) {
        return res.status(404).json({ message: "Invoice not found" });
      }
      res.json(invoice);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/messages", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      if (user.role === "admin" || user.role === "manager") {
        const messages = await storage.getAllMessages();
        return res.json(messages);
      }
      const messages = await storage.getMessagesBySender(user.id);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/messages", requireRole("admin", "manager", "coach"), async (req, res) => {
    try {
      const result = insertMessageSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const user = req.user as any;
      const message = await storage.createMessage({
        ...result.data,
        senderId: user.id,
      });
      res.status(201).json(message);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/session-notes", requireAuth, async (req, res) => {
    try {
      const user = req.user as any;
      const { memberId, coachId } = req.query;
      
      if (coachId) {
        const notes = await storage.getSessionNotesByCoach(coachId as string);
        return res.json(notes);
      }
      
      if (memberId) {
        const notes = await storage.getSessionNotesByMember(memberId as string);
        return res.json(notes);
      }
      
      if (user.role === "coach") {
        const coach = await storage.getCoachByUserId(user.id);
        if (coach) {
          const notes = await storage.getSessionNotesByCoach(coach.id);
          return res.json(notes);
        }
      }
      
      res.json([]);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/session-notes", requireRole("coach"), async (req, res) => {
    try {
      const result = insertSessionNoteSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const note = await storage.createSessionNote(result.data);
      res.status(201).json(note);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/session-notes/:id", requireRole("coach"), async (req, res) => {
    try {
      const note = await storage.updateSessionNote(req.params.id, req.body);
      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }
      res.json(note);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/session-notes/:id", requireRole("coach"), async (req, res) => {
    try {
      await storage.deleteSessionNote(req.params.id);
      res.json({ message: "Note deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/membership-plans", async (req, res) => {
    try {
      const plans = await storage.getAllMembershipPlans();
      res.json(plans);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/membership-plans", requireRole("admin"), async (req, res) => {
    try {
      const result = insertMembershipPlanSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: result.error.errors[0].message });
      }
      const plan = await storage.createMembershipPlan(result.data);
      res.status(201).json(plan);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.patch("/api/membership-plans/:id", requireRole("admin"), async (req, res) => {
    try {
      const plan = await storage.updateMembershipPlan(req.params.id, req.body);
      if (!plan) {
        return res.status(404).json({ message: "Plan not found" });
      }
      res.json(plan);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/membership-plans/:id", requireRole("admin"), async (req, res) => {
    try {
      await storage.deleteMembershipPlan(req.params.id);
      res.json({ message: "Plan deleted" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/analytics/stats", requireRole("admin", "manager", "coach"), async (req, res) => {
    try {
      const [
        totalMembers,
        activeMembers,
        totalCoaches,
        totalLockers,
        availableLockers,
        todayAttendance,
        monthlyRevenue
      ] = await Promise.all([
        storage.getMembersCount(),
        storage.getActiveMembersCount(),
        storage.getCoachesCount(),
        storage.getLockersCount(),
        storage.getAvailableLockersCount(),
        storage.getTodayAttendanceCount(),
        storage.getMonthlyRevenue()
      ]);

      res.json({
        totalMembers,
        activeMembers,
        totalCoaches,
        totalLockers,
        availableLockers,
        todayAttendance,
        monthlyRevenue,
        memberGrowth: 12.5,
        revenueGrowth: 8.3,
        attendanceRate: totalMembers > 0 ? Math.round((todayAttendance / totalMembers) * 100) : 0,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/audit-logs", requireRole("admin"), async (req, res) => {
    try {
      const { userId, limit = 100 } = req.query;
      if (userId) {
        const logs = await storage.getAuditLogsByUser(userId as string);
        return res.json(logs);
      }
      const logs = await storage.getRecentAuditLogs(Number(limit));
      res.json(logs);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  return httpServer;
}
