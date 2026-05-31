import SectionHeader from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { Star, StarHalf } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { Link } from "wouter";

const TestimonialsSection = () => {
  // Function to render star ratings
  const renderRating = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center mb-4">
        <div className="text-[#ff9800]">
          {[...Array(fullStars)].map((_, i) => (
            <Star key={i} className="inline-block fill-current" />
          ))}
          {hasHalfStar && <StarHalf className="inline-block fill-current" />}
        </div>
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-[#f5f7fa]">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Patient Testimonials"
          description="Hear what our patients have to say about their experience at Khandelwal Dental & Implant Center."
        />

        <div className="testimonial-slider relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                {renderRating(testimonial.rating)}
                <p className="text-gray-medium italic mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-poppins font-medium text-primary">{testimonial.name}</h4>
                    <p className="text-gray-light text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/testimonials">
              <Button 
                variant="outline"
                className="inline-block bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white font-poppins font-medium px-8 py-3 rounded-full transition-colors"
              >
                View All Testimonials
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
