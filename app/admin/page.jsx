"use client";

import { useState, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* =======================
   بيانات حجوزات كتير
======================= */
const records = [
  // clinic
  { section: "clinic", doctor: "د. أحمد علي", status: "جديد", date: "2026-02-10" },
  { section: "clinic", doctor: "د. أحمد علي", status: "مقبول", date: "2026-02-11" },
  { section: "clinic", doctor: "د. سارة يوسف", status: "مقبول", date: "2026-02-12" },
  { section: "clinic", doctor: "د. سارة يوسف", status: "جديد", date: "2026-02-13" },

  // labs
  { section: "labs", doctor: "د. معمل 1", status: "قيد التنفيذ", date: "2026-02-11" },
  { section: "labs", doctor: "د. معمل 1", status: "جاهز", date: "2026-02-12" },
  { section: "labs", doctor: "د. معمل 2", status: "جاهز", date: "2026-02-13" },

  // radiology
  { section: "radiology", doctor: "د. أشعة 1", status: "محجوز", date: "2026-02-11" },
  { section: "radiology", doctor: "د. أشعة 2", status: "تم", date: "2026-02-12" },
  { section: "radiology", doctor: "د. أشعة 1", status: "تم", date: "2026-02-13" },

  // ambulance
  { section: "ambulance", doctor: "فريق إسعاف 1", status: "جديد", date: "2026-02-11" },
  { section: "ambulance", doctor: "فريق إسعاف 1", status: "تم الإرسال", date: "2026-02-11" },
  { section: "ambulance", doctor: "فريق إسعاف 2", status: "تم الإرسال", date: "2026-02-12" },
];

/* =======================
   الأطباء حسب القسم
======================= */
const doctorsBySection = {
  clinic: ["د. أحمد علي", "د. سارة يوسف"],
  labs: ["د. معمل 1", "د. معمل 2"],
  radiology: ["د. أشعة 1", "د. أشعة 2"],
  ambulance: ["فريق إسعاف 1", "فريق إسعاف 2"],
};

/* =======================
   ألوان الحالات
======================= */
const COLORS = {
  "جديد": "#f59e0b",
  "مقبول": "#2563eb",
  "جاهز": "#22c55e",
  "قيد التنفيذ": "#eab308",
  "محجوز": "#8b5cf6",
  "تم": "#10b981",
  "تم الإرسال": "#16a34a",
};

export default function AdminDashboard() {
  const [section, setSection] = useState("clinic");
  const [doctor, setDoctor] = useState("");
  const [period, setPeriod] = useState("day");
  const [date, setDate] = useState("2026-02-11");

  /* =======================
     فلترة حقيقية
  ======================= */
  const filtered = useMemo(() => {
    return records.filter(r => {
      if (r.section !== section) return false;
      if (doctor && r.doctor !== doctor) return false;

      const recordDate = new Date(r.date);
      const selected = new Date(date);

      if (period === "day") {
        return recordDate.toDateString() === selected.toDateString();
      }

      if (period === "week") {
        const end = new Date(selected);
        end.setDate(end.getDate() + 7);
        return recordDate >= selected && recordDate <= end;
      }

      if (period === "month") {
        return (
          recordDate.getMonth() === selected.getMonth() &&
          recordDate.getFullYear() === selected.getFullYear()
        );
      }

      return true;
    });
  }, [section, doctor, period, date]);

  /* =======================
     تجهيز الرسم الدائري
  ======================= */
  const pieData = useMemo(() => {
    const map = {};
    filtered.forEach(r => {
      map[r.status] = (map[r.status] || 0) + 1;
    });

    return Object.keys(map).map(key => ({
      name: key,
      value: map[key],
      color: COLORS[key] || "#64748b",
    }));
  }, [filtered]);

  return (
    <div dir="rtl" className="font-[Cairo] space-y-8 text-gray-900">

      <h1 className="text-3xl font-bold text-blue-900">
        لوحة التحكم
      </h1>

      {/* الأقسام */}
      <div className="flex flex-wrap gap-2">
        {[
          ["clinic", "العيادات"],
          ["labs", "التحاليل"],
          ["radiology", "الأشعة"],
          ["ambulance", "الإسعاف"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => {
              setSection(key);
              setDoctor("");
            }}
            className={`px-4 py-2 rounded-xl font-semibold border
              ${section === key
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-800"}
            `}
          >
            {label}
          </button>
        ))}
      </div>

      {/* الفلاتر */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          value={doctor}
          onChange={e => setDoctor(e.target.value)}
          className="px-4 py-2 rounded-xl border"
        >
          <option value="">كل الأطباء</option>
          {doctorsBySection[section].map(d => (
            <option key={d}>{d}</option>
          ))}
        </select>

        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className="px-4 py-2 rounded-xl border"
        >
          <option value="day">يوم</option>
          <option value="week">أسبوع</option>
          <option value="month">شهر</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="px-4 py-2 rounded-xl border"
        />
      </div>

      {/* العدادات */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {pieData.map((item, i) => (
          <div key={i} className="bg-white shadow rounded-xl p-4 text-center">
            <p className="text-gray-600 font-semibold">{item.name}</p>
            <p className="text-3xl font-bold" style={{ color: item.color }}>
              {item.value}
            </p>
            <p className="text-sm text-gray-500">حجز</p>
          </div>
        ))}
      </div>

      {/* الرسم الدائري */}
      <div className="bg-white shadow rounded-xl p-4 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {pieData.map((e, i) => (
                <Cell key={i} fill={e.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
