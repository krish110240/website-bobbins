import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="container relative z-10 text-center text-white">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
          Bobbins India
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
          Premier manufacturer of high-quality spools for the cable and wire industry
        </p>
        <Button 
          size="lg" 
          className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 shadow-lg"
        >
          View Our Spools
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </section>
  );
};

export default Hero;


import { Product } from "@/types/product";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import prodct7  from ""

export const products: Product[] = [
  {
    id: "1",
    name: "Industrial Cable Spool - 500mm",
    price: 2499.00,
    description: "Heavy-duty industrial spool designed for high-capacity cable winding. Perfect for large-scale cable manufacturing operations.",
    category: "Industrial",
    image: product1,
    features: [
      "Diameter: 500mm",
      "High load capacity",
      "Durable plastic construction",
      "Suitable for heavy cables"
    ]
  },
  {
    id: "2",
    name: "Medium Wire Spool - 300mm",
    price: 1299.00,
    description: "Versatile medium-sized spool ideal for wire and cable production. Designed for optimal performance and durability.",
    category: "Medium Duty",
    image: product2,
    features: [
      "Diameter: 300mm",
      "Balanced design",
      "Lightweight yet strong",
      "Multi-purpose application"
    ]
  },
  {
    id: "3",
    name: "Precision Winding Spool - 200mm",
    price: 899.00,
    description: "Compact spool engineered for precision winding applications. Ideal for fine wire and specialized cable production.",
    category: "Precision",
    image: product3,
    features: [
      "Diameter: 200mm",
      "Precision molded",
      "Smooth winding surface",
      "Perfect for thin cables"
    ]
  },
  {
    id: "4",
    name: "Heavy Duty Cable Reel - 630mm",
    price: 3499.00,
    description: "Extra-large capacity reel for industrial cable production. Built to withstand demanding manufacturing environments.",
    category: "Heavy Duty",
    image: product4,
    features: [
      "Diameter: 630mm",
      "Maximum load capacity",
      "Reinforced construction",
      "Industrial grade quality"
    ]
  },
  {
    id: "5",
    name: "Standard Wire Bobbin - 250mm",
    price: 999.00,
    description: "Reliable standard bobbin for everyday wire production needs. Consistent quality and performance guaranteed.",
    category: "Standard",
    image: product5,
    features: [
      "Diameter: 250mm",
      "Cost-effective solution",
      "Proven reliability",
      "Wide industry acceptance"
    ]
  },
  {
    id: "6",
    name: "Custom Moulded Spool - 400mm",
    price: 1899.00,
    description: "Specialized spool with custom design capabilities. Can be tailored to meet specific industry requirements.",
    category: "Custom",
    image: product6,
    features: [
      "Diameter: 400mm",
      "Custom design available",
      "Flexible specifications",
      "Industry-specific solutions"
    ]
  }
];
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import { products } from "@/data/products";
import { Product } from "@/types/product";

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      
      <section id="catalog" className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Our Spool Collection
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse through our comprehensive range of high-quality spools for cable and wire industry
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      </section>
      
      <ProductDetail
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Index;

