import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Minus, Plus, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Product not found</h1>
        <Link to="/products" className="text-primary hover:underline">Back to shop</Link>
      </div>
    );
  }

  const outOfStock = product.stock === 0;

  const handleAdd = () => {
    addToCart(product, qty);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-xl overflow-hidden bg-muted aspect-[3/4]">
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">{product.name}</h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
            {outOfStock ? (
              <Badge variant="destructive">Out of Stock</Badge>
            ) : (
              <Badge variant="secondary">{product.stock} in stock</Badge>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-foreground">Color:</span>
            <span className="text-sm text-muted-foreground">{product.color}</span>
          </div>

          {!outOfStock && (
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center border border-border rounded-lg">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-3 hover:bg-muted transition-colors">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 font-semibold text-foreground">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="p-3 hover:bg-muted transition-colors">
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button onClick={handleAdd} size="lg" className="gap-2 flex-1">
                <ShoppingCart className="h-4 w-4" /> Add to Cart
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
