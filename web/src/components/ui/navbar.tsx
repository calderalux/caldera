"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Button from "@/components/common/Button";
import Badge from "@/components/common/Badge";
import { 
  Menu, 
  X, 
  Search, 
  User, 
  Heart, 
  Globe,
  ChevronDown,
  Star
} from "lucide-react";

const links = [
  { href: "/destinations", label: "Destinations", badge: null },
  { href: "/packages", label: "Packages", badge: "New" },
  { href: "/experiences", label: "Experiences", badge: null },
  { href: "/about", label: "About", badge: null },
];

const userLinks = [
  { href: "/dashboard", label: "Dashboard", icon: User },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/bookings", label: "My Bookings", icon: Star },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-bg-2/95 border-b border-gray-200/50 shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <Globe className="h-6 w-6 text-white" />
            </div>
            <span className="font-heading text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Expajo
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:text-primary group",
                  pathname?.startsWith(link.href) 
                    ? "text-primary" 
                    : "text-gray-700 hover:text-primary"
                )}
              >
                {link.label}
                {link.badge && (
                  <Badge variant="accent" className="text-xs px-2 py-0.5">
                    {link.badge}
                  </Badge>
                )}
                <ChevronDown className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8 hidden lg:block">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search experiences"
                className="w-full pl-12 pr-4 py-3 rounded-pill border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 bg-gray-50"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* User Menu */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="relative"
              >
                <User className="h-5 w-5" />
                {isUserMenuOpen && (
                  <div className="absolute top-12 right-0 w-48 bg-white rounded-card shadow-luxury border border-gray-200 py-2 z-50">
                    {userLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <link.icon className="h-4 w-4" />
                        {link.label}
                      </Link>
                    ))}
                    <div className="border-t border-gray-200 my-2"></div>
                    <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      Sign Out
                    </button>
                  </div>
                )}
              </Button>
            </div>

            {/* CTA Button */}
            <Button size="lg" className="hidden md:flex">
              Log In
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                    pathname?.startsWith(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <Badge variant="accent" className="text-xs">
                      {link.badge}
                    </Badge>
                  )}
                </Link>
              ))}
              <div className="border-t border-gray-200 pt-4 mt-4">
                <Button className="w-full mb-4">
                  Start Planning
                </Button>
                <div className="space-y-2">
                  {userLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <link.icon className="h-4 w-4" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}


