"use client";

import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FAB() {
  const pathname = usePathname();

  if (pathname.startsWith("/scan")) return null;

  return (
    <Button
      size="icon"
      className="fixed bottom-20 right-4 z-40 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 cursor-pointer"
    >
      <Plus className="h-6 w-6" />
    </Button>
  );
}
