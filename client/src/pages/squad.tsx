import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Mail, Linkedin, Twitter, Star } from "lucide-react";

export default function Squad() {
  const teamMembers = [
    {
      name: "Acharya Rajesh Sharma",
      role: "Spiritual Guide & Founder",
      location: "Varanasi, India",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=300&h=300&fit=crop&crop=face",
      expertise: ["Vedic Rituals", "Pind Daan", "Spiritual Counseling"],
      experience: "25+ Years",
      description: "Master of ancient Vedic traditions with deep knowledge of spiritual practices and sacred rituals. Guides pilgrims on their spiritual journey with wisdom and compassion.",
      email: "rajesh@shivasadhana.in"
    },
    {
      name: "Priya Agarwal",
      role: "Travel Operations Manager",
      location: "New Delhi, India",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=300&h=300&fit=crop&crop=face",
      expertise: ["Tour Planning", "International Travel", "Customer Relations"],
      experience: "12+ Years",
      description: "Expert in crafting transformative spiritual journeys with attention to every detail. Ensures seamless travel experiences for spiritual seekers worldwide.",
      email: "priya@shivasadhana.in"
    },
    {
      name: "Dr. Vikram Singh",
      role: "Cultural Heritage Consultant",
      location: "Rishikesh, India",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=300&h=300&fit=crop&crop=face",
      expertise: ["Indian Philosophy", "Meditation", "Yoga Traditions"],
      experience: "18+ Years",
      description: "Scholar of Indian philosophy and meditation practices. Brings deep understanding of spiritual traditions to create authentic cultural experiences.",
      email: "vikram@shivasadhana.in"
    },
    {
      name: "Anjali Deshmukh",
      role: "Product Curation Specialist",
      location: "Mumbai, India",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=300&h=300&fit=crop&crop=face",
      expertise: ["Spiritual Products", "Rudraksha Authentication", "Quality Assurance"],
      experience: "10+ Years",
      description: "Expert in authentic spiritual products with focus on quality and traditional craftsmanship. Ensures every product meets the highest spiritual and quality standards.",
      email: "anjali@shivasadhana.in"
    },
    {
      name: "Ravi Mehta",
      role: "Customer Experience Lead",
      location: "Bangalore, India",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=300&h=300&fit=crop&crop=face",
      expertise: ["Customer Service", "Digital Experience", "Support Systems"],
      experience: "8+ Years",
      description: "Dedicated to providing exceptional customer service and ensuring every spiritual seeker receives personalized attention and support throughout their journey.",
      email: "ravi@shivasadhana.in"
    },
    {
      name: "Meera Krishnan",
      role: "Content & Cultural Researcher",
      location: "Chennai, India",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&w=300&h=300&fit=crop&crop=face",
      expertise: ["Cultural Research", "Content Creation", "Spiritual Writing"],
      experience: "7+ Years",
      description: "Researcher and writer specializing in Indian spiritual traditions. Creates authentic content that educates and inspires spiritual seekers on their path.",
      email: "meera@shivasadhana.in"
    }
  ];

  const advisors = [
    {
      name: "Swami Dharmananda",
      role: "Spiritual Advisor",
      expertise: "Vedanta Philosophy, Meditation",
      description: "Renowned spiritual teacher and author of several books on Vedantic philosophy and meditation practices."
    },
    {
      name: "Dr. Kamala Devi",
      role: "Cultural Advisor",
      expertise: "Indian Art & Culture, Sacred Traditions",
      description: "Professor emeritus specializing in Indian cultural heritage and sacred architectural traditions."
    }
  ];

  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Meet Our Sadhana Squad</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Our dedicated team of spiritual guides, travel experts, and cultural specialists who are passionate about 
            creating authentic and transformative experiences for every spiritual seeker.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">
                      {member.experience}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  
                  <div className="flex items-center text-muted-foreground mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{member.location}</span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {member.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Expertise:</h4>
                    <div className="flex flex-wrap gap-1">
                      {member.expertise.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <a 
                      href={`mailto:${member.email}`}
                      className="flex items-center text-primary hover:text-primary/80"
                      data-testid={`email-${member.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <Mail className="h-4 w-4 mr-1" />
                      <span className="text-sm">Contact</span>
                    </a>
                    
                    <div className="flex space-x-2">
                      <button className="text-muted-foreground hover:text-primary">
                        <Linkedin className="h-4 w-4" />
                      </button>
                      <button className="text-muted-foreground hover:text-primary">
                        <Twitter className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advisors Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Spiritual Advisors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advisors.map((advisor, index) => (
              <Card key={index} className="shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Star className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-1">{advisor.name}</h3>
                      <p className="text-primary font-medium mb-2">{advisor.role}</p>
                      <p className="text-sm text-muted-foreground mb-3">{advisor.expertise}</p>
                      <p className="text-muted-foreground">{advisor.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg">
          <h2 className="text-3xl font-serif font-bold text-center mb-8">What Drives Our Squad</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🕉️</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Spiritual Authenticity</h3>
              <p className="text-muted-foreground text-sm">
                Commitment to preserving and sharing authentic spiritual traditions with respect and reverence.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Compassionate Service</h3>
              <p className="text-muted-foreground text-sm">
                Serving every spiritual seeker with genuine care, understanding, and personalized attention.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Excellence in Experience</h3>
              <p className="text-muted-foreground text-sm">
                Creating transformative experiences that leave lasting positive impact on every participant.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
