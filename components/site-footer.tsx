"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 md:py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <Image src="/placeholder-logo.svg" alt="TripGo Logo" width={32} height={32} className="h-8 w-8" priority />
            <span className="text-lg font-semibold">TripGo</span>
          </div>

          <nav aria-label="Quick links" className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              About Us
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              Partner With Us
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              Terms &amp; Conditions
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              Contact Support
            </Link>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-6 md:mt-8 md:flex-row">
          <div className="flex items-center gap-3" aria-label="Social media">
            <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-foreground">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-foreground">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-foreground">
              <Twitter className="h-5 w-5" />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
              aria-label="Get it on Google Play"
            >
              <Image src="/google-play-badge.png" alt="" width={20} height={20} />
              <span>Google Play</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
              aria-label="Download on the App Store"
            >
              <Image src="/app-store-badge.png" alt="" width={20} height={20} />
              <span>App Store</span>
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-2 text-center text-sm md:mt-8 md:text-left">
          <p className="text-muted-foreground">TripGo HQ, India</p>
          <p className="text-muted-foreground">© 2025 TripGo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
