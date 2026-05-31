import { useEffect, useState } from 'react';
import { useParams, Link } from 'wouter';
import { ChevronLeft, Clock, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SERVICES, CLINIC_INFO } from '@/lib/constants';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const [service, setService] = useState<typeof SERVICES[0] | undefined>(undefined);
  
  // Function to scroll to appointment section when "Book Appointment" is clicked
  const scrollToAppointment = () => {
    // Navigate to homepage first
    window.location.href = '/#appointment';
  };

  useEffect(() => {
    // Find the service by ID from the URL parameter
    const foundService = SERVICES.find(s => s.id.toString() === serviceId);
    setService(foundService);
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return (
      <div className="container mx-auto px-4 py-16 md:py-24 text-center">
        <h2 className="font-poppins font-bold text-3xl md:text-4xl text-gray-dark mb-6">Service Not Found</h2>
        <p className="text-gray-medium mb-8">The service you're looking for doesn't seem to exist.</p>
        <Link href="/">
          <div className="inline-block">
            <Button className="bg-[#ff9800] shadow-xl border-2 border-primary hover:bg-primary text-white font-poppins font-semibold px-10 py-4 rounded-full transition-all transform hover:scale-105 text-lg flex items-center justify-center">
              <ChevronLeft className="mr-2 h-5 w-5" /> 
              <span>Return to Homepage</span>
            </Button>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              {service.title}
            </h1>
            <div className="h-1 w-20 bg-[#ff9800] mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg opacity-90">
              Expert {service.title} at Khandelwal Dental & Implant Center by {CLINIC_INFO.doctor}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Main Content */}
            <div className="md:w-2/3">
              <div className="mb-8">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-auto rounded-lg shadow-md" 
                />
              </div>
              
              <h2 className="font-poppins font-semibold text-2xl text-primary mb-4">
                About {service.title}
              </h2>
              <p className="text-gray-medium mb-6">
                {service.description}
              </p>

              {/* Extended service description - customized for each service */}
              {serviceId === '1' && (
                <>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Why Choose Dental Implants?
                  </h3>
                  <p className="text-gray-medium mb-4">
                    Dental implants are the gold standard for replacing missing teeth. Unlike dentures or bridges, implants provide a permanent solution that looks, feels, and functions like natural teeth. The implant post acts as an artificial tooth root, stimulating the jawbone and preventing bone loss.
                  </p>
                  <p className="text-gray-medium mb-6">
                    At Khandelwal Dental & Implant Center, we use the latest implant technology and techniques to ensure optimal results with minimal discomfort. Our implants are designed to last a lifetime with proper care.
                  </p>
                  
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    The Implant Procedure
                  </h3>
                  <div className="mb-6">
                    <p className="text-gray-medium mb-4">Our dental implant process typically involves:</p>
                    <ul className="list-disc list-inside text-gray-medium space-y-2 ml-4">
                      <li>Comprehensive consultation and treatment planning</li>
                      <li>Implant placement surgery (minimally invasive techniques)</li>
                      <li>Healing period (osseointegration)</li>
                      <li>Abutment placement</li>
                      <li>Custom crown design and placement</li>
                      <li>Follow-up care and maintenance guidance</li>
                    </ul>
                  </div>
                </>
              )}
              
              {serviceId === '2' && (
                <>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Our Cosmetic Dentistry Services
                  </h3>
                  <p className="text-gray-medium mb-4">
                    Cosmetic dentistry focuses on improving the appearance of your smile. At Khandelwal Dental & Implant Center, we offer a comprehensive range of cosmetic dental procedures tailored to your specific needs and goals.
                  </p>
                  <div className="mb-6">
                    <ul className="list-disc list-inside text-gray-medium space-y-2 ml-4">
                      <li><span className="font-medium">Teeth Whitening:</span> Professional whitening treatments that provide dramatic results.</li>
                      <li><span className="font-medium">Porcelain Veneers:</span> Custom-made shells that cover the front surface of teeth to improve appearance.</li>
                      <li><span className="font-medium">Dental Bonding:</span> Repair of chipped or cracked teeth using tooth-colored resin.</li>
                      <li><span className="font-medium">Smile Makeovers:</span> Comprehensive treatment plans combining multiple procedures.</li>
                      <li><span className="font-medium">Gum Contouring:</span> Reshaping of the gumline to improve the symmetry of your smile.</li>
                    </ul>
                  </div>
                </>
              )}
              
              {serviceId === '3' && (
                <>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Modern Root Canal Treatment
                  </h3>
                  <p className="text-gray-medium mb-4">
                    Root canal treatment is necessary when the pulp, the soft tissue inside the root canal, becomes inflamed or infected. This inflammation or infection can have a variety of causes, including deep decay, repeated dental procedures on the tooth, or a crack or chip in the tooth.
                  </p>
                  <p className="text-gray-medium mb-4">
                    At Khandelwal Dental & Implant Center, we use advanced technology and techniques to make root canal treatments as comfortable and efficient as possible. Our approach focuses on preserving your natural tooth and relieving pain.
                  </p>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    The Root Canal Process
                  </h3>
                  <div className="mb-6">
                    <p className="text-gray-medium mb-4">Our root canal procedure includes:</p>
                    <ul className="list-disc list-inside text-gray-medium space-y-2 ml-4">
                      <li>Thorough examination and diagnosis</li>
                      <li>Local anesthesia to ensure comfort</li>
                      <li>Removal of infected pulp</li>
                      <li>Cleaning and shaping of the canal</li>
                      <li>Filling and sealing the canal</li>
                      <li>Restoration with a crown or filling</li>
                    </ul>
                  </div>
                </>
              )}
              
              {serviceId === '4' && (
                <>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Orthodontic Solutions for All Ages
                  </h3>
                  <p className="text-gray-medium mb-4">
                    Orthodontic treatment is not just for adolescents. At Khandelwal Dental & Implant Center, we offer orthodontic solutions for patients of all ages. Whether you're looking to straighten your teeth for aesthetic reasons or to correct bite issues, we have the expertise and technology to help.
                  </p>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Our Orthodontic Options
                  </h3>
                  <div className="mb-6">
                    <ul className="list-disc list-inside text-gray-medium space-y-2 ml-4">
                      <li><span className="font-medium">Traditional Metal Braces:</span> Effective for complex alignment issues.</li>
                      <li><span className="font-medium">Ceramic Braces:</span> Less visible than metal braces, ideal for aesthetic concerns.</li>
                      <li><span className="font-medium">Clear Aligners:</span> Removable, transparent aligners customized for your teeth.</li>
                      <li><span className="font-medium">Retainers:</span> Maintain the new position of your teeth after treatment.</li>
                    </ul>
                  </div>
                </>
              )}
              
              {serviceId === '5' && (
                <>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Professional Teeth Whitening
                  </h3>
                  <p className="text-gray-medium mb-4">
                    Despite regular brushing and flossing, teeth can become stained or discolored over time due to factors like coffee, tea, wine, tobacco, certain medications, or simply aging. Professional teeth whitening offers a safe and effective solution to restore your bright, white smile.
                  </p>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Our Whitening Options
                  </h3>
                  <div className="mb-6">
                    <ul className="list-disc list-inside text-gray-medium space-y-2 ml-4">
                      <li><span className="font-medium">In-Office Whitening:</span> Provides dramatic results in just one visit using professional-grade whitening agents.</li>
                      <li><span className="font-medium">Take-Home Whitening Kits:</span> Custom-made trays with professional whitening gel for convenient use at home.</li>
                    </ul>
                  </div>
                  <p className="text-gray-medium mt-4">
                    All our whitening treatments are supervised by our experienced dental team to ensure safety and optimal results. We'll evaluate your oral health before recommending the most suitable whitening option for you.
                  </p>
                </>
              )}
              
              {serviceId === '6' && (
                <>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Child-Friendly Dental Care
                  </h3>
                  <p className="text-gray-medium mb-4">
                    At Khandelwal Dental & Implant Center, we understand that early dental experiences shape children's attitudes toward oral health for life. Our pediatric dentistry services are designed to make dental visits enjoyable and stress-free for our youngest patients while establishing good oral hygiene habits.
                  </p>
                  <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                    Our Pediatric Services
                  </h3>
                  <div className="mb-6">
                    <ul className="list-disc list-inside text-gray-medium space-y-2 ml-4">
                      <li><span className="font-medium">Regular Check-ups and Cleanings:</span> Gentle examinations in a child-friendly environment.</li>
                      <li><span className="font-medium">Preventive Care:</span> Fluoride treatments and dental sealants to protect against decay.</li>
                      <li><span className="font-medium">Early Orthodontic Assessment:</span> Evaluation of dental development and potential future needs.</li>
                      <li><span className="font-medium">Cavity Treatment:</span> Painless fillings for children using kid-friendly techniques.</li>
                      <li><span className="font-medium">Dental Education:</span> Age-appropriate guidance on brushing, flossing, and diet.</li>
                    </ul>
                  </div>
                </>
              )}

              {/* Common sections for all services */}
              <h3 className="font-poppins font-semibold text-xl text-gray-dark mt-8 mb-3">
                Why Choose Us for {service.title}?
              </h3>
              <div className="mb-6">
                <ul className="list-disc list-inside text-gray-medium space-y-2 ml-4">
                  <li>Advanced technology and equipment for optimal results</li>
                  <li>Experienced team led by {CLINIC_INFO.doctor}, specializing in {service.title}</li>
                  <li>Comfortable, pain-free procedures with patient comfort as a priority</li>
                  <li>Personalized treatment plans tailored to your specific needs</li>
                  <li>Comprehensive follow-up care and maintenance guidance</li>
                </ul>
              </div>

              <div className="mt-10">
                <h3 className="font-poppins font-semibold text-xl text-gray-dark mb-3">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-[#f5f7fa] rounded-lg">
                    <h4 className="font-poppins font-medium text-primary mb-2">How long does the procedure take?</h4>
                    <p className="text-gray-medium">The duration varies depending on your specific case. During your consultation, we'll provide a detailed timeline for your treatment.</p>
                  </div>
                  <div className="p-4 bg-[#f5f7fa] rounded-lg">
                    <h4 className="font-poppins font-medium text-primary mb-2">Is the procedure painful?</h4>
                    <p className="text-gray-medium">We prioritize your comfort and use the latest techniques to minimize discomfort. Most patients report little to no pain during their treatment.</p>
                  </div>
                  <div className="p-4 bg-[#f5f7fa] rounded-lg">
                    <h4 className="font-poppins font-medium text-primary mb-2">What is the recovery time?</h4>
                    <p className="text-gray-medium">Recovery time varies by procedure and individual. We'll provide detailed post-treatment care instructions to ensure a smooth recovery.</p>
                  </div>
                  <div className="p-4 bg-[#f5f7fa] rounded-lg">
                    <h4 className="font-poppins font-medium text-primary mb-2">How much does it cost?</h4>
                    <p className="text-gray-medium">The cost depends on your specific treatment needs. We offer a consultation to provide a detailed quote and discuss payment options.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 text-center">
                <div className="inline-block">
                  <Button 
                    onClick={scrollToAppointment}
                    className="bg-[#ff9800] hover:bg-opacity-90 text-white font-poppins font-medium px-8 py-4 rounded-full text-center transition-all transform hover:scale-105 text-lg flex items-center justify-center"
                  >
                    <span>Book Your Consultation</span>
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="md:w-1/3">
              {/* Contact Card */}
              <div className="bg-[#f5f7fa] p-6 rounded-lg shadow-md mb-8">
                <h3 className="font-poppins font-semibold text-xl text-primary mb-4">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="text-[#ff9800] mr-3 h-5 w-5" />
                    <div>
                      <p className="font-poppins font-medium">{CLINIC_INFO.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="text-[#ff9800] mr-3 h-5 w-5" />
                    <div>
                      <p className="text-gray-medium text-sm">Working Hours</p>
                      <p className="font-poppins font-medium">{CLINIC_INFO.workingHours.weekdays.split(':')[0]}</p>
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={scrollToAppointment}
                  className="w-full mt-4 bg-primary hover:bg-opacity-90 text-white font-poppins font-medium py-2 rounded-lg transition-colors flex items-center justify-center"
                >
                  <span>Book Appointment</span>
                </Button>
              </div>
              
              {/* Other Services */}
              <div className="bg-[#f5f7fa] p-6 rounded-lg shadow-md">
                <h3 className="font-poppins font-semibold text-xl text-primary mb-4">Other Services</h3>
                <ul className="space-y-3">
                  {SERVICES.filter(s => s.id.toString() !== serviceId).map((otherService) => (
                    <li key={otherService.id} className="border-b border-gray-200 pb-2">
                      <Link href={`/services/${otherService.id}`} className="text-gray-medium hover:text-primary transition-colors">
                        {otherService.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetail;