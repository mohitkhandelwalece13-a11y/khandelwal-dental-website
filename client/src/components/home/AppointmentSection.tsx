import { Button } from "@/components/ui/button";
import { Phone, CheckCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { CLINIC_INFO } from "@/lib/constants";
import AppointmentForm from "@/components/appointment/AppointmentForm";

const AppointmentSection = () => {
  return (
    <section id="appointment" className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mb-8 md:mb-0 md:pr-12">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">Book Your Appointment</h2>
            <p className="text-white opacity-90 mb-8">
              Take the first step towards a healthier smile. Schedule your appointment with {CLINIC_INFO.doctor} at Khandelwal Dental & Implant Center.
            </p>
            
            <div className="bg-white bg-opacity-10 p-6 rounded-lg mb-8">
              <h3 className="font-poppins font-semibold text-xl text-white mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="text-[#ff9800] mt-1 mr-3 h-5 w-5" />
                  <span className="text-white opacity-90">State-of-the-art dental equipment and facilities</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-[#ff9800] mt-1 mr-3 h-5 w-5" />
                  <span className="text-white opacity-90">Experienced and compassionate dental professionals</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-[#ff9800] mt-1 mr-3 h-5 w-5" />
                  <span className="text-white opacity-90">Comprehensive range of dental services under one roof</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-[#ff9800] mt-1 mr-3 h-5 w-5" />
                  <span className="text-white opacity-90">Painless procedures with gentle approach</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-[#ff9800] mt-1 mr-3 h-5 w-5" />
                  <span className="text-white opacity-90">Flexible appointment scheduling</span>
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`} className="bg-white text-primary hover:bg-opacity-90 font-poppins font-medium px-6 py-3 rounded-full inline-flex items-center transition-colors">
                <Phone className="mr-2 h-5 w-5" /> Call Now
              </a>
              <a href={`https://wa.me/${CLINIC_INFO.phone.replace(/\s+/g, '')}`} className="bg-[#25D366] text-white hover:bg-opacity-90 font-poppins font-medium px-6 py-3 rounded-full inline-flex items-center transition-colors">
                <FaWhatsapp className="mr-2 h-5 w-5" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="md:w-1/2">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="font-poppins font-semibold text-2xl text-primary mb-6">Appointment Form</h3>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
