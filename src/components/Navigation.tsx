import { useState } from "react";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border-subtle">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-light tracking-wide text-brand-primary">
              LUXE
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light">
              Shop
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light">
              Collections
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light">
              About
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light">
              Contact
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-interactive-secondary-hover transition-colors duration-300"
            >
              <Search className="h-5 w-5 text-text-secondary" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-interactive-secondary-hover transition-colors duration-300"
            >
              <User className="h-5 w-5 text-text-secondary" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-interactive-secondary-hover transition-colors duration-300"
            >
              <ShoppingBag className="h-5 w-5 text-text-secondary" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-brand-accent text-white text-xs rounded-full flex items-center justify-center">
                2
              </span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 text-text-secondary" />
              ) : (
                <Menu className="h-5 w-5 text-text-secondary" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-6 animate-fade-in">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light py-2">
                Shop
              </a>
              <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light py-2">
                Collections
              </a>
              <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light py-2">
                About
              </a>
              <a href="#" className="text-text-secondary hover:text-text-primary transition-colors duration-300 font-light py-2">
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;