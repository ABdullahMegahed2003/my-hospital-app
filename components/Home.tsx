import Link from "next/link";
import Image from "next/image";
export default function Home() {
    return (
    <main className=" lg:flex lg:items-center lg:flex-row lg:justify-between  lg:h-[88vh]  sm:flex-col sm:mt-10 lg:mt-0 sm:flex">
        <article className=" lg:w-1/2 flex   h-2/2  items-center md:w-2/2 ">
        <div className="md:w-1/2 sm:w-2/2 space-y-4  p-4 ">
        <div className="flex w-2/2 ">
            <div className="flex flex-col justify-right items-end space-y-4 mr-4 ">
                <div className="md:w-[70] w-[150] h-[40] bg-amber-200 md:h-[70] rounded-full"></div>
                <div className="md:w-[150] w-[150]  md:h-[75] h-[50] bg-blue-600 rounded-tl-full rounded-br-full"></div>

            </div>
            <div className=" md:h-[170] h-[120] w-1/2 relative sm:w-2/2 ">
  <Image
    src="/images/Rectangle 1.svg"
    alt="Decorative Image"
    fill
    className="object-cover rounded-3xl"
    priority
     sizes="(max-width: 768px) 100vw, 50vw" 
  />
</div>

        </div>
        <div className=" flex justify-center items-center">
            <Image src="/images/Rectangle 4.svg" alt="Decorative Image" width={350} height={150} priority  sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
        </div>
        <div className="md:w-1/2 flex justify-center items-center hidden md:block  ">
        <Image src="/images/Rectangle 5.svg" alt="Hospital Image" width={300} height={300} priority  sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
            </article>
  <article className="w-full lg:w-1/2 md:w-2/2 text-right text-blue-900 md:p-8  px-8 rounded-2xl md:space-y-6 space-y-10 font-[Cairo] ">
  
  {/* العنوان */}
  <h1 className="text-4xl md:text-5xl font-extrabold leading-tight 
                 hover:text-blue-700 transition-colors duration-300 cursor-pointer">
    مستشفى أ.د علاء الزيات
  </h1>

  {/* الوصف */}
  <p className="text-lg md:text-2xl text-gray-700 leading-relaxed 
                hover:text-gray-900 transition-colors duration-300">
    مرحبًا بكم في مستشفانا. نحن ملتزمون بتقديم أفضل رعاية صحية لمرضانا، مع توفير أحدث الخدمات الطبية والراحة للمرضى.
  </p>

  {/* زر الحجز */}
  <Link
    href="/appointments"
    className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl 
               hover:bg-blue-700 hover:scale-105 transition transform duration-300 shadow-md"
  >
    احجز موعد الآن
  </Link>
  
</article>


    </main>
    );
}