import { Link } from "wouter";
import { ChevronLeft, Star, StarHalf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TESTIMONIALS } from "@/lib/constants";
import SectionHeader from "@/components/ui/section-header";

// Additional testimonials for the dedicated page
const ADDITIONAL_TESTIMONIALS = [
  {
    id: 4,
    name: "Vikram Mehta",
    role: "Cosmetic Dentistry Patient",
    content: "I had been self-conscious about my smile for years due to discolored and slightly misaligned teeth. Dr. Neha recommended porcelain veneers, and the results are beyond my expectations. The entire team was professional, and I felt comfortable throughout the entire process.",
    image: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 5
  },
  {
    id: 5,
    name: "Shweta Gupta",
    role: "Teeth Whitening Patient",
    content: "I had my teeth whitening done at Khandelwal Dental and the results are amazing! My teeth are noticeably whiter after just one session. The staff was very friendly and made sure I was comfortable throughout the procedure.",
    image: "https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 5
  },
  {
    id: 6,
    name: "Karan Sharma",
    role: "Orthodontic Treatment Patient",
    content: "I completed my clear aligner treatment last month and couldn't be happier with the results. Dr. Neha and her team were thorough in explaining the process and guiding me throughout my treatment journey. Highly recommend!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.5
  },
  {
    id: 7,
    name: "Nisha Kapoor",
    role: "Dental Implant Patient",
    content: "After losing a tooth in an accident, I was worried about my smile being permanently affected. Dr. Neha explained the dental implant process clearly and performed the procedure with great care. Now my smile is completely restored and no one can tell I ever lost a tooth!",
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 5
  },
  {
    id: 8,
    name: "Rajiv Malhotra",
    role: "Root Canal Patient",
    content: "I was extremely anxious about getting a root canal, but Dr. Neha and her team made it completely painless. They were patient with my fears and took the time to make sure I was comfortable. The procedure was much easier than I expected and saved my tooth!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.5
  }
];

// Combine original and additional testimonials
const ALL_TESTIMONIALS = [...TESTIMONIALS, ...ADDITIONAL_TESTIMONIALS];

const Testimonials = () => {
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
    <main>
      {/* Hero Section */}
      <section className="relative bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Patient Testimonials
            </h1>
            <div className="h-1 w-20 bg-[#ff9800] mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg opacity-90">
              Hear what our patients have to say about their experience at Khandelwal Dental & Implant Center
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="What Our Patients Say"
            description="Real experiences from real patients who have trusted us with their dental health"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-[#f5f7fa] p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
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

      {/* Video Testimonials Section */}
      <section className="py-16 md:py-20 bg-[#f5f7fa]">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Video Testimonials"
            description="Watch our patients share their experience and results"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center p-6">
                  <p className="text-gray-500 mb-2">Video testimonial placeholder</p>
                  <p className="text-gray-400 text-sm">(Video content would be embedded here)</p>
                </div>
              </div>
              <h3 className="font-poppins font-semibold text-lg text-primary">Dental Implant Journey</h3>
              <p className="text-gray-medium text-sm">Anil Kumar shares his experience with dental implants</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center p-6">
                  <p className="text-gray-500 mb-2">Video testimonial placeholder</p>
                  <p className="text-gray-400 text-sm">(Video content would be embedded here)</p>
                </div>
              </div>
              <h3 className="font-poppins font-semibold text-lg text-primary">Smile Makeover Results</h3>
              <p className="text-gray-medium text-sm">Meena Patel shows her before and after transformation</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center p-6">
                  <p className="text-gray-500 mb-2">Video testimonial placeholder</p>
                  <p className="text-gray-400 text-sm">(Video content would be embedded here)</p>
                </div>
              </div>
              <h3 className="font-poppins font-semibold text-lg text-primary">Orthodontic Treatment Experience</h3>
              <p className="text-gray-medium text-sm">Rohit Verma discusses his clear aligner treatment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Write a Testimonial Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-[#f5f7fa] p-8 rounded-lg shadow-md">
            <h2 className="font-poppins font-bold text-2xl text-primary mb-4 text-center">Share Your Experience</h2>
            <p className="text-gray-medium mb-6 text-center">
              We value your feedback! If you've been a patient at Khandelwal Dental & Implant Center, we'd love to hear about your experience.
            </p>
            <Button className="w-full bg-[#ff9800] hover:bg-opacity-90 text-white font-poppins font-medium py-3 rounded-lg transition-colors flex items-center justify-center">
              <span>Write a Testimonial</span>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Testimonials;