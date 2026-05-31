import SectionHeader from "@/components/ui/section-header";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Linkedin, Star } from "lucide-react";
import { CLINIC_INFO } from "@/lib/constants";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Contact Us"
          description="Have questions or need assistance? Reach out to us and we'll be happy to help."
        />

        <div className="flex flex-col lg:flex-row items-stretch bg-[#f5f7fa] rounded-lg overflow-hidden shadow-lg">
          <div className="lg:w-1/2 p-8">
            <h3 className="font-poppins font-semibold text-2xl text-gray-800 mb-6">Get in Touch</h3>
            
            <div className="space-y-6">
              {/* Location with Directions Link */}
              <div className="flex items-start">
                <div className="bg-[#ff9800] bg-opacity-10 p-3 rounded-full mr-4">
                  <MapPin className="text-[#ff9800] h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-poppins font-medium text-gray-800 mb-1">Our Location</h4>
                  <p className="text-gray-600">
                    Market Shramik Kunj, Sector 110, Noida
                  </p>
                  <a 
                    href="https://maps.google.com/?q=Khandelwal+dental+%26+implant+centre"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ff9800] hover:text-[#e68a00] inline-flex items-center mt-1 text-sm transition-colors"
                  >
                    View on Google Maps
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
              
              {/* Phone Numbers */}
              <div className="flex items-start">
                <div className="bg-[#ff9800] bg-opacity-10 p-3 rounded-full mr-4">
                  <Phone className="text-[#ff9800] h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-poppins font-medium text-gray-800 mb-1">Phone Number</h4>
                  <a href="tel:+919131463405" className="text-gray-600 hover:text-[#ff9800] block transition-colors">
                    +91 9131463405
                  </a>
                  <a href="tel:+919876543211" className="text-gray-600 hover:text-[#ff9800] block transition-colors">
                    +91 98765 43211
                  </a>
                </div>
              </div>
              
              {/* Email Addresses */}
              <div className="flex items-start">
                <div className="bg-[#ff9800] bg-opacity-10 p-3 rounded-full mr-4">
                  <Mail className="text-[#ff9800] h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-poppins font-medium text-gray-800 mb-1">Email Address</h4>
                  <a href="mailto:info@khandelwaldental.com" className="text-gray-600 hover:text-[#ff9800] block transition-colors">
                    info@khandelwaldental.com
                  </a>
                  <a href="mailto:appointments@khandelwaldental.com" className="text-gray-600 hover:text-[#ff9800] block transition-colors">
                    appointments@khandelwaldental.com
                  </a>
                </div>
              </div>
              
              {/* Working Hours */}
              <div className="flex items-start">
                <div className="bg-[#ff9800] bg-opacity-10 p-3 rounded-full mr-4">
                  <Clock className="text-[#ff9800] h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-poppins font-medium text-gray-800 mb-1">Working Hours</h4>
                  <p className="text-gray-600">Monday to Saturday: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-600">Sunday: 10:00 AM - 4:00 PM (Emergency Only)</p>
                </div>
              </div>
              
              {/* Social Media */}
              <div className="mt-8">
                <h4 className="font-poppins font-medium text-gray-800 mb-3">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href={CLINIC_INFO.socialMedia.facebook} className="bg-[#ff9800] hover:bg-[#e68a00] text-white p-3 rounded-full transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a href={CLINIC_INFO.socialMedia.instagram} className="bg-[#ff9800] hover:bg-[#e68a00] text-white p-3 rounded-full transition-colors">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href={CLINIC_INFO.socialMedia.twitter} className="bg-[#ff9800] hover:bg-[#e68a00] text-white p-3 rounded-full transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a href={CLINIC_INFO.socialMedia.linkedin} className="bg-[#ff9800] hover:bg-[#e68a00] text-white p-3 rounded-full transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map Section */}
          <div className="lg:w-1/2">
            <div className="h-full w-full">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.102210511112!2d77.3840935!3d28.5329971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce98fe70b1a23%3A0x897ff8026573240f!2sKhandelwal%20dental%20%26%20implant%20centre!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
                title="Khandelwal Dental & Implant Center Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
          {/*
          <div className="lg:w-1/2">
            <div className="h-full w-full relative">
              <div className="absolute top-4 left-4 z-10 bg-white p-2 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-[#ff9800] h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-800 font-medium ml-2">4.9 (83 reviews)</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">Khandelwal dental & implant centre</p>
              </div>
              
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.102210511112!2d77.3840935!3d28.5329971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce98fe70b1a23%3A0x897ff8026573240f!2sKhandelwal%20dental%20%26%20implant%20centre!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="Khandelwal Dental & Implant Center Location"
              ></iframe>
            </div>
          </div>*/}
    </section>
  );
};

export default ContactSection;