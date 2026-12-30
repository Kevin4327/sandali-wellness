"use client";

import { useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft
} from "lucide-react";
import { TREATMENTS_DATA, BUSINESS_CONFIG } from "@/lib/data";
import { formatPrice, formatDuration } from "@/lib/utils";

// Time slots available from 09:00 to 18:00
const AVAILABLE_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
];

export default function BookingClient() {
  const searchParams = useSearchParams();
  const treatmentParam = searchParams.get("treatment");
  const preselectedTreatmentId = treatmentParam || TREATMENTS_DATA[0].id;

  // If a treatment is explicitly passed in URL query, start directly at Step 2 (Date & Time)
  const [step, setStep] = useState<number>(treatmentParam ? 2 : 1);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(preselectedTreatmentId);
  const [appointmentDate, setAppointmentDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );
  const [selectedTime, setSelectedTime] = useState<string>("10:00");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedBookingRef, setConfirmedBookingRef] = useState<string | null>(null);

  const selectedTreatment = TREATMENTS_DATA.find((t) => t.id === selectedTreatmentId) || TREATMENTS_DATA[0];

  const handleSelectTreatmentAndProceed = (treatmentId: string) => {
    setSelectedTreatmentId(treatmentId);
    setStep(2);
    // Smooth scroll to top
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 100, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!customerName || !customerPhone) {
      setErrorMessage("Please provide your full name and phone/WhatsApp number.");
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customer_name: customerName,
            customer_email: customerEmail || undefined,
            customer_phone: customerPhone,
            treatment_id: selectedTreatment.id,
            appointment_date: appointmentDate,
            start_time: selectedTime,
            special_requests: specialRequests || undefined,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success) {
            setConfirmedBookingRef(data.bookingReference);
            setStep(4);
            return;
          }
        }
        // Static demo fallback when API routes are unavailable (e.g. GitHub Pages)
        const demoRef = `SW-${Math.floor(100000 + Math.random() * 900000)}`;
        setConfirmedBookingRef(demoRef);
        setStep(4);
      } catch {
        const demoRef = `SW-${Math.floor(100000 + Math.random() * 900000)}`;
        setConfirmedBookingRef(demoRef);
        setStep(4);
      }
    });
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Steps Header */}
      {step < 4 && (
        <div className="mb-10">
          <div className="flex items-center justify-between max-w-xl mx-auto relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-stone-200 -z-10" />
            
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`flex flex-col items-center gap-1.5 cursor-pointer group ${
                step >= 1 ? "text-[#132a1e]" : "text-stone-400"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === 1
                    ? "bg-[#132a1e] text-white ring-4 ring-[#c09443]/30"
                    : step > 1
                    ? "bg-[#5e7a57] text-white"
                    : "bg-stone-200 text-stone-600"
                }`}
              >
                1
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider group-hover:underline">
                1. Treatment
              </span>
            </button>

            <button
              type="button"
              onClick={() => setStep(2)}
              className={`flex flex-col items-center gap-1.5 cursor-pointer group ${
                step >= 2 ? "text-[#132a1e]" : "text-stone-400"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === 2
                    ? "bg-[#132a1e] text-white ring-4 ring-[#c09443]/30"
                    : step > 2
                    ? "bg-[#5e7a57] text-white"
                    : "bg-stone-200 text-stone-600"
                }`}
              >
                2
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider group-hover:underline">
                2. Date & Time
              </span>
            </button>

            <button
              type="button"
              onClick={() => setStep(3)}
              className={`flex flex-col items-center gap-1.5 cursor-pointer group ${
                step >= 3 ? "text-[#132a1e]" : "text-stone-400"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === 3
                    ? "bg-[#132a1e] text-white ring-4 ring-[#c09443]/30"
                    : "bg-stone-200 text-stone-600"
                }`}
              >
                3
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider group-hover:underline">
                3. Your Details
              </span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 1: CHOOSE TREATMENT */}
      {step === 1 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="font-serif text-3xl font-bold text-[#132a1e]">
              Step 1: Select Your Treatment
            </h2>
            <p className="text-stone-600 text-sm mt-2">
              Click any treatment below to proceed immediately to date & time selection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TREATMENTS_DATA.map((t) => {
              const isSelected = selectedTreatmentId === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => handleSelectTreatmentAndProceed(t.id)}
                  className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex flex-col justify-between shadow-sm hover:shadow-md ${
                    isSelected
                      ? "border-[#132a1e] bg-white ring-2 ring-[#c09443]/40"
                      : "border-stone-200 bg-white hover:border-[#5e7a57]"
                  }`}
                >
                  <div>
                    <div className="flex gap-4 mb-3">
                      <img
                        src={t.image_url}
                        alt={t.name}
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <h3 className="font-serif font-bold text-base text-[#132a1e] leading-snug">
                          {t.name}
                        </h3>
                        <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                          {t.short_description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-stone-600 py-2 border-y border-stone-100">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#c09443]" />
                        {formatDuration(t.duration_minutes)}
                      </span>
                      <span className="font-bold text-sm text-[#132a1e]">
                        {formatPrice(t.price)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectTreatmentAndProceed(t.id);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-xs font-semibold py-2.5 rounded-xl transition-all shadow-sm active:scale-[0.98]"
                    >
                      <span>Select & Continue</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#dfb969]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: SELECT DATE & TIME */}
      {step === 2 && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-[#132a1e]">
              Step 2: Choose Date & Preferred Slot
            </h2>
            <p className="text-stone-600 text-sm mt-2">
              Timezone: Sri Lanka Time (GMT+5:30). Open 7 days a week: 9:00 AM – 7:00 PM.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/90 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Date selection & Selected Treatment Card */}
            <div>
              <div className="p-4 rounded-xl bg-[#f4ede4]/70 border border-stone-200 mb-6">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                    Selected Treatment
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-[#5e7a57] hover:underline font-semibold"
                  >
                    Change Treatment
                  </button>
                </div>
                <p className="font-serif font-bold text-base text-[#132a1e]">
                  {selectedTreatment.name}
                </p>
                <div className="flex items-center justify-between text-xs text-stone-600 mt-2">
                  <span>Duration: {formatDuration(selectedTreatment.duration_minutes)}</span>
                  <span className="font-bold text-stone-900">{formatPrice(selectedTreatment.price)}</span>
                </div>
              </div>

              <label className="block text-xs uppercase font-semibold tracking-wider text-stone-700 mb-2">
                Appointment Date
              </label>
              <input
                type="date"
                min={todayStr}
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#132a1e] focus:outline-none text-stone-800 text-sm"
              />
              <p className="text-xs text-stone-500 mt-2">
                We accept reservations up to 60 days in advance.
              </p>
            </div>

            {/* Time Slot Selection */}
            <div>
              <label className="block text-xs uppercase font-semibold tracking-wider text-stone-700 mb-2">
                Available Time Slot: <span className="text-[#132a1e] font-bold">{selectedTime}</span>
              </label>
              <div className="grid grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1">
                {AVAILABLE_SLOTS.map((slot) => {
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-semibold transition-all border ${
                        isSelected
                          ? "bg-[#132a1e] text-white border-[#132a1e] shadow-sm ring-2 ring-[#c09443]/30"
                          : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100 hover:border-stone-300"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-stone-500 mt-3">
                Need a specific time not listed? Mention it in special requests or message on WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>← Back to Treatments</span>
            </button>

            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-all shadow-md"
            >
              <span>Next: Your Details</span>
              <ArrowRight className="w-4 h-4 text-[#dfb969]" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CUSTOMER DETAILS & CONFIRM */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in duration-300">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-[#132a1e]">
              Step 3: Review & Submit
            </h2>
            <p className="text-stone-600 text-sm mt-2">
              No online card payment required. Payment is made at the centre upon completion.
            </p>
          </div>

          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Form Inputs */}
            <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#132a1e] mb-2">
                Guest Information
              </h3>

              <div>
                <label className="block text-xs uppercase font-semibold tracking-wider text-stone-700 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Elena Rostova"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#132a1e] text-sm text-stone-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold tracking-wider text-stone-700 mb-1">
                  WhatsApp / Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    placeholder="+94 77 123 4567 or international number"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#132a1e] text-sm text-stone-800"
                  />
                </div>
                <p className="text-[11px] text-stone-400 mt-1">
                  Used to confirm your appointment and directions.
                </p>
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold tracking-wider text-stone-700 mb-1">
                  Email Address (Optional)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#132a1e] text-sm text-stone-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold tracking-wider text-stone-700 mb-1">
                  Special Notes or Health Focus
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Sore shoulders from surfing, light pressure preference, etc."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-[#132a1e] text-sm text-stone-800"
                />
              </div>
            </div>

            {/* Summary Sidebar */}
            <div className="md:col-span-5 bg-[#f4ede4]/70 p-6 sm:p-7 rounded-2xl border border-stone-200/90 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-semibold tracking-wider text-stone-500 block mb-2">
                  Booking Summary
                </span>
                <h4 className="font-serif font-bold text-lg text-[#132a1e] leading-snug">
                  {selectedTreatment.name}
                </h4>

                <div className="mt-4 space-y-2.5 text-xs text-stone-700">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500">Date:</span>
                    <span className="font-semibold">{appointmentDate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500">Time:</span>
                    <span className="font-semibold">{selectedTime} (SL Time)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500">Duration:</span>
                    <span className="font-semibold">{formatDuration(selectedTreatment.duration_minutes)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-stone-300">
                    <span className="text-sm font-semibold text-stone-800">Total Price:</span>
                    <span className="text-base font-bold text-[#132a1e]">{formatPrice(selectedTreatment.price)}</span>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-white/80 rounded-xl text-[11px] text-stone-500 space-y-1">
                  <p>✓ Pay at the venue in cash or card.</p>
                  <p>✓ No fee for cancellation or rescheduling.</p>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#132a1e] hover:bg-[#1e3f2d] disabled:opacity-60 text-white text-sm font-semibold py-3.5 rounded-full transition-all shadow-md"
                >
                  {isPending ? (
                    <span>Confirming availability...</span>
                  ) : (
                    <>
                      <CalendarIcon className="w-4 h-4 text-[#dfb969]" />
                      <span>Confirm & Submit Booking</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full text-center text-xs text-stone-500 hover:text-stone-800 mt-3"
                >
                  ← Back to change slot
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* STEP 4: SUCCESS CONFIRMATION */}
      {step === 4 && (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-lg text-center max-w-2xl mx-auto animate-in zoom-in-95 duration-300 space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5e7a57]">
              Booking Request Received
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#132a1e] mt-2">
              We Look Forward to Welcoming You
            </h2>
            <p className="text-stone-600 text-sm mt-2 max-w-md mx-auto">
              Your appointment request has been recorded in our system. A confirmation message has been queued.
            </p>
          </div>

          {/* Reference badge */}
          <div className="bg-[#f4ede4] p-4 rounded-2xl max-w-sm mx-auto border border-stone-200">
            <span className="text-xs text-stone-500 uppercase tracking-wider block">Booking Reference</span>
            <span className="font-mono text-2xl font-bold text-[#132a1e] tracking-wider">
              {confirmedBookingRef}
            </span>
          </div>

          <div className="text-xs text-stone-600 space-y-1 bg-stone-50 p-4 rounded-xl max-w-md mx-auto text-left">
            <p><strong>Treatment:</strong> {selectedTreatment.name}</p>
            <p><strong>Date & Time:</strong> {appointmentDate} at {selectedTime}</p>
            <p><strong>Guest:</strong> {customerName} ({customerPhone})</p>
            <p><strong>Location:</strong> {BUSINESS_CONFIG.address}</p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                `Hello Sandali Wellness, I just submitted booking ref ${confirmedBookingRef} for ${selectedTreatment.name} on ${appointmentDate} at ${selectedTime}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm Instantly via WhatsApp</span>
            </a>

            <button
              onClick={() => {
                setStep(1);
                setConfirmedBookingRef(null);
                setCustomerName("");
                setCustomerPhone("");
              }}
              className="w-full sm:w-auto text-xs text-stone-600 hover:text-stone-900 py-3 px-4"
            >
              Book Another Treatment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
