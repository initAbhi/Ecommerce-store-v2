import { ArrowRight } from "lucide-react";

const CategoryHighlights = () => {
  const categories = [
    {
      id: 1,
      name: "Tech & Gadgets",
      description: "Latest innovations in technology",
      image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&q=80",
      products: "120+ Products",
    },
    {
      id: 2,
      name: "Fashion & Style",
      description: "Curated fashion essentials",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
      products: "85+ Products",
    },
    {
      id: 3,
      name: "Home & Living",
      description: "Modern lifestyle products",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      products: "200+ Products",
    },
    {
      id: 4,
      name: "Health & Wellness",
      description: "Products for better living",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
      products: "95+ Products",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-headline font-light text-text-primary">
            Shop by Category
          </h2>
          <p className="text-body-large text-text-secondary max-w-2xl mx-auto font-light">
            Explore our carefully organized collections designed to help you find 
            exactly what you're looking for.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="premium-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <div 
              key={category.id}
              className="group relative bg-white rounded-3xl overflow-hidden hover-lift glass-card cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Category Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                
                {/* Category Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-lg font-medium mb-1 group-hover:translate-y-[-2px] transition-transform duration-300">
                    {category.name}
                  </h3>
                  <p className="text-sm opacity-90 font-light">
                    {category.description}
                  </p>
                </div>

                {/* Hover Arrow */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Category Details */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary font-medium">
                    {category.products}
                  </span>
                  
                  <div className="w-6 h-6 border border-border-medium rounded-full flex items-center justify-center group-hover:border-brand-accent group-hover:bg-brand-accent transition-all duration-300">
                    <ArrowRight className="h-3 w-3 text-text-secondary group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-8 glass-card p-8 rounded-3xl">
            <div className="text-left">
              <h3 className="text-lg font-medium text-text-primary mb-2">
                Can't find what you're looking for?
              </h3>
              <p className="text-text-secondary font-light">
                Browse our complete catalog of over 500+ premium products
              </p>
            </div>
            
            <div className="flex-shrink-0">
              <button className="btn-hero">
                Browse All
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryHighlights;