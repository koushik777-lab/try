import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AccommodationCard from "@/components/ui/accommodation-card";
import BookingModal from "@/components/modals/booking-modal";
import { Accommodation } from "@shared/schema";
import { Search, MapPin } from "lucide-react";

export default function AccommodationPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  const { data: accommodations = [], isLoading } = useQuery<Accommodation[]>({
    queryKey: ['/api/accommodations'],
  });

  const filteredAccommodations = accommodations.filter((acc) => {
    const matchesSearch = acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         acc.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLocation = locationFilter === "all" || 
                           acc.location.toLowerCase().includes(locationFilter.toLowerCase());
    
    const price = parseFloat(acc.pricePerNight);
    const matchesPrice = priceFilter === "all" ||
                        (priceFilter === "budget" && price < 3000) ||
                        (priceFilter === "mid" && price >= 3000 && price < 6000) ||
                        (priceFilter === "luxury" && price >= 6000);

    return matchesSearch && matchesLocation && matchesPrice;
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading accommodations...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-serif font-bold mb-4">Spiritual Accommodations</h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Find peaceful and comfortable accommodations for your spiritual journey. 
              From traditional ashrams to modern retreat centers, discover the perfect place to rest and rejuvenate.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="bg-card p-6 rounded-lg shadow-lg mb-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search accommodations or locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="accommodation-search"
                  />
                </div>
              </div>
              
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger data-testid="location-filter">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="rishikesh">Rishikesh</SelectItem>
                  <SelectItem value="varanasi">Varanasi</SelectItem>
                  <SelectItem value="dharamshala">Dharamshala</SelectItem>
                  <SelectItem value="goa">Goa</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceFilter} onValueChange={setPriceFilter}>
                <SelectTrigger data-testid="price-filter">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="budget">Under ₹3,000</SelectItem>
                  <SelectItem value="mid">₹3,000 - ₹6,000</SelectItem>
                  <SelectItem value="luxury">Above ₹6,000</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Accommodations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAccommodations.map((accommodation) => (
              <AccommodationCard key={accommodation.id} accommodation={accommodation} />
            ))}
          </div>

          {filteredAccommodations.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-xl font-semibold mb-2">No accommodations found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          )}

          {/* Featured Locations */}
          <div className="mt-20">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Featured Spiritual Destinations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: "Rishikesh",
                  description: "Yoga capital of the world",
                  image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&w=300&h=200&fit=crop"
                },
                {
                  name: "Varanasi", 
                  description: "Spiritual capital of India",
                  image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?ixlib=rb-4.0.3&w=300&h=200&fit=crop"
                },
                {
                  name: "Dharamshala",
                  description: "Himalayan meditation retreat",
                  image: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?ixlib=rb-4.0.3&w=300&h=200&fit=crop"
                },
                {
                  name: "Goa",
                  description: "Beachside spiritual centers",
                  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&w=300&h=200&fit=crop"
                }
              ].map((location, index) => (
                <div key={index} className="relative rounded-lg overflow-hidden shadow-lg">
                  <img 
                    src={location.image}
                    alt={location.name} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end">
                    <div className="p-4 text-white">
                      <h3 className="text-lg font-semibold mb-1">{location.name}</h3>
                      <p className="text-sm">{location.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BookingModal />
    </>
  );
}
