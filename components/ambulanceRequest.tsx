"use client";

import { useState } from "react";
import { FaAmbulance } from "react-icons/fa";

export default function AmbulanceRequestPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    caseType: "",
    dangerLevel: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    alert("تم إرسال طلب الإسعاف بنجاح 🚑");
    setForm({
      name: "",
      phone: "",
      address: "",
      caseType: "",
      dangerLevel: "",
    });
  };

  return (
    <div className="min-h-screen bg-blue-100 py-16 font-[Cairo] text-blue-700 text-right">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h2 className="text-3xl font-bold mb-8 flex items-center justify-end gap-3 text-blue-800">
          طلب إسعاف
          <FaAmbulance />
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* الاسم */}
          <div>
            <label className="block mb-1 font-semibold">
              اسم المريض
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border text-right focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* الهاتف */}
          <div>
            <label className="block mb-1 font-semibold">
              رقم الهاتف
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border text-right focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* العنوان */}
          <div>
            <label className="block mb-1 font-semibold">
              العنوان
            </label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-2 rounded-xl border text-right focus:ring-2 focus:ring-blue-400"
              placeholder="اكتب العنوان بالتفصيل"
            />
          </div>

          {/* نوع الحالة */}
          <div>
            <label className="block mb-1 font-semibold">
              نوع الحالة
            </label>
            <input
              name="caseType"
              value={form.caseType}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl border text-right focus:ring-2 focus:ring-blue-400"
              placeholder="حادث – إغماء – نزيف..."
            />
          </div>

          {/* درجة الخطورة */}
          <div>
            <label className="block mb-1 font-semibold">
              درجة الخطورة
            </label>
            <select
              name="dangerLevel"
              value={form.dangerLevel}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border text-right focus:ring-2 focus:ring-blue-400"
            >
              <option value="">اختر</option>
              <option value="حرجة">حرجة</option>
              <option value="متوسطة">متوسطة</option>
              <option value="بسيطة">بسيطة</option>
            </select>
          </div>

          <button className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition">
            إرسال طلب الإسعاف
          </button>
        </form>
      </div>
    </div>
  );
}
