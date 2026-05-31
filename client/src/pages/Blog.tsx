import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, User, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/constants";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Extract unique categories from blog posts
  const categories = Array.from(new Set(BLOG_POSTS.map(post => post.category)));

  // Filter blog posts based on search query and selected category
  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Our Dental Blog
            </h1>
            <div className="h-1 w-20 bg-[#ff9800] mx-auto mt-4 mb-6"></div>
            <p className="max-w-2xl mx-auto text-lg opacity-90">
              Expert insights, tips, and advice on dental health and treatments from Dr. Neha Garg and the Khandelwal Dental & Implant Center team.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-10 bg-[#f5f7fa]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search articles..."
                className="pl-10 h-12 rounded-full bg-white shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
            
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                className={`rounded-full text-sm ${selectedCategory === null ? "bg-primary text-white" : ""}`}
                onClick={() => setSelectedCategory(null)}
              >
                All Articles
              </Button>
              
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`rounded-full text-sm ${selectedCategory === category ? "bg-primary text-white" : ""}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <div 
                  key={post.id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="h-52 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-medium mb-3">
                      <span className="flex items-center">
                        <Calendar className="mr-1 h-4 w-4" /> {post.date}
                      </span>
                      <span className="flex items-center">
                        <User className="mr-1 h-4 w-4" /> {post.author}
                      </span>
                    </div>
                    <span className="inline-block bg-primary/10 text-primary text-xs px-3 py-1 rounded-full mb-3">
                      {post.category}
                    </span>
                    <h2 className="font-poppins font-semibold text-xl text-gray-dark mb-3 line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-gray-medium mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Link href={`/blog/${post.slug}`}>
                      <Button variant="link" className="text-primary p-0 h-auto font-medium flex items-center">
                        <span>Read More</span> <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-2xl font-poppins font-semibold mb-2">No results found</h3>
              <p className="text-gray-medium mb-6">
                We couldn't find any articles matching your search criteria.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory(null);
                }}
                className="bg-primary hover:bg-opacity-90 text-white flex items-center justify-center"
              >
                <span>View All Articles</span>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-poppins font-bold text-2xl md:text-3xl mb-4">
              Subscribe to Our Dental Newsletter
            </h2>
            <p className="mb-8 opacity-90">
              Stay updated with the latest dental tips, treatments, and clinic news
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <Input 
                type="email" 
                placeholder="Your email address" 
                className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button className="bg-[#ff9800] hover:bg-opacity-90 text-white font-poppins font-medium px-6 h-12 rounded-full transition-all transform hover:scale-105 flex items-center justify-center">
                <span>Subscribe</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;