import { FaHeart, FaUserMd, FaHospital, FaHandsHelping } from "react-icons/fa";

export default function GoalsSection() {
  const goals = [
    {
      title: "تقديم رعاية صحية متميزة",
      desc: "نلتزم بتقديم أفضل مستوى من الرعاية الطبية باستخدام أحدث الأساليب والتقنيات الحديثة.",
      icon: <FaHeart />,
    },
    {
      title: "الاهتمام براحة المريض",
      desc: "نوفر بيئة علاجية آمنة ومريحة تضمن راحة المرضى ورضاهم الكامل.",
      icon: <FaHandsHelping />,
    },
    {
      title: "فريق طبي متخصص",
      desc: "نضم نخبة من الأطباء والاستشاريين ذوي الخبرة العالية في مختلف التخصصات الطبية.",
      icon: <FaUserMd />,
    },
    {
      title: "تطوير مستمر للخدمات",
      desc: "نسعى دائمًا لتطوير خدماتنا الطبية بما يواكب أحدث المعايير العالمية في المجال الصحي.",
      icon: <FaHospital />,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* العنوان */}
        <h2 className="text-4xl font-bold text-center text-blue-700  font-[Cairo]">
          أهدافنا
        </h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 mb-12 rounded "></div>
        {/* الكروت */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-[Cairo]">
          {goals.map((goal, i) => (
            <div
              key={i}
              className="bg-blue-0 rounded-2xl p-6 shadow hover:shadow-lg transition"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full m-auto bg-blue-100 text-blue-500 text-3xl mb-5">
                {goal.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3 text-blue-600 text-center ">
                {goal.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-center">
                {goal.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
