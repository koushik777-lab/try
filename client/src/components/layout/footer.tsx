import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">SHIVA SADHANA</h3>
            <p className="text-gray-400 mb-4">Your Spiritual Partner</p>
            <p className="text-gray-400 text-sm">
              Connecting faith, culture, and travel experiences together.
            </p>
          </div>

          {/* Head Office */}
          <div>
            <h4 className="text-lg font-semibold mb-4">HEAD OFFICE</h4>
            <div className="text-gray-400 text-sm space-y-1">
              <p>B-170/1?, Barbouri, Dr</p>
              <p>Usha Gupta Lane, Mahmoorganj,</p>
              <p>Varanasi – 221010,</p>
              <p>Uttar Pradesh, India</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">QUICK LINKS</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors" data-testid="footer-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/squad" className="hover:text-white transition-colors" data-testid="footer-squad">
                  Sadhana Squad
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-white transition-colors" data-testid="footer-articles">
                  Articles
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors" data-testid="footer-privacy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white transition-colors" data-testid="footer-refund">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors" data-testid="footer-terms">
                  Terms And Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Updated */}
          <div>
            <h4 className="text-lg font-semibold mb-4">STAY UPDATED</h4>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
                data-testid="newsletter-email"
              />
              <Button 
                type="submit" 
                className="w-full bg-secondary text-white hover:bg-secondary/90"
                data-testid="newsletter-subscribe"
              >
                SUBSCRIBE
              </Button>
            </form>
            <p className="text-gray-400 text-xs mt-3">team@shivasadhana.in</p>
            <Button 
              className="bg-secondary text-white mt-3 hover:bg-secondary/90"
              data-testid="call-now"
            >
              Call Now
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">© 2025 Shiva Sadhana. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
