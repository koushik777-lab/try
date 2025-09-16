import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, ShoppingCart } from "lucide-react";
import { Product } from "@shared/schema";
import { useBooking } from "@/hooks/use-booking";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { openBookingModal } = useBooking();

  const handleAddToCart = () => {
    // TODO: Implement cart functionality
    console.log('Add to cart:', product.id);
  };

  const handleBuyNow = () => {
    openBookingModal({
      type: 'product',
      id: product.id,
      name: product.name,
      price: product.price,
    });
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100)
    : 0;

  return (
    <Card className="product-card overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="relative">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {discountPercentage > 0 && (
            <Badge variant="destructive" className="text-xs font-medium">
              {discountPercentage}% OFF
            </Badge>
          )}
          {product.category && (
            <Badge variant="secondary" className="text-xs">
              {product.category.toUpperCase()}
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-4 right-4 ${isWishlisted ? 'text-red-500' : 'text-gray-500'} hover:text-red-500`}
          onClick={() => setIsWishlisted(!isWishlisted)}
          data-testid={`wishlist-${product.id}`}
        >
          <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </Button>
      </div>

      <CardContent className="p-6">
        <div className="text-sm text-muted-foreground mb-2 capitalize">
          {product.category}
        </div>
        
        <h3 className="text-xl font-semibold mb-2 line-clamp-2">{product.name}</h3>
        
        <div className="flex items-center mb-3">
          <div className="flex text-secondary text-sm">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-4 w-4 ${i < Math.floor(parseFloat(product.rating || '5')) ? 'fill-current' : ''}`} 
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-muted-foreground">
            {product.rating} out of 5
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            {product.originalPrice && (
              <span className="text-lg line-through text-muted-foreground">
                ₹{parseFloat(product.originalPrice).toLocaleString()}
              </span>
            )}
            <span className="text-2xl font-bold text-primary">
              ₹{parseFloat(product.price).toLocaleString()}
            </span>
          </div>
        </div>

        <div className="text-sm text-muted-foreground mb-4">
          Stock: {product.stock} available
        </div>

        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            onClick={handleAddToCart}
            className="flex-1"
            data-testid={`add-to-cart-${product.id}`}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
          <Button 
            onClick={handleBuyNow}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid={`buy-now-${product.id}`}
          >
            Buy Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
