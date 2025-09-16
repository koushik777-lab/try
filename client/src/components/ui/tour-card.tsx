import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users, Star } from "lucide-react";
import { TravelPackage } from "@shared/schema";
import { useBooking } from "@/hooks/use-booking";

interface TourCardProps {
  travelPackage: TravelPackage;
}

export default function TourCard({ travelPackage }: TourCardProps) {
  const { openBookingModal } = useBooking();

  const handleBookNow = () => {
    openBookingModal({
      type: 'tour',
      id: travelPackage.id,
      name: travelPackage.name,
      price: travelPackage.price,
    });
  };

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="relative">
        <img 
          src={travelPackage.imageUrl} 
          alt={travelPackage.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary text-primary-foreground">
            {travelPackage.duration}
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-center text-muted-foreground mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{travelPackage.destination}</span>
        </div>
        
        <h3 className="text-xl font-semibold mb-2">{travelPackage.name}</h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {travelPackage.description}
        </p>

        {travelPackage.highlights && travelPackage.highlights.length > 0 && (
          <div className="mb-4">
            <h4 className="font-medium mb-2">Highlights:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              {travelPackage.highlights.slice(0, 3).map((highlight, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-1 h-1 bg-primary rounded-full mr-2"></span>
                  {highlight}
                </li>
              ))}
              {travelPackage.highlights.length > 3 && (
                <li className="text-primary">
                  +{travelPackage.highlights.length - 3} more highlights
                </li>
              )}
            </ul>
          </div>
        )}

        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-primary">
              ₹{parseFloat(travelPackage.price).toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground ml-1">per person</span>
          </div>
          <Button 
            onClick={handleBookNow}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid={`book-tour-${travelPackage.id}`}
          >
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
