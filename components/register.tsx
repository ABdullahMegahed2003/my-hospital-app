"use client";

import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("مريض");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email: email,
          phone: phone,
          password: password,
           role: userType,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("تم إنشاء الحساب بنجاح ✅");
        
        setEmail("");
        setPhone("");
        setPassword("");
        setUserType("مريض");
      } else {
        setMessage(data.message || "حدث خطأ، حاول مرة أخرى ❌");
      }
    } catch (error) {
      console.error(error);
      setMessage("حدث خطأ في الاتصال بالخادم ❌");
    }

    setLoading(false);
  };

  const inputStyle =
    "w-full border rounded-xl px-4 py-2 text-gray-900 bg-white text-right focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <section
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-gray-100 font-[Cairo]"
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          إنشاء حساب جديد
        </h1>

        {message && (
          <p
            className={`text-center mb-4 font-semibold ${
              message.includes("نجاح") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-gray-600 mb-1 text-right">
              الاسم الكامل
            </label>
            <input
              type="text"
              placeholder="اكتب اسمك"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1 text-right">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1 text-right">
              رقم الهاتف
            </label>
            <input
              type="tel"
              placeholder="01xxxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1 text-right">
              كلمة المرور
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputStyle}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1 text-right">
              نوع المستخدم
            </label>
           <select
  value={userType}
  onChange={(e) => setUserType(e.target.value)}
  className={inputStyle}
>
  <option value="patient">مريض</option>
  <option value="doctor">طبيب</option>
  <option value="admin">موظف استقبال</option>
</select>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "جارٍ التسجيل..." : "إنشاء الحساب"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          لديك حساب بالفعل؟
          <Link href="/login" className="text-blue-600 hover:underline mr-1">
            تسجيل الدخول
          </Link>
        </p>
      </div>
    </section>
  );
}
