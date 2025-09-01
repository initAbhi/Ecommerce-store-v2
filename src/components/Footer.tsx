import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-text-primary text-text-inverse">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto container-padding py-16">
          <div className="text-center space-y-6">
            <h3 className="text-title font-light">
              Stay in the Loop
            </h3>
            <p className="text-text-inverse/70 max-w-2xl mx-auto font-light">
              Subscribe to our newsletter and be the first to know about new products, 
              exclusive offers, and style tips.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-2xl"
              />
              <Button className="bg-white text-brand-primary hover:bg-white/90 rounded-2xl px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto container-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <h2 className="text-3xl font-light tracking-wide">LUXE</h2>
            <p className="text-text-inverse/70 font-light leading-relaxed">
              Premium products for the modern lifestyle. 
              Curated with care, delivered with excellence.
            </p>
            
            <div className="flex space-x-4">
              {/* Social Icons */}
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <span className="text-sm">f</span>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <span className="text-sm">t</span>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <span className="text-sm">in</span>
              </div>
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <span className="text-sm">ig</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-medium">Quick Links</h4>
            <div className="space-y-3">
              {['Shop All', 'New Arrivals', 'Best Sellers', 'Sale', 'Gift Cards'].map((link) => (
                <a 
                  key={link}
                  href="#" 
                  className="block text-text-inverse/70 hover:text-white transition-colors font-light"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Customer Care */}
          <div className="space-y-6">
            <h4 className="text-lg font-medium">Customer Care</h4>
            <div className="space-y-3">
              {['Contact Us', 'Size Guide', 'Shipping Info', 'Returns', 'FAQ'].map((link) => (
                <a 
                  key={link}
                  href="#" 
                  className="block text-text-inverse/70 hover:text-white transition-colors font-light"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-medium">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-text-inverse/70 mt-0.5 flex-shrink-0" />
                <span className="text-text-inverse/70 font-light">
                  123 Luxury Street<br />
                  New York, NY 10001
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-text-inverse/70 flex-shrink-0" />
                <span className="text-text-inverse/70 font-light">
                  +1 (555) 123-4567
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-text-inverse/70 flex-shrink-0" />
                <span className="text-text-inverse/70 font-light">
                  hello@luxe.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto container-padding py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-text-inverse/50 text-sm font-light">
              © 2024 LUXE. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-text-inverse/50 hover:text-white transition-colors font-light">
                Privacy Policy
              </a>
              <a href="#" className="text-text-inverse/50 hover:text-white transition-colors font-light">
                Terms of Service
              </a>
              <a href="#" className="text-text-inverse/50 hover:text-white transition-colors font-light">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;