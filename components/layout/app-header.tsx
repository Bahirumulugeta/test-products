"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function AppHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card/50 px-6">
      <div>
        <p className="text-sm text-muted-foreground">Enterprise Starter Template</p>
        <h2 className="text-base font-medium">Product Management System</h2>
      </div>
      <Button
        variant="outline"
        size="icon-sm"
        className="relative"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        aria-label="Toggle theme"
      >
        <SunIcon className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <MoonIcon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      </Button>
    </header>
  );
}
