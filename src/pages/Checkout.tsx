import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const shipping = totalPrice >= 75 ? 0 : 9.99;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Order placed successfully! 🎉");
    clearCart();
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Nothing to checkout</h1>
        <p className="text-muted-foreground">Add items to your cart first.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl">
      <h1 className="font-display text-3xl font-bold text-foreground mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <h2 className="font-semibold text-foreground">Shipping Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="first">First Name</Label>
              <Input id="first" required placeholder="John" />
            </div>
            <div>
              <Label htmlFor="last">Last Name</Label>
              <Input id="last" required placeholder="Doe" />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="john@example.com" />
          </div>
          <div>
            <Label htmlFor="address">Address</Label>
            <Input id="address" required placeholder="123 Medical Ave" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" required placeholder="New York" />
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <Input id="state" required placeholder="NY" />
            </div>
            <div>
              <Label htmlFor="zip">ZIP</Label>
              <Input id="zip" required placeholder="10001" />
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="font-semibold text-foreground mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-muted-foreground">
                <span>{product.name} × {quantity}</span>
                <span>${(product.price * quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between text-muted-foreground pt-2 border-t border-border">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-bold text-foreground text-base pt-2 border-t border-border">
              <span>Total</span>
              <span>${(totalPrice + shipping).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full">Place Order</Button>
      </form>
    </div>
  );
};

export default Checkout;
