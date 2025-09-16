import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scale, Shield, AlertTriangle, Mail } from "lucide-react";

export default function Terms() {
  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Terms and Conditions</h1>
          <p className="text-muted-foreground text-lg">
            Please read these terms and conditions carefully before using our website and services.
          </p>
          <Badge variant="outline" className="mt-4">
            Last Updated: January 2025
          </Badge>
        </div>

        {/* Introduction */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <p className="text-muted-foreground leading-relaxed">
              Welcome to Shiva Sadhana. These Terms and Conditions ("Terms") govern your use of our website shivasadhana.in 
              and the services we provide. By accessing or using our services, you agree to be bound by these Terms. 
              If you do not agree with any part of these terms, please do not use our services.
            </p>
          </CardContent>
        </Card>

        {/* Acceptance of Terms */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <Scale className="h-6 w-6 text-primary mr-2" />
              <h2 className="text-2xl font-bold text-primary">1. Acceptance of Terms</h2>
            </div>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                By accessing and using shivasadhana.in, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
              <p>
                These Terms apply to all visitors, users, and others who access or use our services, including our website, 
                travel packages, spiritual products, and consultation services.
              </p>
              <p>
                We reserve the right to update or modify these Terms at any time without prior notice. Your continued use of 
                our services after any such changes constitutes acceptance of the new Terms.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Services Description */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">2. Services Description</h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p>Shiva Sadhana provides the following services:</p>
              
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Spiritual Travel Packages:</strong> Organized tours to sacred destinations in India and internationally</li>
                <li><strong>Accommodation Services:</strong> Booking and arrangement of spiritual retreat centers and hotels</li>
                <li><strong>Shraddha Kriya Services:</strong> Traditional Pind Daan and ancestral rituals in Varanasi</li>
                <li><strong>Spiritual Products:</strong> Authentic Rudraksha, spiritual items, and ceremonial products</li>
                <li><strong>Online Consultations:</strong> Spiritual guidance and counseling services</li>
                <li><strong>Educational Content:</strong> Articles, guides, and resources on spiritual practices</li>
              </ul>
              
              <p>
                All services are subject to availability and may be modified or discontinued at our discretion.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* User Responsibilities */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <Shield className="h-6 w-6 text-primary mr-2" />
              <h2 className="text-2xl font-bold text-primary">3. User Responsibilities</h2>
            </div>
            
            <div className="space-y-4 text-muted-foreground">
              <p>By using our services, you agree to:</p>
              
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide accurate and complete information when making bookings or purchases</li>
                <li>Respect the terms of service of third-party providers (hotels, airlines, etc.)</li>
                <li>Behave respectfully during spiritual services and group tours</li>
                <li>Comply with local laws and customs at all destinations</li>
                <li>Not use our services for any illegal or unauthorized purpose</li>
                <li>Protect your account credentials and notify us of any unauthorized use</li>
                <li>Respect intellectual property rights of content on our website</li>
              </ul>
              
              <p>
                You are responsible for your own safety, health, and well-being during travel and spiritual activities.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Booking and Payment Terms */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">4. Booking and Payment Terms</h2>
            
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h4 className="font-semibold mb-2">Booking Process:</h4>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>All bookings are subject to availability and confirmation</li>
                  <li>Prices are subject to change without notice until booking is confirmed</li>
                  <li>A booking is confirmed only upon receipt of full payment or agreed deposit</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Payment Terms:</h4>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Full payment is required for products and services under ₹10,000</li>
                  <li>For travel packages above ₹10,000, a minimum 30% deposit is required</li>
                  <li>Balance payment must be completed 15 days before travel date</li>
                  <li>We accept major credit cards, debit cards, and bank transfers</li>
                  <li>All payments are processed securely through authorized payment gateways</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cancellation and Refund Policy */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">5. Cancellation and Refund Policy</h2>
            
            <p className="text-muted-foreground mb-4">
              Our cancellation and refund policies vary by service type. Please refer to our detailed 
              <a href="/refund-policy" className="text-primary hover:text-primary/80 ml-1">Refund Policy</a> for 
              complete information.
            </p>
            
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Key Points:</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                <li>Cancellations must be requested in writing via email</li>
                <li>Refund processing time is 5-7 business days after approval</li>
                <li>Third-party vendor policies may affect refund amounts</li>
                <li>Force majeure events may result in modified refund terms</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Limitation of Liability */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <AlertTriangle className="h-6 w-6 text-orange-600 mr-2" />
              <h2 className="text-2xl font-bold text-primary">6. Limitation of Liability</h2>
            </div>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                Shiva Sadhana acts as an intermediary between customers and service providers. While we strive to ensure 
                quality services, we are not liable for:
              </p>
              
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Actions or omissions of third-party service providers</li>
                <li>Natural disasters, political unrest, or force majeure events</li>
                <li>Personal injuries, illnesses, or accidents during travel</li>
                <li>Loss or damage to personal belongings</li>
                <li>Flight delays, cancellations, or travel disruptions</li>
                <li>Differences in spiritual beliefs or practices</li>
              </ul>
              
              <p>
                Our total liability for any claim shall not exceed the amount paid for the specific service in question.
              </p>
              
              <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg mt-4">
                <p className="text-orange-800 text-sm">
                  <strong>Important:</strong> We strongly recommend purchasing comprehensive travel insurance for all trips.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Intellectual Property */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">7. Intellectual Property</h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                All content on shivasadhana.in, including text, images, logos, and spiritual content, is protected by 
                copyright and other intellectual property laws.
              </p>
              
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>You may not reproduce, distribute, or modify our content without written permission</li>
                <li>Our name, logo, and branding are trademarks of Shiva Sadhana</li>
                <li>User-generated content may be used by us for promotional purposes</li>
                <li>We respect the intellectual property rights of others and expect users to do the same</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Privacy and Data Protection */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">8. Privacy and Data Protection</h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                Your privacy is important to us. Please review our 
                <a href="/privacy-policy" className="text-primary hover:text-primary/80 ml-1">Privacy Policy</a> to 
                understand how we collect, use, and protect your personal information.
              </p>
              
              <p>
                By using our services, you consent to the collection and use of your information as described in our Privacy Policy.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Governing Law */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">9. Governing Law and Jurisdiction</h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising 
                from these Terms or our services shall be subject to the exclusive jurisdiction of the courts in Varanasi, 
                Uttar Pradesh, India.
              </p>
              
              <p>
                We will attempt to resolve any disputes through good faith negotiations before resorting to legal proceedings.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <Mail className="h-6 w-6 text-primary mr-2" />
              <h2 className="text-2xl font-bold text-primary">10. Contact Information</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-primary">
                  <Mail className="h-4 w-4" />
                  <a href="mailto:team@shivasadhana.in" className="hover:text-primary/80" data-testid="terms-contact-email">
                    team@shivasadhana.in
                  </a>
                </div>
                
                <p className="text-muted-foreground text-sm">
                  <strong>Shiva Sadhana</strong><br />
                  B-170/1?, Barbouri, Dr Usha Gupta Lane<br />
                  Mahmoorganj, Varanasi – 221010<br />
                  Uttar Pradesh, India
                </p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-primary/10 rounded-lg">
              <p className="text-muted-foreground text-sm">
                <strong>Effective Date:</strong> These Terms and Conditions are effective as of the last updated date and 
                remain in effect until modified or replaced.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
