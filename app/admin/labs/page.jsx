"use client";

import { useState } from "react";
import { MdCheckCircle, MdCancel, MdScience, MdPerson, MdAccessTime, MdPeople } from "react-icons/md";

const initialLabs = [
  { id: 1, name: "أحمد حسن", test: "تحليل دم", status: "قيد التنفيذ", time: "10:30 ص" },
  { id: 2, name: "منى علي", test: "سكر تراكمي", status: "جاهز", time: "11:00 ص" },
  { id: 3, name: "يوسف خالد", test: "تحليل كوليسترول", status: "قيد التنفيذ", time: "12:00 م" },
  { id: 4, name: "ريم محمد", test: "تحاليل وظائف الكبد", status: "جاهز", time: "01:30 م" },
];

export default function LabsPage() {
  const [labs, setLabs] = useState(initialLabs);

  const markReady = (id) => {
    setLabs(prev =>
      prev.map(l => (l.id === id ? { ...l, status: "جاهز" } : l))
    );
  };

  const markRejected = (id) => {
    setLabs(prev =>
      prev.map(l => (l.id === id ? { ...l, status: "مرفوض" } : l))
    );
  };

  const totalLabs = labs.length;
  const newLabs = labs.filter(l => l.status === "قيد التنفيذ").length;
  const readyLabs = labs.filter(l => l.status === "جاهز").length;

  return (
    <div dir="rtl" className="font-[Cairo] text-gray-800 space-y-6">

      {/* العنوان */}
      <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-blue-900">
        <MdScience size={28} />
        التحاليل
      </h1>

      {/* الإحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdPeople size={36} className="text-blue-700" />
          <div>
            <p className="text-gray-500">إجمالي التحاليل</p>
            <p className="text-2xl font-bold">{totalLabs}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdPerson size={36} className="text-yellow-700" />
          <div>
            <p className="text-gray-500">قيد التنفيذ</p>
            <p className="text-2xl font-bold">{newLabs}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
          <MdCheckCircle size={36} className="text-green-700" />
          <div>
            <p className="text-gray-500">جاهزة</p>
            <p className="text-2xl font-bold">{readyLabs}</p>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-white rounded-xl shadow">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-4 text-right">المريض</th>
              <th className="p-4 text-right">نوع التحليل</th>
              <th className="p-4 text-right">الساعة</th>
              <th className="p-4 text-center">الحالة</th>
            </tr>
          </thead>

          <tbody>
            {labs.map(l => (
              <tr key={l.id} className="border-b hover:bg-blue-50">
                <td className="p-4 font-semibold">{l.name}</td>
                <td className="p-4">{l.test}</td>
                <td className="p-4 flex items-center gap-1"><MdAccessTime /> {l.time}</td>
                <td className="p-4 text-center">
                  {l.status === "قيد التنفيذ" ? (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => markReady(l.id)}
                        className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg"
                      >
                        <MdCheckCircle />
                        جاهز
                      </button>
                      <button
                        onClick={() => markRejected(l.id)}
                        className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                      >
                        <MdCancel />
                        رفض
                      </button>
                    </div>
                  ) : l.status === "جاهز" ? (
                    <span className="text-green-600 font-bold flex items-center justify-center gap-1">
                      <MdCheckCircle /> جاهز
                    </span>
                  ) : (
                    <span className="text-red-600 font-bold">مرفوض</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {labs.map(l => (
          <div key={l.id} className="bg-white rounded-xl shadow p-4 space-y-3">
            <div className="flex items-center gap-2 font-bold"><MdPerson /> {l.name}</div>
            <div className="flex items-center gap-2"><MdScience /> {l.test}</div>
            <div className="flex items-center gap-2"><MdAccessTime /> {l.time}</div>
            <div className="flex gap-2 pt-2">
              {l.status === "قيد التنفيذ" ? (
                <>
                  <button
                    onClick={() => markReady(l.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-green-600 text-white py-2 rounded-lg"
                  >
                    <MdCheckCircle /> جاهز
                  </button>
                  <button
                    onClick={() => markRejected(l.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-red-600 text-white py-2 rounded-lg"
                  >
                    <MdCancel /> رفض
                  </button>
                </>
              ) : l.status === "جاهز" ? (
                <span className="text-green-600 font-bold flex items-center gap-1">
                  <MdCheckCircle /> جاهز
                </span>
              ) : (
                <span className="text-red-600 font-bold">مرفوض</span>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
