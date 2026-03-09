import Doctors from "@/components/doctors";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function DoctorsPage() {
    return(
    <div>
    <Navbar />
        <Doctors />
        <Footer/>
    </div>
    );
}