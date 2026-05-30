import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";

const ProductCard = ({ product }: { product: Product }) => {
  const outOfStock = product.stock === 0;

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block rounded-xl overflow-hidden bg-card border border-border transition-all duration-300 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-1"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {outOfStock && (
          <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
            <Badge variant="destructive" className="text-sm px-4 py-1">Out of Stock</Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">{product.category}</p>
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground">{product.color}</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
