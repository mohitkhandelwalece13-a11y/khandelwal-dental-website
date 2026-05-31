import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from "@/lib/constants";
import SectionHeader from "@/components/ui/section-header";
import { useState, useEffect } from "react";

// Define the additional images with categories
const additionalImages = [
  {
    id: 7,
    alt: "Patient consultation",
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "our-team"
  },
  {
    id: 8,
    alt: "Dental tools and equipment",
    src: "https://images.unsplash.com/photo-1590424693420-7857fc396626?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "dental-treatments"
  },
  {
    id: 9,
    alt: "Smiling woman after treatment",
    src: "https://images.unsplash.com/photo-1623682687826-fe33109a0e24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "patient-smiles"
  },
  {
    id: 10,
    alt: "Dentist examining patient",
    src: "https://images.unsplash.com/photo-1465939168568-9c6761c6d6d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "our-team"
  },
  {
    id: 11,
    alt: "Teeth whitening procedure",
    src: "https://images.unsplash.com/photo-1581585099372-ba7c187be09f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "dental-treatments"
  },
  {
    id: 12,
    alt: "Modern dental chair",
    src: "https://images.unsplash.com/photo-1575470180257-7183ddca731c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "clinic-facilities"
  },
  {
    id: 13,
    alt: "Before and after orthodontic treatment",
    src: "https://images.unsplash.com/photo-1606265752439-1f18756aa8ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "before-after"
  },
  {
    id: 14,
    alt: "Before and after dental restoration",
    src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "before-after"
  }
];

// Combine all images
const allImages = [...GALLERY_IMAGES, ...additionalImages];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<{id: number, src: string, alt: string, category?: string} | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredImages, setFilteredImages] = useState(allImages);
  
  // Function to handle image click to open the modal
  const openModal = (image: typeof filteredImages[0]) => {
    setSelectedImage(image);
  };
  
  // Function to close the modal
  const closeModal = () => {
    setSelectedImage(null);
  };

  // Filter images when category changes
  useEffect(() => {
    if (selectedCategory) {
      setFilteredImages(allImages.filter(image => image.category === selectedCategory));
    } else {
      setFilteredImages(allImages);
    }
  }, [selectedCategory]);

  // Set category handler
  const handleCategoryClick = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      // If clicking the active category, deselect it (show all)
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Our Gallery
            </h1>
            <div className="h-1 w-20 bg-[#ff9800] mx-auto mt-4 mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg opacity-90">
              Take a tour of our modern clinic and see our work
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section - Moved to top for better usability */}
      <section className="py-8 md:py-12 bg-[#f5f7fa]">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Gallery Categories"
            description="Browse our gallery by categories to find specific images"
          />
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {GALLERY_CATEGORIES.map((category) => (
              <Button 
                key={category.id}
                className={`${
                  selectedCategory === category.id 
                    ? "bg-primary text-white" 
                    : "bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white"
                } font-poppins font-medium px-6 py-2 rounded-full transition-colors`}
                onClick={() => handleCategoryClick(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Clinic & Cases Gallery"
            description={selectedCategory 
              ? `Showing ${GALLERY_CATEGORIES.find(c => c.id === selectedCategory)?.name || ''} images` 
              : "Browse through images of our state-of-the-art clinic, treatments, and happy patients."
            }
          />

          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredImages.map((image) => (
                <div 
                  key={image.id}
                  className="gallery-item overflow-hidden rounded-lg shadow-md cursor-pointer transition-transform hover:scale-105"
                  onClick={() => openModal(image)}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-64 object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No images found in this category.</p>
            </div>
          )}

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

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-5xl w-full">
            <button 
              className="absolute top-4 right-4 bg-white rounded-full p-2 text-gray-dark hover:text-primary transition-colors"
              onClick={closeModal}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt} 
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 font-poppins">{selectedImage.alt}</p>
            {selectedImage.category && (
              <p className="text-gray-300 text-center mt-2 font-poppins">
                Category: {GALLERY_CATEGORIES.find(c => c.id === selectedImage.category)?.name}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

export default Gallery;