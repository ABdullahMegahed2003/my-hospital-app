"use client";

import { useState } from "react";
import { FaFlask, FaCalendarAlt, FaClock } from "react-icons/fa";

const labTests = [
  "تحليل دم شامل",
  "سكر صائم",
  "سكر فاطر",
  "وظائف كبد",
  "وظائف كلى",
  "تحليل بول",
  "تحليل براز",
  "تحليل فيتامين D",
  "تحليل هرمونات",
];

const availableTimes = [
  "08:00",
  "09:30",
  "11:00",
  "13:00",
  "15:00",
  "17:00",
];

export default function LabPage() {
  const [test, setTest] = useState("");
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
    <div className="min-h-screen bg-green-50 py-20 font-[Cairo] text-green-900">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">
        {/* العنوان */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <FaFlask className="text-green-600 text-3xl" />
          <h1 className="text-3xl font-bold">حجز تحليل</h1>
        </div>

        {/* نوع التحليل */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            نوع التحليل
          </label>
          <select
            value={test}
            onChange={(e) => setTest(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-green-400"
          >
            <option value="">اختر التحليل</option>
            {labTests.map((t) => (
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
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-green-400"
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
                      ? "bg-green-600 text-white"
                      : "bg-green-50 hover:bg-green-100"
                  }`}
              >
                {formatTo12Hour(t)}
              </button>
            ))}
          </div>
        </div>

        {/* زر الحجز */}
        <button
          disabled={!test || !date || !time}
          className="w-full py-3 rounded-xl bg-green-600 text-white font-bold text-lg
                     hover:bg-green-700 transition
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          تأكيد حجز التحليل
        </button>
      </div>
    </div>
  );
}
