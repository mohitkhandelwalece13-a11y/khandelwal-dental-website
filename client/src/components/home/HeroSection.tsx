import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { CLINIC_INFO } from "@/lib/constants";

const HeroSection = () => {
  // Function to scroll to appointment section
  const scrollToAppointment = () => {
    const appointmentSection = document.getElementById('appointment');
    if (appointmentSection) {
      appointmentSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Function to scroll to services section
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative bg-[#f5f7fa] py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-dark">
              Welcome to <span className="text-primary">Khandelwal Dental</span> & Implant Center
            </h1>
            <p className="text-gray-medium text-lg mb-6">
              Exceptional dental care with a gentle touch. Experience the finest in dental health services led by <span className="font-semibold">{CLINIC_INFO.doctor}</span>.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-8">
              <Button 
                onClick={scrollToAppointment}
                className="bg-[#ff9800] hover:bg-opacity-90 text-white font-poppins font-medium px-8 py-6 rounded-full text-center transition-all transform hover:scale-105 h-auto"
              >
                Book Appointment
              </Button>
              <Button 
                onClick={scrollToServices}
                variant="outline"
                className="bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white font-poppins font-medium px-8 py-6 rounded-full text-center transition-colors h-auto"
              >
                Explore Services
              </Button>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Modern dental clinic with advanced equipment" 
                className="w-full h-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-transparent p-6">
                <div className="bg-white bg-opacity-90 p-4 rounded-lg shadow-lg">
                  <p className="text-gray-dark font-poppins text-lg italic">
                    "Our mission is to provide exceptional dental care in a comfortable environment with the latest technology."
                  </p>
                  <p className="text-primary font-semibold mt-2">- {CLINIC_INFO.doctor}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Contact Info Bar */}
      <div className="bg-white shadow-md py-4 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <Phone className="text-primary text-xl mr-3" />
              <div>
                <p className="text-gray-light text-sm">Call Us</p>
                <p className="font-poppins font-medium">{CLINIC_INFO.phone}</p>
              </div>
            </div>
            <div className="flex items-center mb-4 md:mb-0">
              <Mail className="text-primary text-xl mr-3" />
              <div>
                <p className="text-gray-light text-sm">Email Us</p>
                <p className="font-poppins font-medium">{CLINIC_INFO.email}</p>
              </div>
            </div>
            <div className="flex items-center mb-4 md:mb-0">
              <Clock className="text-primary text-xl mr-3" />
              <div>
                <p className="text-gray-light text-sm">Working Hours</p>
                <p className="font-poppins font-medium">{CLINIC_INFO.workingHours.weekdays.split(':')[0]}</p>
              </div>
            </div>
            <div className="flex items-center">
              <MapPin className="text-primary text-xl mr-3" />
              <div>
                <p className="text-gray-light text-sm">Location</p>
                <p className="font-poppins font-medium">New Delhi, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
