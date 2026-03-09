"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-4 md:px-8">
      <div className="flex items-center justify-between h-[12vh]">

        {/* اللوجو */}
        <div className="flex items-center gap-3">
          <Image
            src="/images/312443954_818720785830299_3411613297732308711_n.jpg"
            alt="Hospital Logo"
            width={60}
            height={60}
            priority
            className="rounded-full"
          />
          <span className="font-[Cairo] font-bold text-blue-700 text-lg hidden sm:block">
            مستشفى أ.د علاء الزيات
          </span>
        </div>

        {/* زر الموبايل */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-blue-700 text-2xl"
        >
          ☰
        </button>

        {/* روابط الديسكتوب (معكوسة) */}
        <div className="hidden md:flex md:flex-row-reverse items-center gap-6 font-[Cairo] text-lg text-blue-600">
          <Link href="/" className="hover:text-blue-800 transition">الرئيسية</Link>
          <Link href="/appointments" className="hover:text-blue-800 transition">المواعيد</Link>
          <Link href="/ambulanceRequest" className="hover:text-blue-800 transition">الإسعاف</Link>
          <Link href="/radiology" className="hover:text-blue-800 transition">الأشعة</Link>
          <Link href="/lab" className="hover:text-blue-800 transition">التحاليل</Link>
          <Link href="/doctors" className="hover:text-blue-800 transition">الأطباء</Link>
          <Link href="/contact" className="hover:text-blue-800 transition">اتصل بنا</Link>
        </div>

        {/* تسجيل الدخول */}
        <div className="hidden md:block font-[Cairo]">
          <Link
            href="/login"
            className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded-lg
                       hover:bg-blue-600 hover:text-white transition"
          >
            تسجيل الدخول
          </Link>
        </div>
      </div>

      {/* قائمة الموبايل (طبيعية مش معكوسة) */}
      {open && (
        <div className="md:hidden flex flex-col gap-3 items-center py-4 font-[Cairo] text-blue-600 text-lg">
          <Link href="/" onClick={() => setOpen(false)}>الرئيسية</Link>
          <Link href="/doctors" onClick={() => setOpen(false)}>الأطباء</Link>
          <Link href="/appointments" onClick={() => setOpen(false)}>المواعيد</Link>
          <Link href="/ambulanceRequest" onClick={() => setOpen(false)}>الإسعاف</Link>
          <Link href="/radiology" onClick={() => setOpen(false)}>الأشعة</Link>
          <Link href="/lab" onClick={() => setOpen(false)}>التحاليل</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>اتصل بنا</Link>

          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="border border-blue-600 w-1/2 text-center py-1.5 rounded-lg"
          >
            تسجيل الدخول
          </Link>
        </div>
      )}
    </nav>
  );
}
