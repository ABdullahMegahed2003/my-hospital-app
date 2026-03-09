"use client";

import { useState } from "react";
import {
  MdCheckCircle,
  MdCancel,
  MdLocalHospital,
  MdPlace,
  MdPerson,
  MdPhone,
  MdAccessTime,
} from "react-icons/md";

const initialAmbulance = [
  { id: 1, name: "أحمد علي", phone: "0123456789", description: "حالة طارئة", location: "كفر دميرة القديم", status: "جديد", time: "12:00 م" },
  { id: 2, name: "منى سمير", phone: "0112233445", description: "حادث", location: "أمام المستشفى", status: "تم الإرسال", time: "12:30 م" },
  { id: 3, name: "خالد محمد", phone: "0109988776", description: "إغماء", location: "مجمع أهل السنة", status: "جديد", time: "01:00 م" },
  { id: 4, name: "سارة محمود", phone: "0101122334", description: "إغماء", location: "كفر دميرة القديم", status: "جديد", time: "01:15 م" },
];

const StatusBadge = ({ status }) => {
  const styles = {
    "جديد": "bg-gray-200 text-gray-800",
    "تم الإرسال": "bg-green-200 text-green-800",
    "مرفوض": "bg-red-200 text-red-800",
  };

  return (
    <span className={`px-2 py-1 rounded-lg text-sm font-bold ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
};

export default function AmbulancePage() {
  const [ambulance, setAmbulance] = useState(initialAmbulance);

  const markSent = (id) =>
    setAmbulance((prev) =>
      prev.map((a) =>
        a.id === id && a.status === "جديد"
          ? { ...a, status: "تم الإرسال" }
          : a
      )
    );

  const markRejected = (id) =>
    setAmbulance((prev) =>
      prev.map((a) =>
        a.id === id && a.status === "جديد"
          ? { ...a, status: "مرفوض" }
          : a
      )
    );

  return (
    <div dir="rtl" className="font-[Cairo] text-gray-800 p-4 md:p-8 space-y-6">

      <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-red-600">
        <MdLocalHospital size={28} /> طلبات الإسعاف
      </h1>

      {/* جدول الديسكتوب */}
      <div className="overflow-x-auto hidden md:block">
        <table className="w-full bg-white rounded-xl shadow border-collapse">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-3 text-right">
                <div className="flex items-center gap-1">
                  <MdPerson size={16}/> المريض
                </div>
              </th>
              <th className="p-3 text-right">
                <div className="flex items-center gap-1">
                  <MdPhone size={16}/> رقم الهاتف
                </div>
              </th>
              <th className="p-3 text-right">الوصف</th>
              <th className="p-3 text-right">
                <div className="flex items-center gap-1">
                  <MdAccessTime size={16}/> الوقت
                </div>
              </th>
              <th className="p-3 text-right">
                <div className="flex items-center gap-1">
                  <MdPlace size={16}/> الموقع
                </div>
              </th>
              <th className="p-3 text-center">الحالة</th>
            </tr>
          </thead>

          <tbody>
            {ambulance.map((a) => (
              <tr key={a.id} className="border-b hover:bg-red-50">
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <MdPerson /> {a.name}
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <MdPhone /> {a.phone}
                  </div>
                </td>
                <td className="p-3">{a.description}</td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <MdAccessTime /> {a.time}
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-1">
                    <MdPlace /> {a.location}
                  </div>
                </td>

                <td className="p-3 text-center">
                  {a.status === "جديد" ? (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => markSent(a.id)}
                        className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg"
                      >
                        <MdCheckCircle /> تم الإرسال
                      </button>
                      <button
                        onClick={() => markRejected(a.id)}
                        className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                      >
                        <MdCancel /> رفض
                      </button>
                    </div>
                  ) : (
                    <StatusBadge status={a.status} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* بطاقات الموبايل */}
      <div className="md:hidden space-y-4">
        {ambulance.map((a) => (
          <div key={a.id} className="bg-white rounded-xl shadow p-4 space-y-2">
            <div className="flex justify-between">
              <span className="flex items-center gap-1 font-bold">
                <MdPerson /> {a.name}
              </span>
              <span className="flex items-center gap-1">
                <MdPhone /> {a.phone}
              </span>
            </div>

            <div className="flex justify-between">
              <span>{a.description}</span>
              <span className="flex items-center gap-1">
                <MdAccessTime /> {a.time}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1">
                <MdPlace /> {a.location}
              </span>

              {a.status === "جديد" ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => markSent(a.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-green-600 text-white py-2 rounded-lg"
                  >
                    <MdCheckCircle /> تم الإرسال
                  </button>
                  <button
                    onClick={() => markRejected(a.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-red-600 text-white py-2 rounded-lg"
                  >
                    <MdCancel /> رفض
                  </button>
                </div>
              ) : (
                <StatusBadge status={a.status} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
