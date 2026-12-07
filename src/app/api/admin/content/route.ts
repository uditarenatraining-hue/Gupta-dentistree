import { NextRequest, NextResponse } from "next/server";
import {
  readClinicDb,
  writeClinicDb,
  verifyAdminSessionToken,
} from "@/lib/storage";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("gd_admin_session")?.value;
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const db = await readClinicDb();
  return NextResponse.json({ ok: true, db });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("gd_admin_session")?.value;
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const db = await readClinicDb();

    if (body.settings && typeof body.settings === "object") {
      db.settings = { ...db.settings, ...body.settings };
    }
    if (Array.isArray(body.reviews)) {
      db.reviews = body.reviews;
    }
    if (body.appointmentStatus && body.appointmentId) {
      db.appointments = db.appointments.map((a) =>
        a.id === body.appointmentId ? { ...a, status: body.appointmentStatus } : a
      );
    }

    await writeClinicDb(db);
    return NextResponse.json({ ok: true, db });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to save settings" }, { status: 400 });
  }
}
