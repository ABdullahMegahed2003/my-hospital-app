"use client";

import { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
    alert("تم إرسال رسالتك بنجاح ✅");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-blue-50 py-16 font-[Cairo] text-blue-700">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <h2 className="text-3xl font-bold text-center mb-10">
          تواصل معنا
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* ===== Form ===== */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-1 font-semibold">
                الاسم الكامل
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400"
                placeholder="اكتب اسمك"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                رقم الهاتف
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400"
                placeholder="01xxxxxxxxx"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                رسالتك
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-blue-400"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>

            <button className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition">
              إرسال الرسالة
            </button>
          </form>

          {/* ===== Info ===== */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-2xl text-blue-600" />
              <div>
                <p className="font-bold">الهاتف</p>
                <p>+20 100 000 0000</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-2xl text-blue-600" />
              <div>
                <p className="font-bold">البريد الإلكتروني</p>
                <p>info@clinic.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-2xl text-blue-600" />
              <div>
                <p className="font-bold">العنوان</p>
                <p>القاهرة – مصر</p>
              </div>
            </div>

            <div className="mt-8 bg-blue-100 p-4 rounded-xl">
              <p className="font-semibold">
                نحن سعداء بالتواصل معك 💙  
                وسيتم الرد عليك في أقرب وقت.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
