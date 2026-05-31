import SectionHeader from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { Link } from "wouter";

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-[#f5f7fa]">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Our Services"
          description="We provide a comprehensive range of dental services to meet all your dental health needs."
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
          <Link href="/services">
            <Button className="inline-block bg-primary hover:bg-opacity-90 text-white font-poppins font-medium px-8 py-3 rounded-full transition-all transform hover:scale-105">
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
