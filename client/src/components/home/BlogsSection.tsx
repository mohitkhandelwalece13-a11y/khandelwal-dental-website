import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { BLOG_POSTS } from "@/lib/constants";

const BlogsSection = () => {
  // Display only the 3 most recent blog posts on the home page
  const recentPosts = BLOG_POSTS.slice(0, 3);
  
  return (
    <section id="blog" className="py-16 md:py-24 bg-[#f5f7fa]">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Dental Blog & News"
          description="Stay informed with the latest dental health tips, innovations in dental care, and news from our clinic."
          className="mb-12"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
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
                <span className="inline-block bg-primary/10 text-primary text-xs px-3 py-1 rounded-full mb-3">
                  {post.category}
                </span>
                <h3 className="font-poppins font-semibold text-xl text-gray-dark mb-3 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-medium mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-medium">{post.date}</span>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="link" className="text-primary p-0 h-auto font-medium">
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link href="/blog">
            <Button className="bg-primary hover:bg-opacity-90 text-white font-poppins font-medium px-8 py-3 rounded-full transition-all transform hover:scale-105">
              View All Blog Posts
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogsSection;