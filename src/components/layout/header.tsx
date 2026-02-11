"use client";

import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border pt-safe">
      <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto">
        <h1 className="text-xl font-bold tracking-tight">Restocked</h1>

        <div className="flex items-center gap-2">
          {pathname.startsWith("/shopping") && (
            <span className="text-sm text-muted-foreground">
              {/* ListSelector component goes here in RES-2 */}
            </span>
          )}

          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-muted">
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
