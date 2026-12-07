import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "node:crypto";
import { readClinicDb, writeClinicDb, sendClinicNotification } from "@/lib/storage";

const IndianMobileRegex = /^(?:\+91[\s-]?|0)?([6-9]\d{9})$/;

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  mobileNumber: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => IndianMobileRegex.test(v), {
      message: "Enter a valid 10-digit Indian mobile number",
    }),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Please enter a subject").max(140),
  message: z.string().trim().min(5, "Please enter your message").max(1500),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept privacy consent" }),
  }),
  website: z.string().optional().default(""),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: false, error: "Rejected." }, { status: 400 });
    }

    const db = await readClinicDb();
    const entry = {
      id: `cnt_${crypto.randomBytes(6).toString("hex")}`,
      name: parsed.data.name,
      mobileNumber: parsed.data.mobileNumber,
      email: parsed.data.email || "",
      subject: parsed.data.subject,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
    };

    db.contacts.unshift(entry);
    await writeClinicDb(db);

    await sendClinicNotification({
      type: "contact",
      summary: {
        id: entry.id,
        name: entry.name,
        mobileNumber: entry.mobileNumber,
        subject: entry.subject,
      },
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you for contacting Gupta's Dentistree. We will respond shortly.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not send message right now. Please call +91 98286 25984." },
      { status: 500 }
    );
  }
}
