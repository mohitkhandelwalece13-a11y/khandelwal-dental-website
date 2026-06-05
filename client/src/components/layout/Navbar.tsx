import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '/Users/mohitkhandelwal/Documents/logo.svg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Detect scroll to add shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on location change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Scroll to section function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -100; // Header height offset
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center">
              <img src={Logo} alt="Khandelwal Dental Logo" className="h-10 w-auto" />
              <span className="text-primary font-poppins font-bold text-2xl ml-2">
                <span className="text-[#ff9800]">Khandelwal</span> Dental
              </span>
            </Link>
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/">
              <span className={`nav-link font-poppins font-medium cursor-pointer ${location === '/' ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
                Home
              </span>
            </Link>
            <a 
              href="#about" 
              onClick={(e) => { 
                e.preventDefault(); 
                if (location === '/') {
                  scrollToSection('about');
                } else {
                  window.location.href = '/#about';
                }
              }}
              className="nav-link text-gray-medium hover:text-primary font-poppins font-medium transition-colors"
            >
              About
            </a>
            <div className="relative group">
              <Link href="/services">
                <span className={`nav-link font-poppins font-medium cursor-pointer ${location === '/services' || location.startsWith('/services/') ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
                  Services
                </span>
              </Link>
            </div>
            <Link href="/gallery">
              <span className={`nav-link font-poppins font-medium cursor-pointer ${location === '/gallery' ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
                Gallery
              </span>
            </Link>
            <Link href="/testimonials">
              <span className={`nav-link font-poppins font-medium cursor-pointer ${location === '/testimonials' ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
                Testimonials
              </span>
            </Link>
            <Link href="/blog">
              <span className={`nav-link font-poppins font-medium cursor-pointer ${location === '/blog' || location.startsWith('/blog/') ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
                Blog
              </span>
            </Link>
            <a 
              href="#contact" 
              onClick={(e) => { 
                e.preventDefault(); 
                if (location === '/') {
                  scrollToSection('contact');
                } else {
                  window.location.href = '/#contact';
                }
              }}
              className="nav-link text-gray-medium hover:text-primary font-poppins font-medium transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <Button 
            onClick={() => {
              if (location === '/') {
                scrollToSection('appointment');
              } else {
                window.location.href = '/#appointment';
              }
            }} 
            className="hidden md:block bg-[#ff9800] hover:bg-opacity-90 text-white font-poppins font-medium px-6 py-2 rounded-full transition-all transform hover:scale-105"
          >
            Book Appointment
          </Button>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-dark focus:outline-none" onClick={toggleMenu}>
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white shadow-lg absolute w-full transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="container mx-auto px-4 py-3">
          <Link href="/">
            <span className={`block py-3 font-poppins font-medium border-b border-gray-100 cursor-pointer ${location === '/' ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
              Home
            </span>
          </Link>
          <a 
            href="#about" 
            onClick={(e) => { 
              e.preventDefault(); 
              if (location === '/') {
                scrollToSection('about');
              } else {
                window.location.href = '/#about';
              }
            }}
            className="block py-3 text-gray-medium hover:text-primary font-poppins font-medium border-b border-gray-100 transition-colors"
          >
            About
          </a>
          <Link href="/services">
            <span className={`block py-3 font-poppins font-medium border-b border-gray-100 cursor-pointer ${location === '/services' || location.startsWith('/services/') ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
              Services
            </span>
          </Link>
          <Link href="/gallery">
            <span className={`block py-3 font-poppins font-medium border-b border-gray-100 cursor-pointer ${location === '/gallery' ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
              Gallery
            </span>
          </Link>
          <Link href="/testimonials">
            <span className={`block py-3 font-poppins font-medium border-b border-gray-100 cursor-pointer ${location === '/testimonials' ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
              Testimonials
            </span>
          </Link>
          <Link href="/blog">
            <span className={`block py-3 font-poppins font-medium border-b border-gray-100 cursor-pointer ${location === '/blog' || location.startsWith('/blog/') ? 'text-primary' : 'text-gray-medium hover:text-primary transition-colors'}`}>
              Blog
            </span>
          </Link>
          <a 
            href="#contact" 
            onClick={(e) => { 
              e.preventDefault(); 
              if (location === '/') {
                scrollToSection('contact');
              } else {
                window.location.href = '/#contact';
              }
            }}
            className="block py-3 text-gray-medium hover:text-primary font-poppins font-medium border-b border-gray-100 transition-colors"
          >
            Contact
          </a>
          <Button 
            onClick={() => {
              if (location === '/') {
                scrollToSection('appointment');
              } else {
                window.location.href = '/#appointment';
              }
            }} 
            className="block w-full py-3 text-center bg-[#ff9800] text-white font-poppins font-medium my-3 rounded-full"
          >
            Book Appointment
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
