import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ProductCard from "@/components/ui/product-card";
import { Product } from "@shared/schema";
import { Star } from "lucide-react";

export default function Store() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: selectedCategory === "all" ? ['/api/products'] : ['/api/products', selectedCategory],
    queryFn: selectedCategory === "all" 
      ? undefined 
      : () => fetch(`/api/products?category=${selectedCategory}`).then(res => res.json()),
  });

  const categories = [
    { id: "all", name: "All Products" },
    { id: "rudraksha", name: "Rudraksha" },
    { id: "handicraft", name: "Handicraft" },
    { id: "spiritual", name: "Spiritual Items" },
  ];

  const reviews = [
    {
      title: "Power of Rudraksha",
      content: "Genuine product. Started seeing changes in my mental clarity within a week.",
      author: "Vikram Chauhan",
      rating: 5,
    },
    {
      title: "Pure and Divine Experience",
      content: "All items were pure and nicely packed. This kit made my Kumbh experience complete.",
      author: "Aarti Joshi",
      rating: 5,
    },
    {
      title: "Complete and Thoughtful Kit",
      content: "Very nice kit, got everything I needed for Kumbh. Thank you Shiva Sadhana!",
      author: "Priya Sharma",
      rating: 5,
    },
  ];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Our Spiritual Products</h1>
          <p className="text-muted-foreground text-lg">Authentic spiritual items blessed for your spiritual journey</p>
        </div>

        {/* Product Categories */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-4 bg-muted rounded-lg p-1">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "ghost"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id ? "bg-primary text-primary-foreground" : ""}
                data-testid={`category-filter-${category.id}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground">Try selecting a different category</p>
          </div>
        )}

        {/* Customer Reviews Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="flex text-secondary">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <h4 className="font-semibold mb-2">{review.title}</h4>
                <p className="text-muted-foreground mb-4 italic">"{review.content}"</p>
                <div className="text-sm font-medium">— {review.author}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
