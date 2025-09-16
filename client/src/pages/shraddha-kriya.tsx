import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useBooking } from "@/hooks/use-booking";
import BookingModal from "@/components/modals/booking-modal";
import { MapPin, Clock, Users, Phone, Mail } from "lucide-react";

export default function ShraddhaKriya() {
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const { openBookingModal, submitEnquiry, isLoading } = useBooking();

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitEnquiry({
      name: `${contactForm.firstName} ${contactForm.lastName}`,
      email: contactForm.email,
      message: contactForm.message,
      serviceType: "shraddha",
      subject: "Pind Daan Service Enquiry",
    });
    setContactForm({ firstName: "", lastName: "", email: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleBookService = () => {
    openBookingModal({
      type: 'shraddha',
      name: 'Pind Daan Service in Varanasi',
      price: '9999',
    });
  };

  return (
    <>
      <div className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-serif font-bold mb-4">Pind Daan Service in Varanasi</h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Experience the sacred ritual of Pind Daan in the holy city of Varanasi, 
              helping your ancestors attain moksha and peace in their spiritual journey.
            </p>
          </div>

          {/* Hero Image */}
          <div className="mb-16 rounded-lg overflow-hidden shadow-xl">
            <img 
              src="https://pixabay.com/get/gc22c753277491e342886a038cbc278185e9d02e54f59fa10b05e755cdd545cfe9d82f83239d321eeaa6bfa91c75b9b8e4a2d7201b08ea4bea80b10e5150f27f0_1280.jpg"
              alt="Pind Daan ritual in Varanasi" 
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Service Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Contact Us For More Information</h3>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        value={contactForm.firstName}
                        onChange={handleInputChange}
                        data-testid="contact-firstname"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={contactForm.lastName}
                        onChange={handleInputChange}
                        data-testid="contact-lastname"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={handleInputChange}
                      data-testid="contact-email"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={contactForm.message}
                      onChange={handleInputChange}
                      data-testid="contact-message"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={isLoading}
                    data-testid="contact-submit"
                  >
                    Submit
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Tour Highlights */}
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Tour Highlights</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-primary mt-1 h-5 w-5" />
                    <div>
                      <strong>Pickup & Drop:</strong> From Hotel, Railway Station, or Airport
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-primary mt-1 h-5 w-5" />
                    <div>
                      <strong>Pind Daan Location:</strong> Kedar Ghat
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Users className="text-primary mt-1 h-5 w-5" />
                    <div>
                      <strong>Inclusions:</strong> Purohit + Pooja items arranged by us
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Clock className="text-primary mt-1 h-5 w-5" />
                    <div>
                      <strong>Ritual Duration:</strong> 3–4 Hours
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <strong className="block mb-3">Other Visits:</strong>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Kashi Vishwanath Temple</li>
                      <li>• Annapurna Devi Temple</li>
                      <li>• Tulsi Manas Mandir</li>
                      <li>• Sankat Mochan Hanuman Temple</li>
                      <li>• Durga Kund Temple</li>
                      <li>• Banaras Hindu University (BHU)</li>
                    </ul>
                  </div>
                  
                  <div className="mt-6 p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold mb-2">Optional:</h4>
                    <ul className="text-muted-foreground">
                      <li>• Asthi Visarjan</li>
                      <li>• Accommodation, meals & travel arrangements can be added upon request</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pricing and Booking */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg mb-16">
            <div className="text-center">
              <h3 className="text-2xl font-semibold mb-4">Package Pricing</h3>
              <div className="text-4xl font-bold text-primary mb-4">₹9,999/-</div>
              <p className="text-muted-foreground mb-6">Basic Rituals Package</p>
              <Button 
                onClick={handleBookService}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 text-lg"
                data-testid="book-shraddha-service"
              >
                Book Shraddha Kriya Service
              </Button>
            </div>
          </div>

          {/* Information Sections */}
          <div className="space-y-12">
            {/* Importance Section */}
            <div className="prose max-w-none">
              <h2 className="text-3xl font-serif font-bold mb-6">Importance of Doing Pind Daan in Varanasi</h2>
              <img 
                src="https://pixabay.com/get/gbd05b77899e82075e6bc69a9537e8fded01fb7a9a97f86c32fbbc61d77f36fe969346e0bd2b15d19a792b89b09f3c74061462f760ba9d911293bda63a940f5d7_1280.jpg"
                alt="Pind Daan Services in Varanasi" 
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <p className="text-muted-foreground leading-relaxed">
                Pind Daan in Varanasi is considered as the path of salvation and it is believed that ancestors get ultimate 
                satisfaction if pind daan is performed at Kashi. The city is known for many Pundits and Acharayas who are 
                expert in Pind daan and other related rituals. Pinddaan in Banaras is generally performed at the Ganga Ghats. 
                We provide excellent packages for travel as well as Pinddaan in the city where our pandas ensure that your 
                prayers reach the destination as they guide you with traditional wisdom and authentic rituals.
              </p>
            </div>
            
            {/* Who Can Perform Section */}
            <div className="prose max-w-none">
              <h3 className="text-2xl font-semibold mb-4">Who Can Perform Pind Daan in Varanasi?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Pind Daan is generally performed by the eldest son of the family, but in case there is no male member 
                available in the family, females can also perform the rituals. It is believed that Sita mata from 
                Ramayana had done Pind Daan for king Dashratha. This ritual is an important ceremony for all who wish 
                to honour their ancestors and seek their blessings for a peaceful and prosperous life.
              </p>
            </div>
            
            {/* Procedure Section */}
            <div className="prose max-w-none">
              <h3 className="text-2xl font-semibold mb-4">Procedure in Varanasi Pind Daan</h3>
              <p className="text-muted-foreground leading-relaxed">
                While performing the ritual on the first day, the devotees should take a holy bath in the Ganga and 
                one has to give Sankalp, Guruvarn & Barni, before performing Pooja. When you book Pind Daan service 
                with Shiva Sadhana, we take care of Pandit arrangement according to your requirement along with the 
                samagri which is required for Pind Daan.
              </p>
            </div>
          </div>
        </div>
      </div>

      <BookingModal />
    </>
  );
}
