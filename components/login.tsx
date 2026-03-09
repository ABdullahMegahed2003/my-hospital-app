"use client";

import { watch } from "fs";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const handleSubmit= async (e : any) =>{
    e.preventDefault();
    try{
const Api= await fetch('http://127.0.0.1:8000/api/login',{
  method:"POST",
  headers:{
    "Content-Type": "application/json",
          "Accept": "application/json",
  },
  body:JSON.stringify({
    email:email,
    password:password,
  }),
})
    }catch{

    }
  }
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 font-[Cairo]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* العنوان */}
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          تسجيل الدخول
        </h1>

        {/* الفورم */}
        <form className="space-y-5">

          {/* البريد / الهاتف */}
          <div>
            <label className="block text-sm text-bl-600 mb-1">
              البريد الإلكتروني أو رقم الهاتف
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full border rounded-xl px-4 py-2 text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* كلمة المرور */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              كلمة المرور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border rounded-xl px-4 py-2 focus:outline-none text-blue-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* تذكرني + نسيت كلمة المرور */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="rounded" />
              تذكرني
            </label>

            <Link href="/forgot-password" className="text-blue-600 hover:underline">
              نسيت كلمة المرور؟
            </Link>
          </div>

          {/* زر الدخول */}
          <button
            type="submit"
 
            className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            تسجيل الدخول
          </button>
        </form>

        {/* إنشاء حساب */}
        <p className="text-center text-sm text-gray-600 mt-6">
          ليس لديك حساب؟
          <Link href="/register" className="text-blue-600 hover:underline mr-1">
            إنشاء حساب
          </Link>
        </p>
      </div>
    </section>
  );
}
