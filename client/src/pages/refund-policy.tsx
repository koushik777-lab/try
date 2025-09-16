import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, AlertCircle, Mail } from "lucide-react";

export default function RefundPolicy() {
  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Refund Policy</h1>
          <p className="text-muted-foreground text-lg">
            At Shiva Sadhana, we are committed to delivering spiritual products, services, and experiences that truly connect with your soul. 
            Your satisfaction and trust are sacred to us.
          </p>
          <Badge variant="outline" className="mt-4">
            Last Updated: January 2025
          </Badge>
        </div>

        {/* Introduction */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <p className="text-muted-foreground leading-relaxed">
              This Refund Policy outlines the terms under which refunds may be issued and ensures transparency in all our transactions. 
              We aim to provide spiritual experiences that resonate with your journey while maintaining fair business practices.
            </p>
          </CardContent>
        </Card>

        {/* Eligibility for Refund */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
              <h2 className="text-2xl font-bold text-primary">1. Eligibility for Refund</h2>
            </div>
            
            <p className="text-muted-foreground mb-4">You are eligible for a refund under the following conditions:</p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    You requested a <strong>cancellation within 24 hours</strong> of placing your order (before shipment or service initiation).
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    You received a <strong>damaged, defective, or incorrect product</strong>.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    The product or service <strong>did not match the description</strong> provided on our website.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    The <strong>online service or consultation was not delivered</strong> due to a technical or scheduling fault from our side.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Non-Refundable Items */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <XCircle className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-2xl font-bold text-primary">2. Non-Refundable Items and Services</h2>
            </div>
            
            <p className="text-muted-foreground mb-4">We do not offer refunds for:</p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    <strong>Digital downloads</strong> (e.g., e-books, PDFs, guided meditations) once delivered.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    <strong>Custom-made or personalized items</strong> (e.g., personalized pooja items, name-engraved mala).
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    <strong>Services already delivered</strong> (e.g., spiritual consultations, pooja performed).
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    <strong>Products damaged due to customer mishandling</strong>.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeframe for Refund */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <Clock className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-2xl font-bold text-primary">3. Timeframe for Requesting a Refund</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    Refund requests must be submitted <strong>within 7 days</strong> of receiving the product or service.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    Beyond this period, we will not be able to process your refund request.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Refund Process */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <AlertCircle className="h-6 w-6 text-orange-600 mr-2" />
              <h2 className="text-2xl font-bold text-primary">4. Refund Process</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2">Step 1: Contact Us</h4>
                <p className="text-muted-foreground">
                  Email us at <a href="mailto:team@shivasadhana.in" className="text-primary hover:text-primary/80">team@shivasadhana.in</a> with 
                  your order details, reason for refund, and supporting documentation (photos, screenshots, etc.).
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Step 2: Review & Approval</h4>
                <p className="text-muted-foreground">
                  Our team will review your request within 2-3 business days and notify you of the approval or denial of your refund.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Step 3: Processing</h4>
                <p className="text-muted-foreground">
                  If approved, your refund will be processed within 5-7 business days to the original payment method.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Step 4: Return Shipping (if applicable)</h4>
                <p className="text-muted-foreground">
                  For physical products, you may need to return the item. Return shipping costs will be covered by us if the return 
                  is due to our error.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Travel & Accommodation Refunds */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">5. Travel & Accommodation Refunds</h2>
            
            <div className="bg-muted p-4 rounded-lg mb-4">
              <h4 className="font-semibold mb-2">Cancellation Policy:</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li><strong>30+ days before travel:</strong> Full refund minus processing fees</li>
                <li><strong>15-29 days before travel:</strong> 75% refund</li>
                <li><strong>7-14 days before travel:</strong> 50% refund</li>
                <li><strong>Less than 7 days:</strong> 25% refund</li>
                <li><strong>No-show:</strong> No refund</li>
              </ul>
            </div>
            
            <p className="text-muted-foreground text-sm">
              *Refund percentages may vary based on third-party vendor policies for hotels, flights, and activities.
            </p>
          </CardContent>
        </Card>

        {/* Shraddha Kriya Services */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">6. Shraddha Kriya & Spiritual Services</h2>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    <strong>Before Service:</strong> Full refund if cancelled 24 hours before the scheduled service.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    <strong>Same Day Cancellation:</strong> 50% refund if cancelled on the same day but before service initiation.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="text-muted-foreground">
                    <strong>After Service:</strong> No refund once the spiritual service has been performed.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Contact Us for Refunds</h2>
            
            <p className="text-muted-foreground mb-4">
              For any refund-related queries or to initiate a refund request, please contact us:
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-primary">
                <Mail className="h-5 w-5" />
                <a href="mailto:team@shivasadhana.in" className="hover:text-primary/80" data-testid="refund-contact-email">
                  team@shivasadhana.in
                </a>
              </div>
              
              <p className="text-muted-foreground text-sm">
                <strong>Subject Line:</strong> "Refund Request - [Order Number]"
              </p>
            </div>
            
            <div className="mt-6 p-4 bg-primary/10 rounded-lg">
              <p className="text-muted-foreground text-sm">
                <strong>Note:</strong> All refund requests are subject to review and approval. We reserve the right to deny 
                refunds that do not meet our policy criteria. This policy may be updated from time to time, and any changes 
                will be communicated on our website.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
