"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  AlertCircle,
  MessageSquare,
  RefreshCw,
  LogOut,
  ExternalLink,
  ShieldCheck,
  FileText
} from "lucide-react";
import { Booking, BookingStatus } from "@/types";
import { formatPrice, formatDuration } from "@/lib/utils";
import { BUSINESS_CONFIG } from "@/lib/data";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);
  const [password, setPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [activeNoteBookingId, setActiveNoteBookingId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState<string>("");

  // Check persisted session on mount so page refreshes don't log you out
  useEffect(() => {
    const saved = typeof window !== "undefined" ? sessionStorage.getItem("sandali_admin_auth") : null;
    if (saved === "true") {
      setIsAuthenticated(true);
      fetchBookings();
    }
    setIsCheckingAuth(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "sandali2026" || password === "admin") {
      setIsAuthenticated(true);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("sandali_admin_auth", "true");
      }
      setLoginError(null);
      fetchBookings();
    } else {
      setLoginError("Invalid manager passcode. Default development access code: sandali2026");
    }
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("sandali_admin_auth");
    }
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/bookings");
      const data = await res.json();
      if (data.success && data.bookings) {
        setBookings(data.bookings);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: BookingStatus) => {
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveNotes = async (id: string) => {
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: bookings.find((b) => b.id === id)?.status, notes: noteText }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, admin_notes: noteText } : b))
        );
        setActiveNoteBookingId(null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === "all" || b.status === statusFilter;
    const matchesSearch =
      b.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.booking_reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.customer_phone.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const confirmedCount = bookings.filter((b) => b.status === "confirmed").length;
  const completedCount = bookings.filter((b) => b.status === "completed").length;

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-[#132a1e] flex items-center justify-center p-4">
        <div className="text-[#dfb969] text-sm font-medium animate-pulse">
          Opening Staff Portal...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#132a1e] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 sm:p-10 max-w-md w-full shadow-2xl border border-stone-200">
          <div className="text-center mb-8">
            <span className="font-serif text-3xl font-bold text-[#132a1e]">
              Sandali
            </span>
            <p className="text-xs uppercase tracking-[0.2em] text-[#c09443] font-semibold mt-1">
              Staff & Admin Portal
            </p>
            <p className="text-xs text-stone-500 mt-3">
              Enter your authorized staff credentials to manage appointment reservations.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 mb-6 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase font-semibold tracking-wider text-stone-600 mb-1">
                Manager Passcode
              </label>
              <input
                type="password"
                required
                placeholder="Enter passcode"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#132a1e] text-sm text-stone-900"
              />
              <p className="text-[11px] text-stone-400 mt-1">
                (Default: <code className="bg-stone-100 px-1 py-0.5 rounded">sandali2026</code>)
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-sm font-semibold py-3.5 rounded-xl transition-colors shadow-md"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-stone-100 text-center">
            <Link href="/" className="text-xs text-stone-500 hover:text-stone-800">
              ← Return to public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Admin Header */}
      <header className="bg-[#132a1e] text-white py-4 px-4 sm:px-8 border-b border-[#1e3f2d] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide">
              Sandali
            </span>
            <span className="text-[10px] uppercase tracking-widest bg-[#c09443] text-[#132a1e] font-bold px-2 py-0.5 rounded">
              Manager
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={fetchBookings}
              className="inline-flex items-center gap-1.5 text-stone-300 hover:text-white"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 text-stone-300 hover:text-white"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 text-red-300 hover:text-red-200"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs uppercase font-semibold tracking-wider text-amber-700">
                Pending Requests
              </span>
              <p className="font-mono text-3xl font-bold text-stone-900 mt-1">
                {pendingCount}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs uppercase font-semibold tracking-wider text-emerald-700">
                Confirmed Bookings
              </span>
              <p className="font-mono text-3xl font-bold text-stone-900 mt-1">
                {confirmedCount}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs uppercase font-semibold tracking-wider text-stone-500">
                Completed
              </span>
              <p className="font-mono text-3xl font-bold text-stone-900 mt-1">
                {completedCount}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search ref, guest, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-stone-300 rounded-xl text-xs focus:ring-2 focus:ring-[#132a1e] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {["all", "pending", "confirmed", "completed", "cancelled"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                  statusFilter === st
                    ? "bg-[#132a1e] text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Bookings Table / List */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
            <h2 className="font-serif font-bold text-lg text-[#132a1e]">
              Appointments ({filteredBookings.length})
            </h2>
            <span className="text-xs text-stone-400">Timezone: Asia/Colombo</span>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="p-12 text-center text-stone-400 text-sm">
              No appointments matching the selected filters.
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {filteredBookings.map((b) => {
                const waCustomerUrl = `https://wa.me/${b.customer_phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  `Hello ${b.customer_name}, this is Sandali Ayurvedic Wellness Centre regarding your booking ${b.booking_reference}.`
                )}`;

                return (
                  <div key={b.id} className="p-6 hover:bg-stone-50/70 transition-colors space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold bg-[#f4ede4] text-[#132a1e] px-2.5 py-1 rounded-md">
                            {b.booking_reference}
                          </span>
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                              b.status === "confirmed"
                                ? "bg-emerald-100 text-emerald-800"
                                : b.status === "pending"
                                ? "bg-amber-100 text-amber-800"
                                : b.status === "completed"
                                ? "bg-stone-100 text-stone-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {b.status}
                          </span>
                          <span className="text-xs text-stone-400">
                            Booked: {new Date(b.created_at).toLocaleDateString()}
                          </span>
                        </div>

                        <h3 className="font-serif font-bold text-base text-stone-900 mt-2">
                          {b.treatment?.name || "Ayurvedic Treatment"}
                        </h3>
                      </div>

                      {/* Status Action Buttons */}
                      <div className="flex items-center gap-2">
                        {b.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleStatusChange(b.id, "confirmed")}
                              className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>Confirm</span>
                            </button>
                            <button
                              onClick={() => handleStatusChange(b.id, "rejected")}
                              className="inline-flex items-center gap-1 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Reject</span>
                            </button>
                          </>
                        )}

                        {b.status === "confirmed" && (
                          <>
                            <button
                              onClick={() => handleStatusChange(b.id, "completed")}
                              className="inline-flex items-center gap-1 bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors"
                            >
                              <span>Mark Done</span>
                            </button>
                            <button
                              onClick={() => handleStatusChange(b.id, "cancelled")}
                              className="text-stone-400 hover:text-red-600 text-xs px-2 py-1"
                            >
                              Cancel
                            </button>
                          </>
                        )}

                        <a
                          href={waCustomerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#25D366] hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200 text-xs font-medium"
                          title="Message customer on WhatsApp"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>

                    {/* Booking Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-stone-50/80 p-3.5 rounded-xl border border-stone-200/60">
                      <div>
                        <span className="text-stone-400 block font-medium">Date & Time</span>
                        <span className="text-stone-800 font-semibold">
                          {b.appointment_date} at {b.start_time} - {b.end_time}
                        </span>
                      </div>

                      <div>
                        <span className="text-stone-400 block font-medium">Guest Details</span>
                        <span className="text-stone-800 font-semibold block">
                          {b.customer_name}
                        </span>
                        <span className="text-stone-500">{b.customer_phone}</span>
                      </div>

                      <div>
                        <span className="text-stone-400 block font-medium">Guest Request</span>
                        <span className="text-stone-600 italic">
                          {b.special_requests || "None provided"}
                        </span>
                      </div>
                    </div>

                    {/* Admin Notes Section */}
                    <div className="text-xs">
                      {activeNoteBookingId === b.id ? (
                        <div className="flex gap-2 mt-2">
                          <input
                            type="text"
                            placeholder="Add internal notes (e.g. preferred therapist, tea request)..."
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            className="flex-1 px-3 py-1.5 border border-stone-300 rounded-lg text-xs"
                          />
                          <button
                            onClick={() => handleSaveNotes(b.id)}
                            className="bg-[#132a1e] text-white px-3 py-1 rounded-lg font-medium"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setActiveNoteBookingId(null)}
                            className="text-stone-400 hover:text-stone-700 px-2"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-stone-500">
                          <FileText className="w-3.5 h-3.5" />
                          <span>
                            <strong>Staff Notes:</strong> {b.admin_notes || "No notes"}
                          </span>
                          <button
                            onClick={() => {
                              setActiveNoteBookingId(b.id);
                              setNoteText(b.admin_notes || "");
                            }}
                            className="text-[#5e7a57] hover:underline ml-2"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
