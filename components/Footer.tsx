import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white font-[Cairo] py-12 ">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 md:text-left text-right">

        {/* شعار واسم المستشفى */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">مستشفى أ.د علاء الزيات</h3>
          <p className="text-gray-200">
            نسعى لتقديم أفضل رعاية صحية باستخدام أحدث الأجهزة الطبية والخدمات المتميزة.
          </p>
        </div>

        {/* روابط سريعة */}
        <div className="space-y-2">
          <h4 className="font-semibold text-lg mb-2">روابط سريعة</h4>
          <ul className="space-y-1">
            <li><a href="/" className="hover:underline">الرئيسية</a></li>
            <li><a href="/doctors" className="hover:underline">الأطباء</a></li>
            <li><a href="/appointments" className="hover:underline">المواعيد</a></li>
            <li><a href="/contact" className="hover:underline">اتصل بنا</a></li>
          </ul>
        </div>

        {/* معلومات التواصل مع أيقونات */}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg mb-2">تواصل معنا</h4>
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <FaPhoneAlt className="text-white" />
            <span>0100 000 0000</span>
          </div>
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <FaEnvelope className="text-white" />
            <span>info@hospital.com</span>
          </div>
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <FaMapMarkerAlt className="text-white" />
            <span>كفر دميرة القديم، مجمع أهل السنة، الدور الثاني</span>
          </div>
        </div>

      </div>

      {/* حقوق النشر */}
      <div className="mt-12 text-center text-gray-300 text-sm">
        © 2026 مستشفى أ.د علاء الزيات. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
