import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Star, 
  Wifi, 
  Car, 
  Coffee, 
  Utensils,
  ChevronLeft, 
  ChevronRight,
  Eye
} from "lucide-react";
import { Accommodation } from "@shared/schema";
import { useBooking } from "@/hooks/use-booking";

interface AccommodationCardProps {
  accommodation: Accommodation;
}

export default function AccommodationCard({ accommodation }: AccommodationCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { openBookingModal } = useBooking();

  const images = accommodation.imageUrls || [accommodation.imageUrls?.[0] || ""];
  const amenities = accommodation.amenities || [];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleBookNow = () => {
    openBookingModal({
      type: 'accommodation',
      id: accommodation.id,
      name: accommodation.name,
      price: accommodation.pricePerNight,
    });
  };

  const getAmenityIcon = (amenity: string) => {
    const lowerAmenity = amenity.toLowerCase();
    if (lowerAmenity.includes('wifi')) return <Wifi className="h-4 w-4" />;
    if (lowerAmenity.includes('parking') || lowerAmenity.includes('car')) return <Car className="h-4 w-4" />;
    if (lowerAmenity.includes('breakfast') || lowerAmenity.includes('meal')) return <Utensils className="h-4 w-4" />;
    if (lowerAmenity.includes('coffee') || lowerAmenity.includes('tea')) return <Coffee className="h-4 w-4" />;
    return <span className="w-4 h-4 bg-primary rounded-full text-xs flex items-center justify-center text-white">•</span>;
  };

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
      {/* Image Carousel */}
      <div className="relative h-64 bg-gray-200">
        {images.length > 0 ? (
          <>
            <img 
              src={images[currentImageIndex]} 
              alt={`${accommodation.name} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            {images.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                  onClick={prevImage}
                  data-testid={`prev-image-${accommodation.id}`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
                  onClick={nextImage}
                  data-testid={`next-image-${accommodation.id}`}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  {images.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <Eye className="h-8 w-8" />
          </div>
        )}
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary text-primary-foreground">
            {accommodation.rating} ★
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-center text-muted-foreground mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{accommodation.location}</span>
        </div>
        
        <h3 className="text-xl font-semibold mb-2">{accommodation.name}</h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {accommodation.description}
        </p>

        {/* Amenities */}
        {amenities.length > 0 && (
          <div className="mb-4">
            <h4 className="font-medium mb-2">Amenities:</h4>
            <div className="flex flex-wrap gap-2">
              {amenities.slice(0, 4).map((amenity, index) => (
                <div key={index} className="flex items-center space-x-1 text-sm text-muted-foreground">
                  {getAmenityIcon(amenity)}
                  <span>{amenity}</span>
                </div>
              ))}
              {amenities.length > 4 && (
                <span className="text-sm text-primary">+{amenities.length - 4} more</span>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-primary">
              ₹{parseFloat(accommodation.pricePerNight).toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground ml-1">per night</span>
          </div>
          <Button 
            onClick={handleBookNow}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid={`book-accommodation-${accommodation.id}`}
          >
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
