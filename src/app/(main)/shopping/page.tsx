import { ShoppingCart } from "lucide-react";

export default function ShoppingPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
      <ShoppingCart className="h-12 w-12" />
      <p className="text-lg">Your shopping lists will appear here</p>
    </div>
  );
}
