"use client";

import { useState } from "react";
import { FaXRay, FaCalendarAlt, FaClock } from "react-icons/fa";

const radiologyTypes = [
  "أشعة عادية",
  "أشعة مقطعية (CT)",
  "رنين مغناطيسي (MRI)",
  "موجات صوتية",
  "دوبلر",
];

const availableTimes = [
  "09:00",
  "10:30",
  "12:00",
  "14:00",
  "16:00",
  "18:00",
];

export default function RadiologyPage() {
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const formatTo12Hour = (time: string) => {
    const [hour, minute] = time.split(":").map(Number);
    const isPM = hour >= 12;
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minute.toString().padStart(2, "0")} ${
      isPM ? "PM" : "AM"
    }`;
  };

  return (
    <div className="min-h-screen bg-blue-50 py-20 font-[Cairo] text-blue-800">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">
        {/* العنوان */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <FaXRay className="text-blue-600 text-3xl" />
          <h1 className="text-3xl font-bold">حجز الأشعة</h1>
        </div>

        {/* نوع الأشعة */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            نوع الأشعة
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-400"
          >
            <option value="">اختر نوع الأشعة</option>
            {radiologyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* التاريخ */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold flex items-center gap-2">
            <FaCalendarAlt /> تاريخ الحجز
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* الوقت */}
        <div className="mb-8">
          <label className="block mb-2 font-semibold flex items-center gap-2">
            <FaClock /> الوقت المتاح
          </label>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {availableTimes.map((t) => (
              <button
                key={t}
                onClick={() => setTime(t)}
                className={`py-2 rounded-xl border font-semibold transition
                  ${
                    time === t
                      ? "bg-blue-600 text-white"
                      : "bg-blue-50 hover:bg-blue-100"
                  }`}
              >
                {formatTo12Hour(t)}
              </button>
            ))}
          </div>
        </div>

        {/* زر الحجز */}
        <button
          disabled={!type || !date || !time}
          className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-lg
                     hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          تأكيد حجز الأشعة
        </button>
      </div>
    </div>
  );
}
