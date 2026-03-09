import Image from "next/image";
import Navbar from "../components/Navbar";
import HomE from "../components/Home";
import OurServices from "@/components/OurServices";
import DoctorsSection from "@/components/DoctorsSection";
import OurGoals from "@/components/Goals";
import AboutHospitalPage from "@/components/ScheduleTable"; 
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
   <Navbar />
   <HomE />
   <OurServices />
   <DoctorsSection />
   <OurGoals />
    <AboutHospitalPage/>
    <Footer />
  </div>
  );
}
