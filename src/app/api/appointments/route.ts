import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "node:crypto";
import {
  readClinicDb,
  writeClinicDb,
  sendClinicNotification,
  verifyAdminSessionToken,
} from "@/lib/storage";

const IndianMobileRegex = /^(?:\+91[\s-]?|0)?([6-9]\d{9})$/;

const AppointmentSchema = z.object({
  patientName: z.string().trim().min(2, "Please enter patient's full name").max(100),
  mobileNumber: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => IndianMobileRegex.test(v), {
      message: "Enter a valid 10-digit Indian mobile number (starting with 6–9)",
    }),
  email: z.string().trim().email("Enter a valid email address").max(160),
  preferredDate: z.string().trim().min(4, "Please choose a preferred date").max(30),
  preferredTime: z.string().trim().min(2, "Please choose a preferred time slot").max(40),
  message: z.string().trim().max(1000).optional().default(""),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy consent to proceed" }),
  }),
  website: z.string().optional().default(""),
  sourcePage: z.string().max(200).optional().default("/"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = AppointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot spam trap
    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam filter." },
        { status: 400 }
      );
    }

    const normalizedMobileMatch = parsed.data.mobileNumber.match(IndianMobileRegex);
    const normalizedMobile = normalizedMobileMatch ? `+91 ${normalizedMobileMatch[1]}` : parsed.data.mobileNumber;

    const db = await readClinicDb();
    const entry = {
      id: `apt_${crypto.randomBytes(6).toString("hex")}`,
      patientName: parsed.data.patientName,
      mobileNumber: normalizedMobile,
      email: parsed.data.email,
      preferredDate: parsed.data.preferredDate,
      preferredTime: parsed.data.preferredTime,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
      status: "New" as const,
      sourcePage: parsed.data.sourcePage,
    };

    db.appointments.unshift(entry);
    await writeClinicDb(db);

    await sendClinicNotification({
      type: "appointment",
      summary: {
        id: entry.id,
        patientName: entry.patientName,
        mobileNumber: entry.mobileNumber,
        email: entry.email,
        preferredDate: entry.preferredDate,
        preferredTime: entry.preferredTime,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        enquiryId: entry.id,
        message:
          "Thank you! Your appointment enquiry has been received by Gupta's Dentistree. Our clinic coordinator will call or WhatsApp you shortly to confirm your slot.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your enquiry due to a server issue. Please call +91 98286 25984 or message us on WhatsApp directly.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get("gd_admin_session")?.value;
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const db = await readClinicDb();
  return NextResponse.json({ ok: true, appointments: db.appointments });
}
