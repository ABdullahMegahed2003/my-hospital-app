import Link from "next/link";
import { Stethoscope, TestTube, Ambulance } from "lucide-react";

export default function OurServices() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-right">

        {/* العنوان العام */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold font-[Cairo] text-blue-900 mb-4">
            خدماتنا الطبية
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto font-[Cairo]">
            نقدم مجموعة متكاملة من الخدمات الطبية بأعلى معايير الجودة،
            مع فريق متخصص لضمان أفضل رعاية صحية للمرضى.
          </p>
        </div>

        {/* شبكة الخدمات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* كارت خدمة 1 */}
          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-2 group">
            
            {/* العنوان الفرعي مع الأيقونة */}
            <div className="flex items-center mb-3">
              <Stethoscope className="text-blue-600 mr-3" size={28} />
              <h3 className="text-xl font-bold text-blue-900 font-[Cairo]">الكشف الطبي</h3>
            </div>
            {/* خط زخرفي */}
            <div className="w-16 h-1 bg-blue-600 rounded mb-4"></div>

            <p className="text-gray-600 leading-relaxed mb-4 font-[Cairo]">
              فحوصات دقيقة وتشخيص شامل باستخدام أحدث الأجهزة الطبية.
            </p>

            {/* زر الخدمة */}
            <Link
              href="/appointments"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl
                         hover:bg-blue-700 hover:scale-105 transition transform font-semibold shadow font-[Cairo]"
            >
              احجز الآن
            </Link>
          </div>

          {/* كارت خدمة 2 */}
          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-2 group">
            <div className="flex items-center mb-3">
              <TestTube className="text-green-600 mr-3" size={28} />
              <h3 className="text-xl font-bold text-blue-900 font-[Cairo]">التحاليل الطبية</h3>
            </div>
            <div className="w-16 h-1 bg-green-600 rounded mb-4"></div>

            <p className="text-gray-600 leading-relaxed mb-4 font-[Cairo]">
              معامل مجهزة بأحدث التقنيات لنتائج دقيقة وسريعة.
            </p>

            <Link
              href="/lab"
              className="inline-block bg-green-600 text-white px-6 py-2 rounded-xl
                         hover:bg-green-700 hover:scale-105 transition transform font-semibold shadow font-[Cairo]"
            >
              احجز الآن
            </Link>
          </div>

          {/* كارت خدمة 3 */}
         <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-2 group">
  <div className="flex items-center mb-3">
    <Ambulance className="text-red-600 mr-3" size={28} />
    <h3 className="text-xl font-bold text-blue-900 font-[Cairo]">
      طلب إسعاف
    </h3>
  </div>

  <div className="w-16 h-1 bg-red-600 rounded mb-4"></div>

  <p className="text-gray-600 leading-relaxed mb-4 font-[Cairo]">
    خدمة إسعاف فورية 24 ساعة مع أطقم طبية مجهزة للتعامل مع الحالات الطارئة.
  </p>

  <Link
    href="/ambulanceRequest"
    className="inline-block bg-red-600 text-white px-6 py-2 rounded-xl
               hover:bg-red-700 hover:scale-105 transition transform
               font-semibold shadow font-[Cairo]"
  >
    اطلب إسعاف الآن
  </Link>
</div>


        </div>
      </div>
    </section>
  );
}
