import React from "react";
import Link from "next/link";
import { Camera, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bakery-brown text-bakery-cream pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="font-serif text-3xl tracking-wide font-bold mb-6 block">
              CRUMB <span className="text-bakery-caramel">&</span> BLOOM
            </Link>
            <p className="text-bakery-softBeige max-w-sm mb-8 font-sans leading-relaxed">
              Elevating the art of baking. Premium artisan pastries, cakes, and breads crafted with passion and the finest ingredients.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-bakery-softBeige/30 flex items-center justify-center hover:bg-bakery-caramel hover:border-bakery-caramel transition-colors">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-bakery-softBeige/30 flex items-center justify-center hover:bg-bakery-caramel hover:border-bakery-caramel transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-bakery-softBeige/30 flex items-center justify-center hover:bg-bakery-caramel hover:border-bakery-caramel transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-xl mb-6">Explore</h4>
            <ul className="space-y-4 text-bakery-softBeige font-sans">
              <li><Link href="/menu" className="hover:text-bakery-caramel transition-colors">Our Menu</Link></li>
              <li><Link href="/about" className="hover:text-bakery-caramel transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-bakery-caramel transition-colors">Visit Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Contact</h4>
            <ul className="space-y-4 text-bakery-softBeige font-sans">
              <li>123 Artisan Bakery Lane<br/>Bandra West, Mumbai 400050</li>
              <li>hello@crumbandbloom.com</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-bakery-softBeige/20 flex flex-col md:flex-row justify-between items-center text-sm text-bakery-softBeige/60">
          <p>&copy; {new Date().getFullYear()} Crumb & Bloom. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-bakery-cream">Privacy Policy</Link>
            <Link href="#" className="hover:text-bakery-cream">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
