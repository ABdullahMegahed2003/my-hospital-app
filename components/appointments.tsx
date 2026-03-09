"use client";

import { useState } from "react";
import { FaClock } from "react-icons/fa";

const doctors = [
  { id: 1, name: "د. أحمد علي", specialty: "باطنة" },
  { id: 2, name: "د. محمد حسن", specialty: "عظام" },
  { id: 3, name: "د. سارة يوسف", specialty: "أطفال" },
  { id: 4, name: "د. محمود عبد الله", specialty: "نساء وتوليد" },
];

const days = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
const specialties = ["باطنة", "عظام", "أطفال", "نساء وتوليد"];

const schedules = [
  { id: 1, doctorId: 1, day: "السبت", time: "10:00" },
  { id: 2, doctorId: 1, day: "السبت", time: "12:00" },
  { id: 3, doctorId: 1, day: "السبت", time: "14:00" },
  { id: 4, doctorId: 1, day: "الاثنين", time: "12:00" },
  { id: 5, doctorId: 2, day: "الأحد", time: "11:00" },
  { id: 6, doctorId: 2, day: "الأحد", time: "13:00" },
  { id: 7, doctorId: 2, day: "الثلاثاء", time: "12:00" },
  { id: 8, doctorId: 3, day: "الثلاثاء", time: "09:00" },
  { id: 9, doctorId: 3, day: "الثلاثاء", time: "12:00" },
  { id: 10, doctorId: 3, day: "الخميس", time: "11:00" },
  { id: 11, doctorId: 4, day: "الأربعاء", time: "10:00" },
  { id: 12, doctorId: 4, day: "الأربعاء", time: "12:00" },
  { id: 13, doctorId: 4, day: "الأربعاء", time: "15:00" },
];

export default function AppointmentsPage() {
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [search, setSearch] = useState("");

  const getDoctor = (id: number) =>
    doctors.find((d) => d.id === id);

  const formatTo12Hour = (time: string) => {
    const [hour, minute] = time.split(":").map(Number);
    const isPM = hour >= 12;
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minute.toString().padStart(2, "0")} ${
      isPM ? "PM" : "AM"
    }`;
  };

  const filteredSchedules = schedules.filter((s) => {
    const doc = getDoctor(s.doctorId);
    return (
      (selectedDay === "" || s.day === selectedDay) &&
      (selectedSpecialty === "" ||
        doc?.specialty === selectedSpecialty) &&
      (search === "" || doc?.name.includes(search))
    );
  });

  return (
    <div className="min-h-screen bg-blue-50 py-16 font-[Cairo] text-blue-700 overflow-x-hidden">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-3xl font-bold text-center mb-10">
          جدول المواعيد
        </h2>

        {/* الفلاتر */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block mb-1 font-semibold">
              اختر اليوم
            </label>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400"
            >
              <option value="">كل الأيام</option>
              {days.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold">
              اختر التخصص
            </label>
            <select
              value={selectedSpecialty}
              onChange={(e) =>
                setSelectedSpecialty(e.target.value)
              }
              className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400"
            >
              <option value="">كل التخصصات</option>
              {specialties.map((sp) => (
                <option key={sp} value={sp}>
                  {sp}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold">
              بحث عن طبيب
            </label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="اكتب اسم الطبيب"
              className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        {/* ===== Desktop Table ===== */}
        <div className="hidden md:block">
          <table className="w-full border rounded-xl overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-right">الطبيب</th>
                <th className="p-3 text-right">التخصص</th>
                <th className="p-3 text-right">اليوم</th>
                <th className="p-3 text-right">الوقت</th>
                <th className="p-3 text-center">حجز</th>
              </tr>
            </thead>
            <tbody>
              {filteredSchedules.map((s) => {
                const doc = getDoctor(s.doctorId);
                return (
                  <tr
                    key={s.id}
                    className="border-b hover:bg-blue-50"
                  >
                    <td className="p-3">{doc?.name}</td>
                    <td className="p-3">
                      {doc?.specialty}
                    </td>
                    <td className="p-3">{s.day}</td>
                    <td className="p-3 flex items-center gap-2">
                      <FaClock />
                      {formatTo12Hour(s.time)}
                    </td>
                    <td className="p-3 text-center">
                      <button className="px-4 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                        حجز
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ===== Mobile Cards ===== */}
        <div className="md:hidden space-y-4">
          {filteredSchedules.map((s) => {
            const doc = getDoctor(s.doctorId);
            return (
              <div
                key={s.id}
                className="border rounded-xl p-4 bg-blue-50 shadow-sm"
              >
                <p>
                  <span className="font-bold">الطبيب:</span>{" "}
                  {doc?.name}
                </p>
                <p>
                  <span className="font-bold">
                    التخصص:
                  </span>{" "}
                  {doc?.specialty}
                </p>
                <p>
                  <span className="font-bold">اليوم:</span>{" "}
                  {s.day}
                </p>
                <p className="flex items-center gap-2 mt-1">
                  <FaClock />
                  {formatTo12Hour(s.time)}
                </p>
                <button className="mt-4 w-full py-2 rounded-lg bg-blue-600 text-white">
                  حجز
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
