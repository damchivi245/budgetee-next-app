"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Logo from "@/components/Logo";
import { ModeToggle } from "@/components/ModeToggle";
import { SignedIn, UserButton } from "@clerk/nextjs";
import { useTheme } from "next-themes";
import { dark } from "@clerk/themes";

const DashboardNavbar = () => {
  const { theme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const navLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/transaction", label: "Transaction" },
    { href: "/manage", label: "Manage" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16">
          <div className="flex gap-8">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <div className="items-center hidden space-x-8 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                text-sm font-medium transition-colors pb-1
                ${
                  pathname === link.href
                    ? "text-foreground border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }
              `}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="items-center hidden md:flex gap-x-3">
            <SignedIn>
              <UserButton
                key={theme} // ép Clerk re-render mỗi khi theme thay đổi
                appearance={{
                  baseTheme: theme === "dark" ? dark : undefined,
                }}
              />
            </SignedIn>
            <ModeToggle />
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsOpen(true)}
              >
                <Menu className="w-5 h-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col px-6 mt-8 space-y-4">
                {/* Mobile Logo */}
                <Logo />

                {/* Mobile Navigation Links */}
                <div className="flex flex-col space-y-3 ">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`
                                                text-lg font-medium transition-colors py-2
                                                ${
                                                  pathname === link.href
                                                    ? "text-primary border-b-2 border-primary"
                                                    : "text-foreground hover:text-primary"
                                                }
                                              `}
                      aria-current={pathname === link.href ? "page" : undefined}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                {/* Mobile CTA Buttons */}
                <div className="flex flex-col pt-6 space-y-3 border-t">
                  <SignedIn>
                    <UserButton
                      key={theme} // ép Clerk re-render mỗi khi theme thay đổi
                      appearance={{
                        baseTheme: theme === "dark" ? dark : undefined,
                      }}
                    />
                  </SignedIn>
                  <ModeToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;
