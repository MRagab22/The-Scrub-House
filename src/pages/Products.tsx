import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, colors } from "@/data/products";

const Products = () => {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const filtered = selectedColor
    ? products.filter(p => p.color === selectedColor)
    : products;

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">Shop All Scrubs</h1>
        <p className="text-muted-foreground">Browse our complete collection of premium medical scrubs.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedColor(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${!selectedColor ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border hover:border-primary'}`}
        >
          All Colors
        </button>
        {colors.map(color => (
          <button
            key={color}
            onClick={() => setSelectedColor(color)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${selectedColor === color ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border hover:border-primary'}`}
          >
            {color}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-20">No products found for this color.</p>
      )}
    </div>
  );
};

export default Products;
