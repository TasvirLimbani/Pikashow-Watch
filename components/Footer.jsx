"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">

        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <img src="/Pikashow.png" alt="logo" className="w-36 mb-4" />
            <p className="text-gray-400 text-sm">
              Watch unlimited movies, TV shows and more anytime, anywhere.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-primary transition">Home</Link></li>
              <li><Link href="/movies" className="hover:text-primary transition">Movies</Link></li>
              <li><Link href="/tv-shows" className="hover:text-primary transition">TV Shows</Link></li>
              <li><Link href="/search" className="hover:text-primary transition">Search</Link></li>
            </ul>
          </div>

          {/* Genres */}
          <div>
            <h3 className="text-white font-semibold mb-4">Genres</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-primary transition">Action</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Comedy</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Drama</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Horror</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li><Link href="#" className="hover:text-primary transition">Help Center</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition">Terms of Use</Link></li>
              {/* <li><Link href="#" className="hover:text-primary transition">Contact Us</Link></li> */}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} PikaShow. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-400 hover:text-primary transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-primary transition">
              <Youtube className="w-5 h-5" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}