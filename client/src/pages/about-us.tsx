import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Globe, Heart, Users, Award, Target } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Spiritual Connection",
      description: "We believe in creating authentic spiritual connections through meaningful travel experiences and traditional practices."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Community Building",
      description: "Building a community of spiritual seekers who support each other on their journey of self-discovery and growth."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Excellence in Service", 
      description: "Committed to providing exceptional service quality in all our spiritual tours, products, and sacred rituals."
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Cultural Preservation",
      description: "Preserving and promoting India's rich spiritual heritage through authentic experiences and traditional knowledge."
    }
  ];

  const milestones = [
    { year: "2020", event: "Shiva Sadhana Founded", description: "Started with a vision to connect people with spiritual traditions" },
    { year: "2021", event: "First International Tour", description: "Expanded services to include spiritual tours to Southeast Asia" },
    { year: "2022", event: "1000+ Happy Pilgrims", description: "Reached milestone of serving over 1000 spiritual seekers" },
    { year: "2023", event: "Shraddha Kriya Services", description: "Introduced specialized Pind Daan and ancestral ritual services" },
    { year: "2024", event: "Digital Platform Launch", description: "Launched comprehensive online platform for bookings and services" },
    { year: "2025", event: "Global Expansion", description: "Expanding spiritual tour services to multiple international destinations" }
  ];

  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">About Shiva Sadhana</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Your trusted spiritual partner in the journey of faith, culture, and transformative travel experiences. 
            Connecting hearts and souls with the divine essence of ancient wisdom.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-3xl font-serif font-bold mb-6 text-primary">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At Shiva Sadhana, our mission is to reconnect people with the roots of spirituality, tradition, and 
                conscious living by offering soulful journeys, sacred products, and holistic experiences. We strive to 
                preserve and promote the divine treasures of sacred places like Varanasi, Rishikesh, and Ayodhya, while 
                supporting spiritual seekers, travelers, and local communities through authentic services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We also offer international spiritual tours, meditation retreats in Varanasi, and traditional rituals 
                like Shraddha Kriya, ensuring every soul finds connection, peace, and purpose on their journey.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-3xl font-serif font-bold mb-6 text-primary">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To become a globally trusted spiritual and cultural brand that nurtures inner peace, preserves India's 
                sacred traditions, and empowers seekers to experience the divine in everyday life. We envision a world 
                where spirituality meets simplicity—where every journey to places like Varanasi and Ayodhya becomes a 
                path to transformation, connection, and deeper understanding of the self and the universe.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through our services, we aim to be a bridge between faith and fulfillment, tradition and tourism, and 
                India's spiritual heritage and the world.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Company Stats */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">3000+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">5+</div>
              <div className="text-muted-foreground">Years of Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Destinations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100+</div>
              <div className="text-muted-foreground">Spiritual Products</div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Our Journey */}
        <div className="mb-20">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-4 mb-8">
                <Badge variant="outline" className="text-primary border-primary font-semibold px-3 py-1">
                  {milestone.year}
                </Badge>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{milestone.event}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <Card className="shadow-lg">
          <CardContent className="p-8">
            <h2 className="text-3xl font-serif font-bold text-center mb-8">Connect With Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Head Office</h3>
                <p className="text-muted-foreground text-sm">
                  B-170/1?, Barbouri, Dr Usha Gupta Lane, Mahmoorganj, Varanasi – 221010, Uttar Pradesh, India
                </p>
              </div>
              
              <div className="text-center">
                <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-muted-foreground text-sm">
                  +91-9876543210<br />
                  +91-9876543211
                </p>
              </div>
              
              <div className="text-center">
                <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-muted-foreground text-sm">
                  team@shivasadhana.in<br />
                  info@shivasadhana.in
                </p>
              </div>
              
              <div className="text-center">
                <Globe className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Website</h3>
                <p className="text-muted-foreground text-sm">
                  www.shivasadhana.in<br />
                  Follow us on social media
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
