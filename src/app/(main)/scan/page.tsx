import { Camera } from "lucide-react";

export default function ScanPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
      <Camera className="h-12 w-12" />
      <p className="text-lg">Scan a receipt to get started</p>
    </div>
  );
}
