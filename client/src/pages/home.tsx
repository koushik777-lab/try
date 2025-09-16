import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { useBooking } from "@/hooks/use-booking";
import { TravelPackage } from "@shared/schema";
import BookingModal from "@/components/modals/booking-modal";
import { Star, Shield, Award, Headphones, Lock } from "lucide-react";

export default function Home() {
  const { openBookingModal } = useBooking();

  const { data: travelPackages = [] } = useQuery<TravelPackage[]>({
    queryKey: ['/api/travel'],
  });

  const featuredPackages = travelPackages.slice(0, 4);

  const testimonials = [
    {
      name: "Vikram Singh",
      role: "Travel Enthusiast",
      content: "Professional service with a personal touch. This tour made my vacation unforgettable.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=50&h=50&fit=crop&crop=face"
    },
    {
      name: "Priya Sharma", 
      role: "Spiritual Seeker",
      content: "The trip was incredibly well-organized, and every detail was thoughtfully planned. Highly recommend!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=50&h=50&fit=crop&crop=face"
    },
    {
      name: "Anjali Deshmukh",
      role: "Pilgrim", 
      content: "Everything from booking to the trip itself was seamless. Truly a memorable journey.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=50&h=50&fit=crop&crop=face"
    },
    {
      name: "Ravi Mehta",
      role: "Devotee",
      content: "A wonderful experience! The team was supportive, and the service exceeded my expectations.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=50&h=50&fit=crop&crop=face"
    }
  ];

  const galleryImages = [
    "https://pixabay.com/get/gc73c28359bfbcf87e8e5dafeb7293512a25253deb2f01892405d21ac5723fbf8f3e94bb3444dfa014b04d6fed640fd30433ff05d856d845d6726a868fc56c62a_1280.jpg",
    "https://images.unsplash.com/photo-1545389336-cf090694435e?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
    "https://pixabay.com/get/g638c97478fca327e4c8c1380d4b8507c78bdb281ea1f3213f7a6262f4455a9be547390d1c22491be1a7b6cb631deb4b71b8d8a962acaac251c06e5fbcda9f1d6_1280.jpg",
    "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?ixlib=rb-4.0.3&w=300&h=300&fit=crop"
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-bg min-h-screen flex items-center justify-center text-center text-white relative">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="mb-8">
            <span className="text-6xl om-symbol">🕉️</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">Begin Your Journey</h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">with Peace & Serenity</h1>
          <Button 
            onClick={() => openBookingModal()}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 rounded-lg text-xl font-semibold transition-all transform hover:scale-105"
            data-testid="hero-book-now"
          >
            Book Now
          </Button>
        </div>
      </section>

      {/* Tour Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Most Popular Tour Services</h2>
            <p className="text-muted-foreground text-lg">Experience top-notch quality and trusted services at the best price with 100% safety</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredPackages.map((pkg) => (
              <Card key={pkg.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img 
                  src={pkg.imageUrl} 
                  alt={pkg.name}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{pkg.name}</h3>
                  <p className="text-muted-foreground mb-4">{pkg.destination}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">
                      ₹{parseFloat(pkg.price).toLocaleString()}
                    </span>
                    <Button 
                      onClick={() => openBookingModal({ 
                        type: 'tour', 
                        id: pkg.id, 
                        name: pkg.name, 
                        price: pkg.price 
                      })}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      data-testid={`book-tour-${pkg.id}`}
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Why Choose Us?</h2>
            <p className="text-muted-foreground text-lg">Building success on the foundation of serenity and balance</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Consumer Trust</h3>
              <p className="text-muted-foreground">Our services are trusted by consumers, ensuring reliability and peace of mind.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Assurance</h3>
              <p className="text-muted-foreground">We ensure top-notch quality in all our services for your satisfaction.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Customer Service</h3>
              <p className="text-muted-foreground">We provide dedicated 24/7 support to ensure a seamless experience for all our customers.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure Transactions</h3>
              <p className="text-muted-foreground">Our platform guarantees secure payments and transactions for your peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">What Our Customers Say</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="flex text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Some Highlights</h2>
            <p className="text-muted-foreground text-lg">Captured moments from our spiritual journeys</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg">
                <img 
                  src={image} 
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingModal />
    </>
  );
}
