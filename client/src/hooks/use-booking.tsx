import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { InsertBooking } from "@shared/schema";

export function useBooking() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<{
    type: string;
    id?: string;
    name?: string;
    price?: string;
  } | null>(null);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const bookingMutation = useMutation({
    mutationFn: async (bookingData: InsertBooking) => {
      const response = await apiRequest('POST', '/api/bookings', bookingData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Submitted!",
        description: "Your booking enquiry has been submitted successfully. We will contact you soon.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      setIsOpen(false);
    },
    onError: (error: any) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const enquiryMutation = useMutation({
    mutationFn: async (enquiryData: any) => {
      const response = await apiRequest('POST', '/api/enquiries', enquiryData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Enquiry Submitted!",
        description: "Thank you for your enquiry. We will get back to you soon.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/enquiries'] });
    },
    onError: (error: any) => {
      toast({
        title: "Enquiry Failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    },
  });

  const openBookingModal = (service?: { type: string; id?: string; name?: string; price?: string }) => {
    setSelectedService(service || null);
    setIsOpen(true);
  };

  const closeBookingModal = () => {
    setIsOpen(false);
    setSelectedService(null);
  };

  const submitBooking = async (bookingData: InsertBooking) => {
    await bookingMutation.mutateAsync(bookingData);
  };

  const submitEnquiry = async (enquiryData: any) => {
    await enquiryMutation.mutateAsync(enquiryData);
  };

  const openWhatsApp = (message: string) => {
    const phoneNumber = "+919876543210"; // Replace with actual WhatsApp number
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return {
    isOpen,
    selectedService,
    openBookingModal,
    closeBookingModal,
    submitBooking,
    submitEnquiry,
    openWhatsApp,
    isLoading: bookingMutation.isPending || enquiryMutation.isPending,
  };
}
