"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navigation = [
  { name: "Hakkımda", href: "#hakkimda" },
  { name: "Deneyim", href: "#deneyim" },
  { name: "Eğitim", href: "#egitim" },
  { name: "Yetenekler", href: "#yetenekler" },
  { name: "Sertifikalar", href: "#sertifikalar" },
  { name: "İletişim", href: "#iletisim" },
];

export function Header() {
  return (
    <header className="fixed top-0 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
      <div className="container flex h-14 items-center justify-between">
        <Link href="#" className="flex items-center gap-2">
          <Avatar className="h-8 w-8 sm:h-9 sm:w-9 ios-shadow-sm transition-transform hover:scale-110">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              AA
            </AvatarFallback>
          </Avatar>
          <span className="hidden sm:inline font-display font-semibold tracking-tight">
            Ayşenur Akın
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-end flex-1 space-x-6">
          <nav className="flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[15px] leading-none tracking-tight font-medium rounded-lg px-3 py-3 transition-colors text-foreground/60 hover:text-foreground/90 hover:bg-[#E5E5EA] dark:hover:bg-[#2C2C2E]"
              >
                {item.name}
              </Link>
            ))}
            <div className="rounded-lg transition-colors hover:bg-[#E5E5EA] dark:hover:bg-[#2C2C2E]">
              <ThemeToggle />
            </div>
          </nav>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
          <div className="rounded-lg transition-colors hover:bg-[#E5E5EA] dark:hover:bg-[#2C2C2E]">
            <ThemeToggle />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="ios-shadow-sm hover:bg-[#E5E5EA] dark:hover:bg-[#2C2C2E]"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 text-base leading-none tracking-tight font-medium rounded-lg transition-colors text-foreground/60 hover:text-foreground/90 hover:bg-[#E5E5EA] dark:hover:bg-[#2C2C2E]"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
