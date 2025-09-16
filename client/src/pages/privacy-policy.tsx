import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground text-lg">
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </p>
          <Badge variant="outline" className="mt-4">
            Last Updated: January 2025
          </Badge>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardContent className="p-8">
              <p className="text-muted-foreground leading-relaxed">
                <strong>shivasadhana.in</strong> website is owned by Shiva Sadhana, which is a data controller of your personal data.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We have adopted this Privacy Policy, which determines how we are processing the information collected by shivasadhana.in, 
                which also provides the reasons why we must collect certain personal data about you. Therefore, you must read this Privacy 
                Policy before using shivasadhana.in website.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We take care of your personal data and undertake to guarantee its confidentiality and security.
              </p>
            </CardContent>
          </Card>

          {/* Personal Information Collection */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Personal Information We Collect</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                When you visit the shivasadhana.in, we automatically collect certain information about your device, including information 
                about your web browser, IP address, time zone, and some of the installed cookies on your device. Additionally, as you browse 
                the Site, we collect information about the individual web pages or products you view, what websites or search terms referred 
                you to the Site, and how you interact with the Site. We refer to this automatically-collected information as "Device Information." 
                Moreover, we might collect the personal data you provide to us (including but not limited to Name, Surname, Address, payment 
                information, etc.) during registration to be able to fulfill the agreement.
              </p>
            </CardContent>
          </Card>

          {/* Why We Process Data */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Why Do We Process Your Data?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our top priority is customer data security, and, as such, we may process only minimal user data, only as much as it is 
                absolutely necessary to maintain the website. Information collected automatically is used only to identify potential cases 
                of abuse and establish statistical information regarding website usage. This statistical information is not otherwise 
                aggregated in such a way that it would identify any particular user of the system.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You can visit the website without telling us who you are or revealing any information, by which someone could identify you 
                as a specific, identifiable individual. If, however, you wish to use some of the website's features, or you wish to receive 
                our newsletter or provide other details by filling a form, you may provide personal data to us, such as your email, first 
                name, last name, city of residence, organization, telephone number. You can choose not to provide us with your personal data, 
                but then you may not be able to take advantage of some of the website's features. For example, you won't be able to receive 
                our Newsletter or contact us directly from the website. Users who are uncertain about what information is mandatory are 
                welcome to contact us via <a href="mailto:team@shivasadhana.in" className="text-primary">shivasadhana@email.com</a>.
              </p>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you are a European resident, you have the following rights related to your personal data:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
                <li>The right to be informed</li>
                <li>The right of access</li>
                <li>The right to rectification</li>
                <li>The right to erasure</li>
                <li>The right to restrict processing</li>
                <li>The right to data portability</li>
                <li>The right to object</li>
                <li>Rights in relation to automated decision making and profiling</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                If you would like to exercise any of these rights, please contact us through the contact information provided below.
              </p>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Data Security</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We implement appropriate technical and organizational security measures to protect your personal data against unauthorized 
                access, alteration, disclosure, or destruction. However, please note that no method of transmission over the internet or 
                electronic storage is 100% secure.
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Secure Socket Layer (SSL) encryption for data transmission</li>
                <li>Regular security audits and updates</li>
                <li>Limited access to personal data on a need-to-know basis</li>
                <li>Secure data storage with encryption at rest</li>
              </ul>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Cookies and Tracking</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and 
                understand where our visitors are coming from. You can control cookies through your browser settings.
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Types of cookies we use:</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                  <li><strong>Essential cookies:</strong> Required for website functionality</li>
                  <li><strong>Analytics cookies:</strong> Help us understand how visitors use our site</li>
                  <li><strong>Preference cookies:</strong> Remember your settings and preferences</li>
                  <li><strong>Marketing cookies:</strong> Used to deliver relevant advertisements</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Third-Party Services */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Third-Party Services</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may use third-party services to enhance our website functionality and provide better services to you. These services 
                may include payment processors, analytics providers, and customer support tools.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We ensure that all third-party service providers maintain adequate data protection standards and only process your data 
                as necessary to provide their services.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="flex items-center space-x-2 text-primary">
                <Mail className="h-5 w-5" />
                <a href="mailto:team@shivasadhana.in" className="hover:text-primary/80" data-testid="privacy-contact-email">
                  team@shivasadhana.in
                </a>
              </div>
              <p className="text-muted-foreground mt-4 text-sm">
                <strong>Shiva Sadhana</strong><br />
                B-170/1?, Barbouri, Dr Usha Gupta Lane<br />
                Mahmoorganj, Varanasi – 221010<br />
                Uttar Pradesh, India
              </p>
            </CardContent>
          </Card>

          {/* Updates */}
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Policy Updates</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. 
                We will notify you of any material changes by posting the updated policy on our website and updating the "Last Updated" date.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
