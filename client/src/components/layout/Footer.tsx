import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";
import Logo from '/Users/mohitkhandelwal/Documents/logo.svg'; // Import the logo

const Footer = () => {
  // Function to scroll to a section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -100; // Header height offset
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Google Maps URL for the clinic
  const mapsUrl = "https://www.google.com/maps/place/Khandelwal+dental+%26+implant+centre/@28.5329971,77.3840935,16z/data=!4m6!3m5!1s0x390ce98fe70b1a23:0x897ff8026573240f!8m2!3d28.5331234!4d77.3872793!16s%2Fg%2F11kbldw5m1?entry=ttu";

  return (
    <footer className="bg-gray-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src={Logo} alt="Khandelwal Dental Logo" className="h-12 w-auto" /> {/* Add logo */}
              <h3 className="font-poppins font-semibold text-2xl">
                <span className="text-[#ff9800]">Khandelwal</span> 
                <span className="text-blue-500"> Dental</span> 
              </h3>
            </div>
            <p className="text-gray-700 mb-4">
              Your trusted partner for comprehensive dental care and beautiful smiles. 
              Led by Dr. Neha Garg, we provide exceptional dental services in a comfortable environment.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-white hover:text-[#ff9800] transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-white hover:text-[#ff9800] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white hover:text-[#ff9800] transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white hover:text-[#ff9800] transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          
          {/* Quick Links Section */}
          <div>
            <h3 className="font-poppins font-semibold text-xl mb-4 text-black">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a 
                  href="#gallery" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a 
                  href="#testimonials" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          
          {/* Services Section */}
          <div>
            <h3 className="font-poppins font-semibold text-xl mb-4 text-black">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} 
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Dental Implants
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} 
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Cosmetic Dentistry
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} 
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Root Canal Treatment
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} 
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Orthodontic Treatment
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} 
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Teeth Whitening
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} 
                  className="text-gray-700 hover:text-black transition-colors"
                >
                  Pediatric Dentistry
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact Information Section with Map */}
          <div>
            <h3 className="font-poppins font-semibold text-xl mb-4 text-black">Contact Information</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <a 
                  href={mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-start text-gray-700 hover:text-black transition-colors"
                >
                  <MapPin className="text-[#ff9800] mr-3 mt-1 h-10 w-10" />
                  <span>
                    Market, Shramik Kunj, Sector 110, 
                    Noida, Uttar Pradesh 201304
                  </span>
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="text-[#ff9800] mr-3 h-5 w-5" />
                <a href="tel:+919876543210" className="text-gray-700 hover:text-black transition-colors">+91 9131463405</a>
              </li>
              <li className="flex items-center">
                <Mail className="text-[#ff9800] mr-3 h-5 w-5" />
                <a href="mailto:info@khandelwaldental.com" className="text-gray-700 hover:text-black transition-colors">info@khandelwaldental.com</a>
              </li>
              <li className="flex items-center">
                <Clock className="text-[#ff9800] mr-3 h-5 w-5" />
                <span className="text-gray-700">Mon - Sat: 9:00 AM - 8:00 PM</span>
              </li>
            </ul>
            
            {/* Google Maps Embed */}
            {/*<div className="mt-4 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.102210511112!2d77.3840935!3d28.5329971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce98fe70b1a23%3A0x897ff8026573240f!2sKhandelwal%20dental%20%26%20implant%20centre!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            </div>*/}
          </div>
        </div>
        
        {/* Copyright Section */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Khandelwal Dental & Implant Center. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;