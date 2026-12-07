import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminDashboardClient } from "@/components/admin-dashboard-client";
import { Breadcrumbs } from "@/components/breadcrumbs";
import {
  isAdminPasswordConfigured,
  readClinicDb,
  verifyAdminSessionToken,
} from "@/lib/storage";

export const metadata: Metadata = {
  title: "Clinic Admin | Gupta's Dentistree",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("gd_admin_session")?.value;
  const authenticated = verifyAdminSessionToken(token);
  const passwordConfigured = isAdminPasswordConfigured();
  const db = authenticated ? await readClinicDb() : null;

  return (
    <section className="bg-[#FAF8F3] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <Breadcrumbs items={[{ label: "Clinic Admin" }]} />
        <h1 className="font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
          Clinic Administrator Portal
        </h1>
        <AdminDashboardClient
          initialAuthenticated={authenticated}
          passwordConfigured={passwordConfigured}
          initialDb={db}
        />
      </div>
    </section>
  );
}
