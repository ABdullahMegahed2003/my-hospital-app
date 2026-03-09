"use client";

import { useState } from "react";

export default function DoctorsPage() {
  const [specialty, setSpecialty] = useState("");
  const [doctors, setDoctors] = useState([
    { id: 1, name: "د. أحمد علي", specialty: "باطنة", active: true },
    { id: 2, name: "د. محمد حسن", specialty: "عظام", active: false },
    { id: 3, name: "د. سارة محمود", specialty: "أطفال", active: true },
    { id: 4, name: "د. خالد يوسف", specialty: "باطنة", active: false },
  ]);

  const toggleDoctor = (id) => {
    setDoctors((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, active: !doc.active } : doc
      )
    );
  };

  const filteredDoctors = specialty
    ? doctors.filter((d) => d.specialty === specialty)
    : doctors;

  return (
    <section className="min-h-screen bg-gray-100 p-4 font-[Cairo]">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow p-4 md:p-6">

        <h1 className="text-xl md:text-2xl font-bold mb-4 text-right text-blue-600">
          إدارة الدكاترة
        </h1>

        {/* الفلترة */}
        <div className="mb-4 text-right text-blue-600">
          <label className="block mb-1 text-sm">
            اختر التخصص
          </label>
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="border rounded-lg px-3 py-2 w-full md:w-64 text-right"
          >
            <option value="">كل التخصصات</option>
            <option value="باطنة">باطنة</option>
            <option value="عظام">عظام</option>
            <option value="أطفال">أطفال</option>
          </select>
        </div>

        {/* ===== Mobile Cards ===== */}
        <div className="space-y-3 md:hidden text-blue-600">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="border rounded-lg p-4 shadow-sm"
            >
              <p className="font-semibold">{doctor.name}</p>
              <p className="text-sm text-gray-600">
                التخصص: {doctor.specialty}
              </p>

              <p className="mt-1">
                الحالة:{" "}
                <span
                  className={`font-semibold ${
                    doctor.active ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {doctor.active ? "نشط" : "غير نشط"}
                </span>
              </p>

              <button
                onClick={() => toggleDoctor(doctor.id)}
                className={`mt-3 w-full py-2 rounded text-white text-sm ${
                  doctor.active
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {doctor.active ? "إلغاء التفعيل" : "تفعيل"}
              </button>
            </div>
          ))}
        </div>

        {/* ===== Desktop Table ===== */}
        <div className="hidden md:block overflow-x-auto ">
          <table className="w-full border text-right text-blue-600">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border">اسم الدكتور</th>
                <th className="p-3 border">التخصص</th>
                <th className="p-3 border">الحالة</th>
                <th className="p-3 border">إجراء</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id} className="border-t">
                  <td className="p-3 border">{doctor.name}</td>
                  <td className="p-3 border">{doctor.specialty}</td>
                  <td className="p-3 border">
                    <span
                      className={`font-semibold ${
                        doctor.active ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {doctor.active ? "نشط" : "غير نشط"}
                    </span>
                  </td>
                  <td className="p-3 border">
                    <button
                      onClick={() => toggleDoctor(doctor.id)}
                      className={`px-4 py-1 rounded text-white text-sm ${
                        doctor.active
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-green-500 hover:bg-green-600"
                      }`}
                    >
                      {doctor.active ? "إلغاء التفعيل" : "تفعيل"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
