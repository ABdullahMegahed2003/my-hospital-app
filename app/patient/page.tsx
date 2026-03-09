
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PatientAppointments from "@/components/PatientCard";


export default function Radiology() {
    return(
    <div>
    <Navbar />
       <PatientAppointments />
        <Footer/>
    </div>
    );
}