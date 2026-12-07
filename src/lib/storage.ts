import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { VERIFIED_REVIEWS, type PatientReview } from "@/data/reviews";

export interface AppointmentEnquiry {
  id: string;
  patientName: string;
  mobileNumber: string;
  email?: string;
  treatmentRequired?: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  createdAt: string;
  status: "New" | "Confirmed" | "Completed" | "Cancelled";
  sourcePage?: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  mobileNumber: string;
  email?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface AdminEditableSettings {
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  addressFull: string;
  landmarkNote: string;
  morningHours: string;
  eveningHours: string;
  sundayNote: string;
  googleBusinessProfileUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  verifiedRatingLabel: string;
  patientsTreatedLabel: string;
  doctorRegNumbers: Record<string, string>;
}

export interface ClinicDatabase {
  appointments: AppointmentEnquiry[];
  contacts: ContactEnquiry[];
  reviews: PatientReview[];
  settings: AdminEditableSettings;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "clinic-db.json");

function defaultDb(): ClinicDatabase {
  return {
    appointments: [],
    contacts: [],
    reviews: VERIFIED_REVIEWS,
    settings: {
      phoneDisplay: CLINIC_CONFIG.contact.phoneDisplay,
      whatsappNumber: CLINIC_CONFIG.contact.whatsappNumber,
      email: CLINIC_CONFIG.contact.email,
      addressFull: CLINIC_CONFIG.address.full,
      landmarkNote: CLINIC_CONFIG.address.landmark,
      morningHours: CLINIC_CONFIG.hours[0].morning,
      eveningHours: CLINIC_CONFIG.hours[0].evening,
      sundayNote: CLINIC_CONFIG.hours[1].notes || "By Appointment",
      googleBusinessProfileUrl: CLINIC_CONFIG.maps.googleBusinessProfileUrl,
      facebookUrl: CLINIC_CONFIG.social.facebook,
      instagramUrl: CLINIC_CONFIG.social.instagram,
      verifiedRatingLabel: "Verify on Google",
      patientsTreatedLabel: "Thousands+",
      doctorRegNumbers: Object.fromEntries(
        DOCTORS.map((d) => [d.slug, d.registrationNumber])
      ),
    },
  };
}

export async function readClinicDb(): Promise<ClinicDatabase> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<ClinicDatabase>;
    const base = defaultDb();
    return {
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : base.appointments,
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : base.contacts,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : base.reviews,
      settings: { ...base.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return defaultDb();
  }
}

export async function writeClinicDb(db: ClinicDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

export async function sendClinicNotification(payload: {
  type: "appointment" | "contact";
  summary: Record<string, string>;
}): Promise<{ delivered: boolean; channel: string }> {
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinic: CLINIC_CONFIG.name,
          ...payload,
          timestamp: new Date().toISOString(),
        }),
      });
      return { delivered: res.ok, channel: "webhook" };
    } catch {
      return { delivered: false, channel: "webhook" };
    }
  }
  return { delivered: true, channel: "local-database" };
}

function getAdminSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "dev-only-change-in-production-guptas-dentistree";
}

export function isAdminPasswordConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length >= 8);
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.trim().length < 8) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 8;
  const payload = `${exp}`;
  const sig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [expStr, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(expStr)
    .digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
