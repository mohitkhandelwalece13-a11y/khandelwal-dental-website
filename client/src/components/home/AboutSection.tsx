import SectionHeader from "@/components/ui/section-header";
import { CLINIC_INFO } from "@/lib/constants";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="About Us"
          description="Learn about our clinic and the expert behind your beautiful smile."
        />

        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0 md:pr-12">
            <h3 className="font-poppins font-semibold text-2xl text-primary mb-4">Our Clinic</h3>
            <p className="text-gray-medium mb-6">
              Khandelwal Dental & Implant Center is a state-of-the-art dental facility committed to providing exceptional dental care using the latest technology and techniques. We believe in creating a comfortable and welcoming environment for all our patients.
            </p>
            <p className="text-gray-medium mb-6">
              Established with a vision to transform dental healthcare, our clinic combines modern amenities with compassionate care. From routine check-ups to complex dental procedures, we ensure the highest standards of hygiene and patient comfort.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-[#f5f7fa] p-4 rounded-lg">
                <div className="text-primary text-3xl font-bold">10+</div>
                <p className="text-gray-medium">Years Experience</p>
              </div>
              <div className="bg-[#f5f7fa] p-4 rounded-lg">
                <div className="text-primary text-3xl font-bold">5000+</div>
                <p className="text-gray-medium">Happy Patients</p>
              </div>
              <div className="bg-[#f5f7fa] p-4 rounded-lg">
                <div className="text-primary text-3xl font-bold">15+</div>
                <p className="text-gray-medium">Dental Services</p>
              </div>
              <div className="bg-[#f5f7fa] p-4 rounded-lg">
                <div className="text-primary text-3xl font-bold">100%</div>
                <p className="text-gray-medium">Patient Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="md:w-1/2">
            <div className="bg-[#f5f7fa] p-8 rounded-lg shadow-lg">
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
                  <img 
                    src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt={CLINIC_INFO.doctor} 
                    className="rounded-full w-48 h-48 object-cover mx-auto border-4 border-white shadow-md"
                  />
                </div>
                <div className="md:w-1/2">
                  <h3 className="font-poppins font-semibold text-2xl text-primary mb-3">{CLINIC_INFO.doctor}</h3>
                  <p className="text-gray-light mb-2">Dental Surgeon & Implantologist</p>
                  <div className="h-1 w-12 bg-[#ff9800] mb-4"></div>
                  <p className="text-gray-medium mb-4">
                    With over a decade of experience in dentistry, {CLINIC_INFO.doctor} is committed to providing comprehensive dental care with a gentle approach.
                  </p>
                  <div className="mt-6">
                    <h4 className="font-poppins font-medium text-gray-dark mb-2">Qualifications:</h4>
                    <ul className="list-disc list-inside text-gray-medium">
                      <li>BDS - Bachelor of Dental Surgery</li>
                      <li>MDS - Master of Dental Surgery</li>
                      <li>Specialist in Implantology</li>
                      <li>Advanced Training in Cosmetic Dentistry</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
