import { Link } from "react-router-dom";
import { ArrowRight, Shield, Truck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const features = [
  { icon: Shield, title: "Anti-Microbial", desc: "Built-in protection for every shift" },
  { icon: Truck, title: "Free Shipping", desc: "On orders over $75" },
  { icon: Star, title: "Premium Quality", desc: "4-way stretch & wrinkle-free" },
];

const Index = () => {
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest opacity-80 mb-4">Premium Medical Apparel</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Scrubs That Move<br />With You
            </h1>
            <p className="text-lg opacity-90 mb-8 leading-relaxed max-w-lg">
              Engineered for comfort. Designed for style. Built to last through every shift.
            </p>
            <Link to="/products">
              <Button size="lg" variant="secondary" className="gap-2 text-base font-semibold px-8">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <div className="w-full h-full bg-[radial-gradient(circle_at_70%_30%,white_0%,transparent_60%)]" />
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="grid md:grid-cols-3 gap-4">
          {features.map(f => (
            <div key={f.title} className="bg-card rounded-xl p-6 shadow-[var(--card-shadow)] flex items-start gap-4 border border-border">
              <div className="bg-secondary rounded-lg p-3">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-1">Featured</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Best Sellers</h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
            View All <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
