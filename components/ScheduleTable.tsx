import { FaMapMarkerAlt, FaHospitalAlt } from "react-icons/fa";

export default function AboutHospitalPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 font-[Cairo] text-gray-800">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg p-8 md:p-12">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <FaHospitalAlt className="text-blue-700 text-3xl" />
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900">
              مستشفى أ.د علاء الزيات
            </h1>
          </div>
          <p className="text-lg text-gray-600">
            مجمع أهل السنة – كفر دميرة القديم – الدور الثاني
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* Text SEO */}
          <section className="space-y-5 text-lg leading-relaxed">
            <p>
              <strong>مستشفى أ.د علاء الزيات</strong> هي مركز طبي متكامل
              يقع في <strong>كفر دميرة القديم</strong> داخل
              <strong> مجمع أهل السنة – الدور الثاني</strong>،
              وتقدم خدمات طبية شاملة بأعلى مستوى من الجودة.
            </p>

            <p>
              نحرص على تقديم رعاية صحية آمنة ودقيقة من خلال
              فريق طبي متخصص وأجهزة حديثة، مع الالتزام
              الكامل براحة المريض وسرعة الخدمة.
            </p>

            <p>
              يخدم موقع المستشفى في <strong> كفر دميرة القديم </strong>
              أهالي المنطقة والمناطق المجاورة، مما يجعل
              الوصول إلينا سهل ومتاح للجميع.
            </p>

            <p>
              تشمل خدمات المستشفى: الكشف الطبي، التحاليل،
              الأشعة، والطوارئ، مع بيئة طبية نظيفة وآمنة.
            </p>
          </section>

          {/* Location + Map */}
          <section className="bg-blue-50 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-blue-900">
              <FaMapMarkerAlt className="text-2xl text-blue-700" />
              <h2 className="text-2xl font-bold">
                عنوان المستشفى
              </h2>
            </div>

            <p className="text-lg">
              كفر دميرة القديم – مجمع أهل السنة – الدور الثاني
            </p>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d772.8192745842997!2d31.360812966749805!3d31.1104993965489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f777c1ccea25e7%3A0xe7abb26df98e9640!2z2LnZitin2K_Yp9iqINin2YTYr9mD2KrZiNixINi52YTYp9ihINin2YTYstmK2KfYqg!5e1!3m2!1sar!2seg!4v1769542034597!5m2!1sar!2seg"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
