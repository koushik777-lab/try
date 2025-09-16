import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useBooking } from "@/hooks/use-booking";
import { useAuth } from "@/hooks/use-auth";
import { MessageCircle, Loader2 } from "lucide-react";

export default function BookingModal() {
  const { 
    isOpen, 
    selectedService, 
    closeBookingModal, 
    submitBooking, 
    openWhatsApp, 
    isLoading 
  } = useBooking();
  
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: "",
    preferredDate: "",
    participants: 1,
    requirements: "",
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: `${user.firstName} ${user.lastName}`,
        email: user.email,
        phone: user.phone || "",
      }));
    }
  }, [user]);

  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({
        ...prev,
        serviceType: selectedService.type,
      }));
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const bookingData = {
      ...formData,
      userId: user?.id,
      serviceId: selectedService?.id,
      preferredDate: formData.preferredDate ? new Date(formData.preferredDate) : undefined,
    };

    await submitBooking(bookingData);
  };

  const handleWhatsAppClick = () => {
    const serviceName = selectedService?.name || formData.serviceType;
    const message = `Hi! I'm interested in booking ${serviceName}. 
    
Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
Preferred Date: ${formData.preferredDate || 'Not specified'}
Participants: ${formData.participants}
Requirements: ${formData.requirements || 'None'}

Please contact me to discuss further details.`;

    openWhatsApp(message);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'participants' ? parseInt(value) || 1 : value,
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeBookingModal}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Book Your Journey
            {selectedService?.name && (
              <span className="text-primary"> - {selectedService.name}</span>
            )}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                data-testid="booking-fullname"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleInputChange}
                data-testid="booking-phone"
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
              value={formData.email}
              onChange={handleInputChange}
              data-testid="booking-email"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="serviceType">Service Type *</Label>
              <Select 
                value={formData.serviceType} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, serviceType: value }))}
                required
              >
                <SelectTrigger data-testid="booking-service-type">
                  <SelectValue placeholder="Select Service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tour">Travel Package</SelectItem>
                  <SelectItem value="accommodation">Accommodation</SelectItem>
                  <SelectItem value="shraddha">Shraddha Kriya</SelectItem>
                  <SelectItem value="product">Product Purchase</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="preferredDate">Preferred Date</Label>
              <Input
                id="preferredDate"
                name="preferredDate"
                type="date"
                value={formData.preferredDate}
                onChange={handleInputChange}
                data-testid="booking-date"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="participants">Number of Participants</Label>
            <Input
              id="participants"
              name="participants"
              type="number"
              min="1"
              value={formData.participants}
              onChange={handleInputChange}
              data-testid="booking-participants"
            />
          </div>

          <div>
            <Label htmlFor="requirements">Special Requirements</Label>
            <Textarea
              id="requirements"
              name="requirements"
              rows={3}
              placeholder="Any specific requirements or questions..."
              value={formData.requirements}
              onChange={handleInputChange}
              data-testid="booking-requirements"
            />
          </div>

          <div className="flex space-x-4">
            <Button 
              type="submit" 
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isLoading}
              data-testid="booking-submit"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Enquiry
            </Button>
            <Button 
              type="button" 
              onClick={handleWhatsAppClick}
              className="flex-1 bg-green-600 text-white hover:bg-green-700"
              data-testid="booking-whatsapp"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
