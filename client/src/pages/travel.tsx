import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import TourCard from "@/components/ui/tour-card";
import BookingModal from "@/components/modals/booking-modal";
import { TravelPackage } from "@shared/schema";
import { Search, Filter } from "lucide-react";

export default function Travel() {
  const [searchTerm, setSearchTerm] = useState("");
  const [destinationFilter, setDestinationFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  const { data: travelPackages = [], isLoading } = useQuery<TravelPackage[]>({
    queryKey: ['/api/travel'],
  });

  const filteredPackages = travelPackages.filter((pkg) => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.destination.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDestination = destinationFilter === "all" || 
                              (destinationFilter === "india" && pkg.destination.toLowerCase().includes("india")) ||
                              (destinationFilter === "international" && !pkg.destination.toLowerCase().includes("india"));
    
    const price = parseFloat(pkg.price);
    const matchesPrice = priceFilter === "all" ||
                        (priceFilter === "budget" && price < 20000) ||
                        (priceFilter === "mid" && price >= 20000 && price < 40000) ||
                        (priceFilter === "luxury" && price >= 40000);

    return matchesSearch && matchesDestination && matchesPrice;
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading travel packages...</p>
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
            <h1 className="text-4xl font-serif font-bold mb-4">Spiritual Travel Packages</h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Embark on transformative spiritual journeys to sacred destinations around the world. 
              Experience divine connections through carefully curated travel packages.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="bg-card p-6 rounded-lg shadow-lg mb-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search destinations or packages..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="travel-search"
                  />
                </div>
              </div>
              
              <Select value={destinationFilter} onValueChange={setDestinationFilter}>
                <SelectTrigger data-testid="destination-filter">
                  <SelectValue placeholder="Destination" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Destinations</SelectItem>
                  <SelectItem value="india">India</SelectItem>
                  <SelectItem value="international">International</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceFilter} onValueChange={setPriceFilter}>
                <SelectTrigger data-testid="price-filter">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="budget">Under ₹20,000</SelectItem>
                  <SelectItem value="mid">₹20,000 - ₹40,000</SelectItem>
                  <SelectItem value="luxury">Above ₹40,000</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Travel Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((travelPackage) => (
              <TourCard key={travelPackage.id} travelPackage={travelPackage} />
            ))}
          </div>

          {filteredPackages.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-xl font-semibold mb-2">No travel packages found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          )}

          {/* Featured Destinations */}
          <div className="mt-20">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Featured Destinations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="relative rounded-lg overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
                  alt="Sri Lanka spiritual tours" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-semibold mb-2">Sri Lanka</h3>
                    <p className="text-sm">Ancient Buddhist temples and meditation retreats</p>
                  </div>
                </div>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
                  alt="Malaysia cultural diversity" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-semibold mb-2">Malaysia</h3>
                    <p className="text-sm">Multi-cultural spiritual experiences and nature</p>
                  </div>
                </div>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
                  alt="Thailand meditation retreats" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-xl font-semibold mb-2">Thailand</h3>
                    <p className="text-sm">Buddhist monasteries and meditation centers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookingModal />
    </>
  );
}
