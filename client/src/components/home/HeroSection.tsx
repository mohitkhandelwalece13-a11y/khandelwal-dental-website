import { Button } from "@/components/ui/button";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { CLINIC_INFO } from "@/lib/constants";
import Slider from "react-slick"; // Import the Slider component
import "slick-carousel/slick/slick.css"; // Import slick-carousel CSS
import "slick-carousel/slick/slick-theme.css"; // Import slick-carousel theme CSS
import Clinic1 from "../../images/Clinic_1.jpg";
import Clinic2 from "../../images/Clinc_2.jpg";
import Clinic3 from "../../images/Clinic_3.jpg";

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

   // Slider settings for react-slick
   const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 768, // For mobile devices
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };


  return (
    <section id="home" className="relative bg-[#f5f7fa] py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-dark">
              Welcome to <span className="text-primary">Khandelwal Dental</span> & Implant Center | <span className="text-primary">Best Dental Clinic In Noida</span>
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
          <div className="md:w-1/2 w-full">
          {/* Carousel Section */}
          <Slider {...sliderSettings}>
              <div>
                <img
                  src={Clinic1}
                  alt="Dental Clinic 1"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
              <div>
                <img
                  src={Clinic3}
                  alt="Dental Clinic 3"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </Slider>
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
                <p className="font-poppins font-medium">Sector 110, Noida</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
