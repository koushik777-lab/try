import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Article } from "@shared/schema";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function Articles() {
  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading articles...</p>
        </div>
      </div>
    );
  }

  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Spiritual Insights & Articles</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Discover wisdom, spiritual insights, and cultural knowledge through our carefully curated articles 
            on sacred traditions, pilgrimage experiences, and spiritual practices.
          </p>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-16">
            <h2 className="text-2xl font-semibold mb-8">Featured Article</h2>
            <Card className="overflow-hidden shadow-xl">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img 
                    src={featuredArticle.imageUrl || "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?ixlib=rb-4.0.3&w=600&h=400&fit=crop"} 
                    alt={featuredArticle.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <Badge className="mb-4">Featured</Badge>
                  <h3 className="text-2xl font-bold mb-4">{featuredArticle.title}</h3>
                  
                  <div className="flex items-center space-x-4 text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span className="text-sm">
                        {featuredArticle.createdAt ? new Date(featuredArticle.createdAt).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span className="text-sm">Shiva Sadhana Team</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 line-clamp-4">
                    {featuredArticle.excerpt || featuredArticle.content.substring(0, 200) + "..."}
                  </p>
                  
                  <Link 
                    href={`/articles/${featuredArticle.slug}`}
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                    data-testid={`read-article-${featuredArticle.slug}`}
                  >
                    Read Full Article
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Other Articles */}
        {otherArticles.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold mb-8">Recent Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherArticles.map((article) => (
                <Card key={article.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative h-48">
                    <img 
                      src={article.imageUrl || "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?ixlib=rb-4.0.3&w=400&h=300&fit=crop"} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 text-muted-foreground mb-3">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span className="text-xs">
                          {article.createdAt ? new Date(article.createdAt).toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        <span className="text-xs">Shiva Sadhana</span>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold mb-3 line-clamp-2">{article.title}</h3>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {article.excerpt || article.content.substring(0, 150) + "..."}
                    </p>
                    
                    <Link 
                      href={`/articles/${article.slug}`}
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm"
                      data-testid={`read-article-${article.slug}`}
                    >
                      Read More
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {articles.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold mb-2">No articles available</h3>
            <p className="text-muted-foreground">Check back soon for new spiritual insights and articles.</p>
          </div>
        )}

        {/* Categories Section */}
        <div className="mt-20">
          <h2 className="text-2xl font-semibold mb-8">Explore Topics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Spiritual Practices", icon: "🧘" },
              { name: "Sacred Places", icon: "🏛️" },
              { name: "Cultural Traditions", icon: "🎭" },
              { name: "Pilgrimage Stories", icon: "🚶" },
              { name: "Meditation & Yoga", icon: "🕉️" },
              { name: "Festival Celebrations", icon: "🎉" },
              { name: "Ancient Wisdom", icon: "📜" },
              { name: "Travel Insights", icon: "✈️" }
            ].map((category, index) => (
              <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">{category.icon}</div>
                <h3 className="font-medium text-sm">{category.name}</h3>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
