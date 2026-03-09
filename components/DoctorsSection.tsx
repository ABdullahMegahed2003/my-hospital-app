"use client";

import Link from "next/link";
import { FaUserMd, FaTooth, FaHeart, FaBaby, FaStethoscope, FaSyringe } from "react-icons/fa";

const doctors = [
  { name: "د. أحمد علي", specialty: "جراحة عامة", icon: <FaUserMd size={60} className="text-blue-600" /> },
  { name: "د. سارة محمود", specialty: "طب أسنان", icon: <FaTooth size={60} className="text-green-600" /> },
  { name: "د. محمد يوسف", specialty: "أمراض قلب", icon: <FaHeart size={60} className="text-red-600" /> },
  { name: "د. ليلى حسين", specialty: "طب أطفال", icon: <FaBaby size={60} className="text-pink-600" /> },
  { name: "د. سامي عبد الله", specialty: "أمراض باطنية", icon: <FaStethoscope size={60} className="text-indigo-600" /> },
  { name: "د. ندى سمير", specialty: "تحاليل طبية", icon: <FaSyringe size={60} className="text-yellow-600" /> },
];

export default function DoctorsSection() {
  return (
    <section className="py-20 bg-white font-[Cairo]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6">
          فريق الأطباء
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          نقدم فريقًا متخصصًا من الأطباء لضمان أفضل رعاية صحية للمرضى.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-3xl p-6 shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
            >
              <div className="w-32 h-32 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
                {doctor.icon}
              </div>

              <h3 className="text-xl font-bold text-blue-900 mb-1">{doctor.name}</h3>
              <p className="text-gray-600 mb-4">{doctor.specialty}</p>

              <Link
                href="/appointments"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl
                           hover:bg-blue-700 hover:scale-105 transition transform font-semibold shadow"
              >
                احجز موعد
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
