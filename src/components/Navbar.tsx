import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

const Navbar = () => {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border overflow-visible">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/Logo bg .png"
            alt="The Scrub House"
            className="h-28 w-auto -my-12 md:h-36 md:-my-20"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</Link>
          <Link to="/products" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Shop</Link>
          <Link to="/admin" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Admin</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-foreground hover:text-primary transition-colors">
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                {totalItems}
              </span>
            )}
          </Link>
          <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card px-4 py-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setOpen(false)} className="text-sm font-medium text-foreground hover:text-primary">Home</Link>
          <Link to="/products" onClick={() => setOpen(false)} className="text-sm font-medium text-foreground hover:text-primary">Shop</Link>
          <Link to="/admin" onClick={() => setOpen(false)} className="text-sm font-medium text-foreground hover:text-primary">Admin</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
