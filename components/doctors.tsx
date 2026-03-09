"use client";

import { useState } from "react";
import { FaUserMd, FaStethoscope, FaVial, FaXRay, FaTimes } from "react-icons/fa";

const doctors = [
  { id: 1, name: "د. أحمد علي", specialty: "باطنة", experience: "10 سنوات", bio: "استشاري أمراض الباطنة والجهاز الهضمي" },
  { id: 2, name: "د. محمد حسن", specialty: "عظام", experience: "8 سنوات", bio: "متخصص في جراحات العظام والمفاصل" },
  { id: 3, name: "د. سارة يوسف", specialty: "أطفال", experience: "6 سنوات", bio: "رعاية الأطفال وحديثي الولادة" },
  { id: 4, name: "د. محمود عبد الله", specialty: "نساء وتوليد", experience: "12 سنة", bio: "متخصص في متابعة الحمل والولادة" },
];

const specialties = ["الكل", "باطنة", "عظام", "أطفال", "نساء وتوليد"];

const labs = [
  { id: 1, name: "تحاليل دم", icon: <FaVial className="text-4xl text-green-600" /> },
  { id: 2, name: "تحاليل بول", icon: <FaVial className="text-4xl text-green-600" /> },
  { id: 3, name: "تحاليل هرمونات", icon: <FaVial className="text-4xl text-green-600" /> },
];

const radiology = [
  { id: 1, name: "أشعة عادية", icon: <FaXRay className="text-4xl text-blue-600" /> },
  { id: 2, name: "أشعة مقطعية", icon: <FaXRay className="text-4xl text-blue-600" /> },
  { id: 3, name: "رنين مغناطيسي", icon: <FaXRay className="text-4xl text-blue-600" /> },
];

export default function MedicalCenter() {
  const [selectedSpec, setSelectedSpec] = useState("الكل");
  const [activeDoctor, setActiveDoctor] = useState<any>(null);

  const filteredDoctors =
    selectedSpec === "الكل" ? doctors : doctors.filter((d) => d.specialty === selectedSpec);

  return (
    <div className="font-[Cairo] bg-gray-100 min-h-screen text-gray-600"> {/* اللون النص تم تغييره من الأسود */}

      {/* ----------- قسم الأطباء ----------- */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-blue-700 mb-10">أطباء</h2>

          {/* فلتر التخصصات */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpec(spec)}
                className={`px-5 py-2 rounded-full transition border font-medium ${
                  selectedSpec === spec
                    ? "bg-blue-600 text-white"
                    : "bg-white text-blue-700 border-blue-600 hover:bg-blue-50"
                }`}
              >
                {spec}
              </button>
            ))}
          </div>

          {/* كروت الأطباء */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredDoctors.map((doc) => (
              <div key={doc.id} className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition p-6 text-center">
                <div className="w-24 h-24 mx-auto flex items-center justify-center rounded-full bg-blue-50 mb-4">
                  <FaUserMd className="text-5xl text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-1 text-blue-900">{doc.name}</h3>
                <p className="text-gray-600 flex justify-center items-center gap-2 mb-1">
                  <FaStethoscope /> {doc.specialty}
                </p>
                <p className="text-sm text-gray-500 mb-4">خبرة {doc.experience}</p>
                <button
                  onClick={() => setActiveDoctor(doc)}
                  className="mt-2 w-full py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition font-medium"
                >
                  عرض الملف الشخصي
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

  

      {/* ----------- Modal عرض الدكتور ----------- */}
      {activeDoctor && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setActiveDoctor(null)}
              className="absolute top-4 left-4 text-gray-500 hover:text-blue-600"
            >
              <FaTimes size={20} />
            </button>
            <div className="text-center">
              <div className="w-24 h-24 mx-auto flex items-center justify-center rounded-full bg-blue-50 mb-4">
                <FaUserMd className="text-5xl text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-1 text-blue-900">{activeDoctor.name}</h3>
              <p className="text-blue-600 flex justify-center gap-2 mb-2">
                <FaStethoscope />
                {activeDoctor.specialty}
              </p>
              <p className="text-gray-600 mb-2">{activeDoctor.bio}</p>
              <p className="text-sm text-gray-500 mb-6">خبرة {activeDoctor.experience}</p>
              <button className="w-full py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition font-medium">
                حجز موعد
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
