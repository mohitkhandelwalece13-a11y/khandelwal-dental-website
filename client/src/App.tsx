import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ServiceDetail from "@/pages/ServiceDetail";
import Services from "@/pages/Services";
import Gallery from "@/pages/Gallery";
import Testimonials from "@/pages/Testimonials";
import Blog from "@/pages/Blog";
import BlogDetail from "@/pages/BlogDetail";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Custom hook to scroll to top when route changes
function useScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/services/:serviceId" component={ServiceDetail} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Use the hook to scroll to top on route changes
  useScrollToTop();
  
  return (
    <div className="font-opensans text-gray-dark bg-white">
      <Navbar />
      <Router />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
