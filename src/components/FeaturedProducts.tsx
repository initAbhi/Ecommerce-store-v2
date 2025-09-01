import { ArrowRight, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: "$299",
      originalPrice: "$349",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      badge: "Best Seller",
      rating: 4.9,
    },
    {
      id: 2,
      name: "Smart Watch Pro",
      price: "$399",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      badge: "New",
      rating: 4.8,
    },
    {
      id: 3,
      name: "Minimalist Backpack",
      price: "$129",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Wireless Charging Pad",
      price: "$79",
      image: "https://images.unsplash.com/photo-1586816001966-79b736744398?w=800&q=80",
      badge: "Limited",
      rating: 4.6,
    },
  ];

  return (
    <section className="section-padding bg-surface">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-headline font-light text-text-primary">
            Featured Products
          </h2>
          <p className="text-body-large text-text-secondary max-w-2xl mx-auto font-light">
            Discover our handpicked selection of premium products, 
            carefully curated for style and functionality.
          </p>
        </div>

        {/* Products Grid */}
        <div className="premium-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="group relative bg-white rounded-3xl overflow-hidden hover-lift glass-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Product Badge */}
              {product.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    product.badge === 'Best Seller' 
                      ? 'bg-brand-accent text-white' 
                      : product.badge === 'New'
                      ? 'bg-success text-white'
                      : 'bg-warning text-white'
                  }`}>
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Wishlist Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm hover:bg-white opacity-0 group-hover:opacity-100 transition-all duration-300"
              >
                <Heart className="h-4 w-4 text-text-secondary hover:text-error transition-colors" />
              </Button>

              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Quick Add Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button className="btn-hero scale-75 group-hover:scale-100 transition-transform duration-300">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Quick Add
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating) 
                            ? 'text-warning' 
                            : 'text-border-medium'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-xs text-text-secondary ml-1">
                      ({product.rating})
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-medium text-text-primary group-hover:text-brand-accent transition-colors duration-300">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-semibold text-text-primary">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-text-tertiary line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-interactive-secondary-hover"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Button className="btn-secondary">
            View All Products
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;