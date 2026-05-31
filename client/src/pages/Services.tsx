import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/constants";
import SectionHeader from "@/components/ui/section-header";

const Services = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Our Dental Services
            </h1>
            <div className="h-1 w-20 bg-[#ff9800] mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg opacity-90">
              Comprehensive dental care for you and your family
            </p>
          </div>
        </div>
      </section>

      {/* Services List Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Complete Range of Services"
            description="From general dentistry to specialized treatments, we provide all the dental care services you need under one roof."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div 
                key={service.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:transform hover:scale-105"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-poppins font-semibold text-xl text-primary mb-3">{service.title}</h3>
                  <p className="text-gray-medium mb-4">
                    {service.description}
                  </p>
                  <Link href={`/services/${service.id}`} className="text-[#ff9800] font-poppins font-medium inline-flex items-center">
                    Learn More <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/">
              <div className="inline-block">
                <Button className="bg-[#ff9800] shadow-xl border-2 border-primary hover:bg-primary text-white font-poppins font-semibold px-10 py-4 rounded-full transition-all transform hover:scale-105 text-lg flex items-center justify-center">
                  <ChevronLeft className="mr-2 h-5 w-5" /> 
                  <span>Back to Homepage</span>
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Additional Services Info */}
      <section className="py-16 md:py-20 bg-[#f5f7fa]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-poppins font-bold text-3xl text-center text-gray-dark mb-8">
              Why Choose Our Dental Services?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-poppins font-semibold text-xl text-primary mb-3">State-of-the-Art Technology</h3>
                <p className="text-gray-medium">
                  We utilize the latest dental technology and equipment to provide efficient, precise, and comfortable treatments.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-poppins font-semibold text-xl text-primary mb-3">Experienced Team</h3>
                <p className="text-gray-medium">
                  Our dental professionals have years of experience and regularly update their skills with continued education.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-poppins font-semibold text-xl text-primary mb-3">Comfortable Environment</h3>
                <p className="text-gray-medium">
                  Our clinic is designed to provide a relaxing and comfortable experience for all our patients.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-poppins font-semibold text-xl text-primary mb-3">Personalized Care</h3>
                <p className="text-gray-medium">
                  We develop individualized treatment plans tailored to each patient's specific dental health needs and goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;