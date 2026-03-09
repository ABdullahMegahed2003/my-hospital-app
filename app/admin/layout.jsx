"use client";

import Link from "next/link";
import {
  MdDashboard,
  MdScience,
  MdMedicalServices,
  MdLocalHospital,
  MdEventAvailable,
  MdPerson,
} from "react-icons/md";
import { useState } from "react";
import { HiMenu } from "react-icons/hi";

export default function AdminLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div dir="rtl" className="flex flex-col md:flex-row min-h-screen bg-gray-100 font-[Cairo]">

      {/* Sidebar / Navbar */}
      <aside className="bg-blue-900 text-white p-6 md:w-64 w-full md:min-h-screen flex flex-col">

        {/* زر فتح القائمة للأجهزة الصغيرة */}
        <div className="flex items-center justify-between md:hidden mb-4">
          <h2 className="text-2xl font-bold">لوحة التحكم</h2>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <HiMenu size={28} />
          </button>
        </div>

        {/* القوائم */}
        <nav className={`flex-col md:flex md:space-y-4 ${menuOpen ? "flex space-y-4 mb-4" : "hidden md:flex"}`}>
          <Link
            href="/admin"
            className="flex items-center gap-2 hover:text-blue-300 p-2 rounded"
          >
            <MdDashboard size={22} /> الرئيسية
          </Link>

          <Link
            href="/admin/appointments"
            className="flex items-center gap-2 hover:text-blue-300 p-2 rounded"
          >
            <MdEventAvailable size={22} /> حجوزات الكشف
          </Link>

          <Link
            href="/admin/labs"
            className="flex items-center gap-2 hover:text-blue-300 p-2 rounded"
          >
            <MdScience size={22} /> التحاليل
          </Link>

          <Link
            href="/admin/radiology"
            className="flex items-center gap-2 hover:text-blue-300 p-2 rounded"
          >
            <MdMedicalServices size={22} /> الأشعة
          </Link>

          <Link
            href="/admin/ambulance"
            className="flex items-center gap-2 hover:text-blue-300 p-2 rounded"
          >
            <MdLocalHospital size={22} /> طلبات الإسعاف
          </Link>
             <Link
        href="/admin/doctors"
        className="flex items-center gap-2 hover:text-blue-300 p-2 rounded"
      >
        <MdPerson size={22} />
        إدارة الأطباء
      </Link>
        </nav>
      </aside>

      {/* المحتوى */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
