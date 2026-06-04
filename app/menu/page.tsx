"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";

import { ALL_PRODUCTS } from "@/lib/data";

const CATEGORIES = ["All", "Pastries", "Cakes", "Bread", "Cookies"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl mb-6">Our Menu</h1>
          <p className="text-lg text-bakery-brown/70 max-w-2xl mx-auto">
            Discover our collection of artisanal baked goods, made fresh daily with love and the finest ingredients.
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full uppercase tracking-widest text-xs font-semibold transition-all duration-300 ${
                activeCategory === category 
                  ? "bg-bakery-brown text-bakery-cream" 
                  : "bg-transparent border border-bakery-softBeige text-bakery-brown hover:border-bakery-brown"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-bakery-brown/50 font-serif">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
