"use client";

import { useState } from "react";
import { MdCheckCircle, MdCancel, MdMedicalServices, MdPerson, MdAccessTime, MdEventAvailable } from "react-icons/md";

const initialRadiology = [
  { id: 1, name: "يوسف خالد", type: "أشعة سينية", status: "محجوز", time: "10:00 ص" },
  { id: 2, name: "نهى سمير", type: "رنين مغناطيسي", status: "تم", time: "11:30 ص" },
  { id: 3, name: "محمد أحمد", type: "أشعة موجات فوق صوتية", status: "محجوز", time: "12:30 م" },
  { id: 4, name: "سارة محمود", type: "CT Scan", status: "تم", time: "01:30 م" },
];

export default function RadiologyPage() {
  const [radiology, setRadiology] = useState(initialRadiology);

  const markDone = (id) => {
    setRadiology(prev =>
      prev.map(r => (r.id === id ? { ...r, status: "تم" } : r))
    );
  };

  const markCancelled = (id) => {
    setRadiology(prev =>
      prev.map(r => (r.id === id ? { ...r, status: "ملغي" } : r))
    );
  };

  const total = radiology.length;
  const booked = radiology.filter(r => r.status === "محجوز").length;
  const done = radiology.filter(r => r.status === "تم").length;

  return (
    <div dir="rtl" className="font-[Cairo] text-gray-800 space-y-6">

      {/* العنوان */}
      <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-blue-900">
        <MdMedicalServices size={28} />
        الأشعة
      </h1>

      {/* الإحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdEventAvailable size={36} className="text-blue-700" />
          <div>
            <p className="text-gray-500">إجمالي الأشعة</p>
            <p className="text-2xl font-bold">{total}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdEventAvailable size={36} className="text-yellow-700" />
          <div>
            <p className="text-gray-500">محجوز</p>
            <p className="text-2xl font-bold">{booked}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdCheckCircle size={36} className="text-green-700" />
          <div>
            <p className="text-gray-500">تم</p>
            <p className="text-2xl font-bold">{done}</p>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-white rounded-xl shadow">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-4 text-right">المريض</th>
              <th className="p-4 text-right">نوع الأشعة</th>
              <th className="p-4 text-right">الساعة</th>
              <th className="p-4 text-center">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {radiology.map(r => (
              <tr key={r.id} className="border-b hover:bg-blue-50">
                <td className="p-4 font-semibold">{r.name}</td>
                <td className="p-4">{r.type}</td>
                <td className="p-4 flex items-center gap-1"><MdAccessTime /> {r.time}</td>
                <td className="p-4 text-center">
                  {r.status === "محجوز" ? (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => markDone(r.id)}
                        className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg"
                      >
                        <MdCheckCircle /> تم
                      </button>
                      <button
                        onClick={() => markCancelled(r.id)}
                        className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                      >
                        <MdCancel /> إلغاء
                      </button>
                    </div>
                  ) : r.status === "تم" ? (
                    <span className="text-green-600 font-bold flex items-center justify-center gap-1">
                      <MdCheckCircle /> تم
                    </span>
                  ) : (
                    <span className="text-red-600 font-bold">ملغي</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {radiology.map(r => (
          <div key={r.id} className="bg-white rounded-xl shadow p-4 space-y-3">
            <div className="flex items-center gap-2 font-bold"><MdPerson /> {r.name}</div>
            <div className="flex items-center gap-2"><MdMedicalServices /> {r.type}</div>
            <div className="flex items-center gap-2"><MdAccessTime /> {r.time}</div>
            <div className="flex gap-2 pt-2">
              {r.status === "محجوز" ? (
                <>
                  <button
                    onClick={() => markDone(r.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-green-600 text-white py-2 rounded-lg"
                  >
                    <MdCheckCircle /> تم
                  </button>
                  <button
                    onClick={() => markCancelled(r.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-red-600 text-white py-2 rounded-lg"
                  >
                    <MdCancel /> إلغاء
                  </button>
                </>
              ) : r.status === "تم" ? (
                <span className="text-green-600 font-bold flex items-center gap-1">
                  <MdCheckCircle /> تم
                </span>
              ) : (
                <span className="text-red-600 font-bold">ملغي</span>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
