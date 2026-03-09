"use client";

import { useState } from "react";
import { MdPerson, MdMedicalServices, MdEventAvailable } from "react-icons/md";

type Appointment = {
  id: number;
  patient: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  status: string;
};

// بيانات تجريبية للمريض
const appointmentsData: Appointment[] = [
  {
    id: 1,
    patient: "محمد أحمد",
    doctor: "د. أحمد علي",
    specialty: "باطنة",
    date: "2026-02-01",
    time: "10:30 ص",
    status: "معلق",
  },
  {
    id: 2,
    patient: "محمد أحمد",
    doctor: "د. سارة يوسف",
    specialty: "أطفال",
    date: "2026-02-03",
    time: "12:00 م",
    status: "مؤكد",
  },
  {
    id: 3,
    patient: "محمد أحمد",
    doctor: "د. محمود عبد الله",
    specialty: "عظام",
    date: "2026-02-05",
    time: "02:30 م",
    status: "ملغى",
  },
];

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(appointmentsData);

  // دالة تغيير حالة الموعد
  const changeStatus = (id: number, newStatus: string) => {
    setAppointments((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: newStatus } : app
      )
    );
  };

  // تحديد لون الحالة
  const statusColor = (status: string) => {
    switch (status) {
      case "معلق":
        return "bg-gray-200 text-gray-800";
      case "مؤكد":
        return "bg-green-200 text-green-900";
      case "ملغى":
        return "bg-red-200 text-red-900";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div dir="rtl" className="font-[Cairo] p-6 space-y-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl md:text-4xl font-extrabold text-blue-900">
        مواعيدي
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {appointments.map((app) => (
          <div
            key={app.id}
            className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col gap-4"
          >
            <div className="flex flex-col md:flex-row md:items-center md:gap-6 gap-3">

              <div className="flex items-center gap-3 text-lg font-semibold text-gray-800">
                <MdPerson size={26} className="text-blue-600" />
                {app.patient}
              </div>

              <div className="flex items-center gap-3 text-lg font-semibold text-gray-800">
                <MdMedicalServices size={26} className="text-green-600" />
                {app.specialty} - {app.doctor}
              </div>

              <div className="flex items-center gap-2 text-gray-500">
                <MdEventAvailable size={22} className="text-gray-400" />
                {app.date} — {app.time}
              </div>
            </div>

            {/* حالة الموعد */}
            <div className="flex items-center gap-3">
              <span
                className={`inline-block w-fit px-5 py-2 rounded-full font-semibold text-sm ${statusColor(app.status)}`}
              >
                {app.status}
              </span>

              {app.status === "معلق" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => changeStatus(app.id, "مؤكد")}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    تأكيد
                  </button>

                  <button
                    onClick={() => changeStatus(app.id, "ملغى")}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
