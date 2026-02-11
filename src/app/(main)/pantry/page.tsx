import { Home } from "lucide-react";

export default function PantryPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
      <Home className="h-12 w-12" />
      <p className="text-lg">Your pantry items will appear here</p>
    </div>
  );
}
