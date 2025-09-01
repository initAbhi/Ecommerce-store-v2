import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroProduct from "@/assets/hero-product.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent via-transparent to-brand-primary"></div>
      </div>

      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          {/* Content Side */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-surface-glass backdrop-blur-sm border border-border-subtle rounded-full">
                <span className="text-sm font-medium text-text-secondary">
                  ✨ New Collection Available
                </span>
              </div>
              
              <h1 className="text-display font-ultra-light text-text-primary leading-none">
                Experience
                <br />
                <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                  Shopping
                </span>
                <br />
                Like Never Before
              </h1>
              
              <p className="text-body-large text-text-secondary max-w-lg font-light leading-relaxed">
                Discover our curated collection of premium products designed for the modern lifestyle. 
                Where luxury meets innovation.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-hero group">
                Shop Collection
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              
              <Button className="btn-secondary group">
                <Play className="mr-2 h-4 w-4" />
                Watch Story
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-light text-text-primary">50K+</div>
                <div className="text-sm text-text-secondary">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-text-primary">4.9</div>
                <div className="text-sm text-text-secondary">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-text-primary">1M+</div>
                <div className="text-sm text-text-secondary">Products Sold</div>
              </div>
            </div>
          </div>

          {/* Visual Side */}
          <div className="relative animate-slide-in-right">
            <div className="relative">
              {/* Hero Product Image */}
              <div className="relative z-10 hover-lift">
                <img 
                  src={heroProduct} 
                  alt="Premium Product Showcase" 
                  className="w-full h-auto rounded-3xl shadow-strong"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-8 -right-8 glass-card p-6 rounded-2xl float">
                <div className="text-sm font-medium text-text-primary">Free Shipping</div>
                <div className="text-xs text-text-secondary">On orders over $100</div>
              </div>

              <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-2xl float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="text-sm font-medium text-text-primary">In Stock</div>
                </div>
                <div className="text-xs text-text-secondary">Ready to ship</div>
              </div>

              {/* Background Glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-accent/10 to-transparent rounded-3xl blur-3xl scale-110"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-border-medium rounded-full flex justify-center">
          <div className="w-1 h-3 bg-text-tertiary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;