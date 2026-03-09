"use client";

import { useState } from "react";
import {
  MdCheckCircle,
  MdCancel,
  MdEventAvailable,
  MdPerson,
  MdMedicalServices,
  MdAccessTime,
  MdPeople,
} from "react-icons/md";

const initialAppointments = [
  { id: 1, name: "محمد أحمد", doctor: "د. أحمد علي", date: "2026-02-01", time: "10:30 ص", status: "جديد" },
  { id: 2, name: "سارة محمود", doctor: "د. سارة يوسف", date: "2026-02-01", time: "11:00 ص", status: "مؤكد" },
  { id: 3, name: "أحمد حسن", doctor: "د. أحمد علي", date: "2026-02-01", time: "12:00 م", status: "جديد" },
  { id: 4, name: "منى علي", doctor: "د. سارة يوسف", date: "2026-02-02", time: "01:00 م", status: "مؤكد" },
  { id: 5, name: "يوسف خالد", doctor: "د. محمود عبد الله", date: "2026-02-02", time: "02:30 م", status: "جديد" },
  { id: 6, name: "نهى سمير", doctor: "د. أحمد علي", date: "2026-02-03", time: "10:00 ص", status: "مؤكد" },
  { id: 7, name: "عمر شريف", doctor: "د. محمود عبد الله", date: "2026-02-03", time: "11:30 ص", status: "جديد" },
  { id: 8, name: "ريم محمد", doctor: "د. سارة يوسف", date: "2026-02-03", time: "01:30 م", status: "مؤكد" },
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState(initialAppointments);

  const accept = (id) =>
    setAppointments(prev =>
      prev.map(a =>
        a.id === id ? { ...a, status: "مؤكد" } : a
      )
    );

  const reject = (id) =>
    setAppointments(prev =>
      prev.map(a =>
        a.id === id ? { ...a, status: "مرفوض" } : a
      )
    );

  const totalPatients = appointments.length;
  const newPatients = appointments.filter(a => a.status === "جديد").length;

  return (
    <div dir="rtl" className="font-[Cairo] text-gray-800 space-y-6">

      <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-blue-900">
        <MdEventAvailable size={28} />
        حجوزات الكشف
      </h1>

      {/* الإحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdPeople size={36} className="text-blue-700" />
          <div>
            <p className="text-gray-500">إجمالي المرضى</p>
            <p className="text-2xl font-bold">{totalPatients}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdPerson size={36} className="text-green-700" />
          <div>
            <p className="text-gray-500">حجوزات جديدة</p>
            <p className="text-2xl font-bold">{newPatients}</p>
          </div>
        </div>
      </div>

      {/* جدول الديسكتوب */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-white rounded-xl shadow">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-4 text-right">المريض</th>
              <th className="p-4 text-right">الطبيب</th>
              <th className="p-4 text-right">التاريخ</th>
              <th className="p-4 text-right">الساعة</th>
              <th className="p-4 text-right">الحالة</th>
              <th className="p-4 text-center">إجراء</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a) => (
              <tr key={a.id} className="border-b hover:bg-blue-50">
                <td className="p-4 font-semibold">{a.name}</td>
                <td className="p-4">{a.doctor}</td>
                <td className="p-4">{a.date}</td>
                <td className="p-4 flex items-center gap-1">
                  <MdAccessTime /> {a.time}
                </td>

                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold
                    ${a.status === "جديد"
                      ? "bg-yellow-100 text-yellow-800"
                      : a.status === "مؤكد"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"}`}>
                    {a.status}
                  </span>
                </td>

                <td className="p-3">
                  {a.status === "جديد" ? (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => accept(a.id)}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        قبول
                      </button>
                      <button
                        onClick={() => reject(a.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        رفض
                      </button>
                    </div>
                  ) : (
                    <span className="font-bold text-gray-600">تم الإجراء</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* كروت الموبايل */}
      <div className="md:hidden space-y-4">
        {appointments.map((a) => (
          <div key={a.id} className="bg-white rounded-xl shadow p-4 space-y-3">

            <div className="flex items-center gap-2 font-bold">
              <MdPerson /> {a.name}
            </div>

            <div className="flex items-center gap-2">
              <MdMedicalServices /> {a.doctor}
            </div>

            <div className="flex items-center gap-2">
              <MdAccessTime /> {a.date} — {a.time}
            </div>

            <span className={`inline-block w-fit px-3 py-1 rounded-full text-sm font-semibold
              ${a.status === "جديد"
                ? "bg-yellow-100 text-yellow-800"
                : a.status === "مؤكد"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"}`}>
              {a.status}
            </span>

            {a.status === "جديد" && (
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => accept(a.id)}
                  className="flex-1 flex items-center justify-center gap-1 bg-green-600 text-white py-2 rounded-lg"
                >
                  <MdCheckCircle /> قبول
                </button>
                <button
                  onClick={() => reject(a.id)}
                  className="flex-1 flex items-center justify-center gap-1 bg-red-600 text-white py-2 rounded-lg"
                >
                  <MdCancel /> رفض
                </button>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}
