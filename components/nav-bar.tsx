'use client';

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "next-themes";
import {
  Moon,
  Sun,
  Laptop,
  LogOut,
  LogIn,
  Ticket,
  CreditCard,
  CalendarCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Trips", icon: <CalendarCheck className="mr-2 h-4 w-4" /> },
  { href: "/rides", label: "Bookings", icon: <CalendarCheck className="mr-2 h-4 w-4" /> },
  { href: "/tickets", label: "My Tickets", icon: <Ticket className="mr-2 h-4 w-4" /> },
  { href: "/payment", label: "Payment", icon: <CreditCard className="mr-2 h-4 w-4" /> },
];

export function NavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[#1a1a1a] text-white backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <span className="relative inline-block h-7 w-7 overflow-hidden rounded-sm">
            <Image
              src="/modern-travel-route-icon.jpg"
              alt="TripGo logo"
              fill
              className="object-cover"
            />
          </span>
          TripGo
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-5 ml-auto">
          {/* Navigation Links */}
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center px-2 py-1 rounded-md hover:bg-gray-700 transition-all",
                pathname === link.href && "font-semibold text-blue-400"
              )}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}

          {/* Theme Switcher */}
          <div className="flex items-center gap-1 ml-4">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setTheme("light")}
              className={theme === "light" ? "bg-gray-700 text-white" : ""}
            >
              <Sun className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setTheme("dark")}
              className={theme === "dark" ? "bg-gray-700 text-white" : ""}
            >
              <Moon className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setTheme("system")}
              className={theme === "system" ? "bg-gray-700 text-white" : ""}
            >
              <Laptop className="h-4 w-4" />
            </Button>
          </div>

          {/* Auth Buttons */}
          {!user ? (
            <Button
              size="icon"
              onClick={() => router.push("/login")}
              className="ml-3 bg-blue-500 hover:bg-blue-600 text-white"
            >
              <LogIn className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              variant="destructive"
              size="icon"
              onClick={() => {
                logout();
                router.push("/login");
              }}
              className="ml-3"
            > 
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </nav>

        {/* Hamburger (mobile only) */}
        <button
          className="p-2 rounded-md hover:bg-gray-700 transition-all md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown (Right Side Panel) */}
      <div
        className={cn(
          "absolute right-0 top-16 w-64 bg-[#1a1a1a] border-l border-gray-700 text-white transition-transform duration-300 md:hidden shadow-md",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col gap-2 p-4">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => {
                router.push(link.href);
                setIsOpen(false);
              }}
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-left hover:bg-gray-700 transition-all",
                pathname === link.href && "font-semibold text-blue-400"
              )}
            >
              {link.icon}
              {link.label}
            </button>
          ))}

          <div className="border-t border-gray-600 my-3"></div>

          {/* Theme Switcher (centered and balanced) */}
          <div className="flex justify-center gap-2 flex-wrap">
            <Button
              size="icon"
              onClick={() => setTheme("light")}
              className={cn(
                "bg-gray-800 text-white hover:bg-gray-700",
                theme === "light" && "bg-gray-600"
              )}
            >
              <Sun className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              onClick={() => setTheme("dark")}
              className={cn(
                "bg-gray-800 text-white hover:bg-gray-700",
                theme === "dark" && "bg-gray-600"
              )}
            >
              <Moon className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              onClick={() => setTheme("system")}
              className={cn(
                "bg-gray-800 text-white hover:bg-gray-700",
                theme === "system" && "bg-gray-600"
              )}
            >
              <Laptop className="h-4 w-4" />
            </Button>
          </div>

          <div className="border-t border-gray-600 my-3"></div>

          {/* Auth Buttons */}
          {!user ? (
            <Button
              variant="default"
              size="icon"
              onClick={() => {
                router.push("/login");
                setIsOpen(false);
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white mx-auto"
            >
              <LogIn className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              variant="destructive"
              size="icon"
              onClick={() => {
                logout();
                router.push("/login");
                setIsOpen(false);
              }}
              className="mx-auto"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
