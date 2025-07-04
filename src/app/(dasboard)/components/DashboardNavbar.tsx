"use client"

import { Menu } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Logo from "@/components/Logo"
import { useUserContext } from "@/contexts/UserContext"
import Image from "next/image"
import { ModeToggle } from "@/components/ModeToggle"

const DashboardNavbar = () => {
    const { user } = useUserContext()

    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()
    const navLinks = [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/transaction", label: "Transaction" },
        { href: "/manage", label: "Manage" },

    ]

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex gap-8">
                        {/* Logo */}
                        <Logo />

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`
                text-sm font-medium transition-colors pb-1
                ${pathname === link.href
                                            ? "text-foreground border-b-2 border-primary"
                                            : "text-muted-foreground hover:text-foreground"}
              `}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>


                    {/* Desktop CTA Buttons */}
                    <div className="hidden md:flex items-center gap-x-3">
                        <ModeToggle />
                        <Image
                            width={100}
                            height={100}
                            src={user?.imageUrl || "/default-avatar.png"}
                            alt={user?.fullName ? `${user.fullName}'s avatar` : "User avatar"}
                            className="object-cover size-8 rounded-full overflow-hidden"
                        />

                    </div>

                    {/* Mobile Menu */}
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(true)}>
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <div className="flex flex-col space-y-4 mt-8 px-6">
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
                                                ${pathname === link.href
                                                    ? "text-primary border-b-2 border-primary"
                                                    : "text-foreground hover:text-primary"}
                                              `}
                                            aria-current={pathname === link.href ? "page" : undefined}
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>

                                {/* Mobile CTA Buttons */}
                                <div className="flex flex-col space-y-3 pt-6 border-t">
                                    <ModeToggle />

                                    <Image
                                        width={100}
                                        height={100}
                                        src={user?.imageUrl || "/default-avatar.png"}
                                        alt={user?.fullName ? `${user.fullName}'s avatar` : "User avatar"}
                                        className="object-cover size-8 rounded-full overflow-hidden"
                                    />
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    )
}

export default DashboardNavbar
