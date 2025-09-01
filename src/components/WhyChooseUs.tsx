import { Truck, Shield, Headphones, Award, Zap, Heart } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free delivery on orders over $100 with express shipping available worldwide.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Your payments are protected with bank-level security and encryption.",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer support ready to help with any questions.",
      gradient: "from-purple-500 to-violet-500",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Hand-selected products that meet our strict quality standards.",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Express shipping options available with same-day delivery in select cities.",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: Heart,
      title: "Satisfaction Guarantee",
      description: "30-day return policy with no questions asked for your peace of mind.",
      gradient: "from-red-500 to-pink-500",
    },
  ];

  return (
    <section className="section-padding bg-surface">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-headline font-light text-text-primary">
            Why Choose LUXE?
          </h2>
          <p className="text-body-large text-text-secondary max-w-2xl mx-auto font-light">
            We're committed to providing an exceptional shopping experience with 
            premium service and unmatched quality.
          </p>
        </div>

        {/* Features Grid */}
        <div className="premium-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            
            return (
              <div 
                key={index}
                className="group relative glass-card p-8 rounded-3xl hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-full h-full text-white" />
                  </div>
                  
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`}></div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-medium text-text-primary group-hover:text-brand-accent transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-text-secondary font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-border-medium transition-colors duration-300"></div>
                
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 glass-card p-8 rounded-3xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-3xl font-light text-text-primary">500K+</div>
              <div className="text-sm text-text-secondary">Happy Customers</div>
            </div>
            
            <div className="text-center space-y-2">
              <div className="text-3xl font-light text-text-primary">50+</div>
              <div className="text-sm text-text-secondary">Countries Served</div>
            </div>
            
            <div className="text-center space-y-2">
              <div className="text-3xl font-light text-text-primary">99.9%</div>
              <div className="text-sm text-text-secondary">Uptime</div>
            </div>
            
            <div className="text-center space-y-2">
              <div className="text-3xl font-light text-text-primary">4.9/5</div>
              <div className="text-sm text-text-secondary">Customer Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;