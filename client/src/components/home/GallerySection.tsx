import SectionHeader from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { GALLERY_IMAGES } from "@/lib/constants";
import { Link } from "wouter";

const GallerySection = () => {
  return (
    <section id="gallery" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Gallery"
          description="Take a visual tour of our modern clinic facilities and see the results of our dental work."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((image) => (
            <div 
              key={image.id}
              className="gallery-item overflow-hidden rounded-lg shadow-md cursor-pointer"
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/gallery">
            <Button className="inline-block bg-primary hover:bg-opacity-90 text-white font-poppins font-medium px-8 py-3 rounded-full transition-all transform hover:scale-105">
              View Full Gallery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
