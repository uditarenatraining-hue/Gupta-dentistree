"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Lock, LogOut, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import type { ClinicDatabase } from "@/lib/storage";
import type { PatientReview } from "@/data/reviews";

export function AdminDashboardClient({
  initialAuthenticated,
  passwordConfigured,
  initialDb,
}: {
  initialAuthenticated: boolean;
  passwordConfigured: boolean;
  initialDb: ClinicDatabase | null;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [db, setDb] = useState<ClinicDatabase | null>(initialDb);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewDate, setNewReviewDate] = useState("");
  const [newReviewTreatment, setNewReviewTreatment] = useState("");
  const [newReviewContent, setNewReviewContent] = useState("");

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      setAuthError(json.error || "Login failed");
      return;
    }
    const contentRes = await fetch("/api/admin/content");
    const contentJson = await contentRes.json();
    if (contentRes.ok && contentJson.ok) {
      setDb(contentJson.db);
      setAuthenticated(true);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setDb(null);
  }

  async function saveSettings(e: FormEvent) {
    e.preventDefault();
    if (!db) return;
    setSaveMessage(null);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings: db.settings }),
    });
    const json = await res.json();
    if (res.ok && json.ok) {
      setDb(json.db);
      setSaveMessage("Clinic settings saved.");
    }
  }

  async function updateAppointmentStatus(id: string, status: string) {
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ appointmentId: id, appointmentStatus: status }),
    });
    const json = await res.json();
    if (res.ok && json.ok) setDb(json.db);
  }

  async function addVerifiedReview(e: FormEvent) {
    e.preventDefault();
    if (!db) return;
    const item: PatientReview = {
      id: `rev_${Date.now()}`,
      patientName: newReviewName,
      rating: newReviewRating,
      date: newReviewDate || new Date().toISOString().split("T")[0],
      treatment: newReviewTreatment || undefined,
      content: newReviewContent,
      source: "Google",
      verified: true,
    };
    const updated = [item, ...db.reviews];
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviews: updated }),
    });
    const json = await res.json();
    if (res.ok && json.ok) {
      setDb(json.db);
      setNewReviewName("");
      setNewReviewDate("");
      setNewReviewTreatment("");
      setNewReviewContent("");
    }
  }

  async function deleteReview(id: string) {
    if (!db) return;
    const updated = db.reviews.filter((r) => r.id !== id);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reviews: updated }),
    });
    const json = await res.json();
    if (res.ok && json.ok) setDb(json.db);
  }

  if (!authenticated || !db) {
    return (
      <Card className="mx-auto max-w-md p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[#123B40]">
          <Lock className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
          <h2 className="font-serif text-2xl font-semibold">Clinic Admin Login</h2>
        </div>

        {!passwordConfigured && (
          <div className="mt-4 rounded-xl border border-[#E5C57B] bg-[#FEF7E6] p-3.5 text-xs text-[#7A5412]">
            Set <code>ADMIN_PASSWORD</code> (at least 8 characters) and <code>ADMIN_SESSION_SECRET</code> in your <code>.env.local</code> environment file to enable login.
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="admin-pass">Administrator Password</Label>
            <Input
              id="admin-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {authError && <p className="text-xs text-red-700">{authError}</p>}
          <Button type="submit" className="w-full" disabled={!passwordConfigured}>
            Sign In
          </Button>
        </form>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#123B40]">
            Clinic Operations &amp; Content Panel
          </h2>
          <p className="text-sm text-[#526168]">
            Manage appointment enquiries, clinic placeholders, Google reviews, and contact details.
          </p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign Out
        </Button>
      </div>

      {/* Appointment Enquiries */}
      <Card className="p-6">
        <h3 className="font-serif text-xl font-semibold text-[#123B40]">
          Appointment Enquiries ({db.appointments.length})
        </h3>
        {db.appointments.length === 0 ? (
          <p className="mt-3 text-sm text-[#526168]">No appointment enquiries submitted yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#DCE5E2] text-xs text-[#526168]">
                  <th className="py-2 pr-4">Patient</th>
                  <th className="py-2 pr-4">Mobile</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Date &amp; Slot</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {db.appointments.map((apt) => (
                  <tr key={apt.id} className="border-b border-[#E9F2EF]">
                    <td className="py-3 pr-4 font-medium text-[#123B40]">{apt.patientName}</td>
                    <td className="py-3 pr-4">{apt.mobileNumber}</td>
                    <td className="py-3 pr-4">{apt.email || apt.treatmentRequired || "—"}</td>
                    <td className="py-3 pr-4 text-xs">
                      {apt.preferredDate} · {apt.preferredTime}
                    </td>
                    <td className="py-3">
                      <select
                        value={apt.status}
                        onChange={(e) => updateAppointmentStatus(apt.id, e.target.value)}
                        aria-label={`Status for ${apt.patientName}`}
                        className="rounded-md border border-[#CBD8D4] bg-white px-2 py-1 text-xs"
                      >
                        <option value="New">New</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Clinic Settings & Placeholders */}
      <Card className="p-6">
        <h3 className="font-serif text-xl font-semibold text-[#123B40]">
          Clinic Contact, Hours &amp; Verified Indicators
        </h3>
        {saveMessage && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#E9F2EF] p-3 text-xs text-[#123B40]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {saveMessage}
          </div>
        )}
        <form onSubmit={saveSettings} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="adm-phone">Phone Display</Label>
            <Input
              id="adm-phone"
              value={db.settings.phoneDisplay}
              onChange={(e) =>
                setDb({ ...db, settings: { ...db.settings, phoneDisplay: e.target.value } })
              }
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="adm-email">Clinic Email</Label>
            <Input
              id="adm-email"
              value={db.settings.email}
              onChange={(e) =>
                setDb({ ...db, settings: { ...db.settings, email: e.target.value } })
              }
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="adm-rating">Verified Google Rating Label</Label>
            <Input
              id="adm-rating"
              value={db.settings.verifiedRatingLabel}
              onChange={(e) =>
                setDb({
                  ...db,
                  settings: { ...db.settings, verifiedRatingLabel: e.target.value },
                })
              }
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="adm-patients">Verified Patients Label</Label>
            <Input
              id="adm-patients"
              value={db.settings.patientsTreatedLabel}
              onChange={(e) =>
                setDb({
                  ...db,
                  settings: { ...db.settings, patientsTreatedLabel: e.target.value },
                })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit">Save Settings</Button>
          </div>
        </form>
      </Card>

      {/* Verified Google Reviews Manager */}
      <Card className="p-6 space-y-5">
        <h3 className="font-serif text-xl font-semibold text-[#123B40]">
          Verified Google Reviews ({db.reviews.length})
        </h3>
        <form onSubmit={addVerifiedReview} className="grid gap-3 sm:grid-cols-2">
          <Input
            placeholder="Patient Name (public on Google)"
            value={newReviewName}
            onChange={(e) => setNewReviewName(e.target.value)}
            required
          />
          <Input
            placeholder="Review Date (e.g. Oct 2026)"
            value={newReviewDate}
            onChange={(e) => setNewReviewDate(e.target.value)}
            required
          />
          <Input
            placeholder="Treatment (optional)"
            value={newReviewTreatment}
            onChange={(e) => setNewReviewTreatment(e.target.value)}
          />
          <Input
            type="number"
            min={1}
            max={5}
            value={newReviewRating}
            onChange={(e) => setNewReviewRating(Number(e.target.value))}
          />
          <div className="sm:col-span-2">
            <Textarea
              placeholder="Exact Google review quote..."
              value={newReviewContent}
              onChange={(e) => setNewReviewContent(e.target.value)}
              required
            />
          </div>
          <div>
            <Button type="submit" size="sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Verified Google Review
            </Button>
          </div>
        </form>

        {db.reviews.length > 0 && (
          <ul className="space-y-2">
            {db.reviews.map((rev) => (
              <li
                key={rev.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-[#DCE5E2] p-3 text-sm"
              >
                <div>
                  <p className="font-medium text-[#123B40]">
                    {rev.patientName} ({rev.rating}/5 · {rev.date})
                  </p>
                  <p className="text-xs text-[#526168] mt-1">{rev.content}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteReview(rev.id)}
                  aria-label="Remove review"
                  className="text-red-700 hover:text-red-900 p-1 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
