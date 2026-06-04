"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import ProductCard from "@/components/ProductCard";

import { ALL_PRODUCTS } from "@/lib/data";

// Let's feature the new luxury products
const FEATURED_PRODUCTS = ALL_PRODUCTS.slice(8, 12);

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <motion.div 
          style={{ y, opacity }} 
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 25, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        >
          <Image
            src="/images/hero_bakery.png"
            alt="Bakery Hero"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="inline-block mb-8 px-5 py-2 border border-bakery-cream/20 rounded-full backdrop-blur-md bg-white/5"
          >
            <p className="text-bakery-cream uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold">
              Artisan Bakery & Patisserie
            </p>
          </motion.div>
          
          <h1 className="text-bakery-cream font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-12 text-balance drop-shadow-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="block"
            >
              Baked with <span className="italic text-bakery-caramel font-light">Passion,</span>
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="block mt-2"
            >
              Crafted for <span className="font-sans font-bold tracking-tight">You</span>
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link
              href="/menu"
              className="group relative inline-flex items-center justify-center bg-bakery-cream text-bakery-brown px-12 py-4 uppercase tracking-widest text-xs font-bold overflow-hidden transition-all duration-500 hover:text-white"
            >
              <span className="relative z-10 transition-colors duration-500 group-hover:text-white">Explore Our Menu</span>
              <span className="absolute inset-0 w-full h-full bg-bakery-caramel scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></span>
            </Link>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-bakery-cream/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-[9px] uppercase tracking-[0.3em] font-medium">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-bakery-cream/70 to-transparent"
          />
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-40 bg-transparent px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-[3/4] shadow-2xl"
            >
              <Image
                src="/images/story_baker.png"
                alt="Baker working"
                fill
                className="object-cover rounded-sm"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="px-4 lg:px-10"
            >
              <h2 className="font-serif text-5xl lg:text-6xl mb-10 leading-tight">A Tradition of <br/><span className="text-bakery-caramel italic font-light">Excellence</span></h2>
              <p className="text-xl leading-relaxed mb-8 text-bakery-brown/80 font-light">
                At Crumb & Bloom, we believe that baking is an art form. Every morning, our master bakers combine traditional techniques with the finest ethically sourced ingredients to create pastries that delight the senses.
              </p>
              <p className="text-xl leading-relaxed mb-12 text-bakery-brown/80 font-light">
                Our journey began with a simple sourdough starter and a dream. Today, we bring a slice of Parisian elegance to your neighborhood.
              </p>
              <Link
                href="/about"
                className="inline-block border-b-2 border-bakery-brown pb-2 uppercase tracking-[0.2em] text-xs font-semibold hover:text-bakery-caramel hover:border-bakery-caramel transition-all duration-300"
              >
                Discover Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 bg-white px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="uppercase tracking-[0.2em] text-bakery-caramel text-xs font-bold mb-6">Our Favorites</p>
              <h2 className="font-serif text-5xl lg:text-6xl font-light">New Additions</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="mt-6 md:mt-0"
            >
              <Link href="/menu" className="inline-block border-b-2 border-bakery-brown pb-2 uppercase tracking-[0.2em] text-xs font-semibold hover:text-bakery-caramel hover:border-bakery-caramel transition-all duration-300">
                View All Products
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURED_PRODUCTS.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-bakery-brown text-bakery-cream px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="font-serif text-5xl mb-6">Join Our Inner Circle</h2>
          <p className="text-bakery-softBeige text-lg mb-10">Subscribe to receive exclusive offers, early access to seasonal menus, and baking tips from our masters.</p>
          <form className="flex flex-col md:flex-row gap-4 justify-center" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent border border-bakery-softBeige/30 px-6 py-4 focus:outline-none focus:border-bakery-caramel transition-colors md:w-96"
            />
            <button className="bg-bakery-cream text-bakery-brown px-8 py-4 uppercase tracking-widest text-sm hover:bg-bakery-caramel hover:text-white transition-colors">
              Subscribe
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
