import { useEffect } from "react";
import { Link, useParams, useLocation } from "wouter";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BLOG_POSTS } from "@/lib/constants";

const BlogDetail = () => {
  const { slug } = useParams();
  const [, setLocation] = useLocation();
  
  // Find the blog post with the matching slug
  const blogPost = BLOG_POSTS.find((post) => post.slug === slug);
  
  // If blog post not found, redirect to the blog list page
  useEffect(() => {
    if (!blogPost) {
      setLocation("/blog");
    }
  }, [blogPost, setLocation]);
  
  // If no blog post found, return null (will redirect)
  if (!blogPost) {
    return null;
  }
  
  // Get related posts (same category, excluding current post)
  const relatedPosts = BLOG_POSTS
    .filter((post) => post.category === blogPost.category && post.id !== blogPost.id)
    .slice(0, 3);
  
  return (
    <main>
      {/* Hero Section with Blog Image */}
      <section className="relative bg-primary py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <Link href="/blog">
              <span className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors cursor-pointer">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
              </span>
            </Link>
            <h1 className="font-poppins font-bold text-2xl md:text-3xl lg:text-4xl mb-4 max-w-4xl mx-auto">
              {blogPost.title}
            </h1>
            <div className="h-1 w-20 bg-[#ff9800] mx-auto mt-4 mb-6"></div>
            <div className="flex flex-wrap justify-center items-center gap-4 text-sm opacity-80">
              <span className="flex items-center">
                <User className="mr-2 h-4 w-4" /> {blogPost.author}
              </span>
              <span className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" /> {blogPost.date}
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-white text-xs">
                {blogPost.category}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="relative -mt-10 mb-10 container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
            <img 
              src={blogPost.image} 
              alt={blogPost.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-blue prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: blogPost.content }} />
            
            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-2">
                <Tag className="h-4 w-4 text-primary" />
                {blogPost.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="bg-gray-100 px-3 py-1 rounded-full text-gray-medium text-xs hover:bg-primary hover:text-white transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-10 md:py-16 bg-[#f5f7fa]">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-poppins font-bold text-2xl md:text-3xl text-gray-dark mb-8 text-center">
                Related Articles
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((post) => (
                  <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1">
                    <div className="h-40 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-poppins font-semibold text-lg text-gray-dark mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-medium text-sm mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <Link href={`/blog/${post.slug}`}>
                        <Button variant="link" className="text-primary p-0 h-auto font-medium">
                          Read Article
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to Blog List */}
      <section className="py-10 text-center">
        <Link href="/blog">
          <div className="inline-block">
            <Button className="bg-primary hover:bg-opacity-90 text-white font-poppins font-medium px-8 py-3 rounded-full transition-all transform hover:scale-105 flex items-center justify-center">
              <ArrowLeft className="mr-2 h-4 w-4" /> 
              <span>Back to Blog List</span>
            </Button>
          </div>
        </Link>
      </section>
    </main>
  );
};

export default BlogDetail;