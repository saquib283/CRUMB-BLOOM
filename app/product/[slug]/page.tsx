"use client";

import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCart } from "@/components/CartProvider";
import { Minus, Plus, ChevronLeft } from "lucide-react";
import Link from "next/link";

import { ALL_PRODUCTS } from "@/lib/data";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  const product = ALL_PRODUCTS.find(p => p.slug === resolvedParams.slug);

  if (!product) {
    return (
      <div className="pt-40 min-h-screen text-center">
        <h1 className="font-serif text-4xl mb-4">Product Not Found</h1>
        <Link href="/menu" className="border-b border-bakery-brown pb-1 uppercase tracking-widest text-sm">Return to Menu</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      });
    }
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        <Link href="/menu" className="inline-flex items-center gap-2 uppercase tracking-widest text-xs font-semibold hover:text-bakery-caramel transition-colors mb-10 mt-6">
          <ChevronLeft className="w-4 h-4" /> Back to Menu
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square md:aspect-[4/5] bg-bakery-softBeige"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="uppercase tracking-widest text-bakery-caramel text-sm font-semibold mb-4">{product.category}</p>
            <h1 className="font-serif text-4xl lg:text-5xl mb-4">{product.name}</h1>
            <p className="font-serif text-2xl mb-8">₹{product.price.toFixed(2)}</p>
            
            <p className="text-bakery-brown/80 font-sans leading-relaxed mb-10 text-lg">
              {product.description}
            </p>

            <div className="mb-10">
              <h4 className="uppercase tracking-widest text-xs font-bold mb-3 border-b border-bakery-softBeige pb-2">Ingredients</h4>
              <p className="text-bakery-brown/70 font-sans text-sm">{product.ingredients}</p>
            </div>

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-4 border border-bakery-brown px-4 py-3">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-bakery-caramel"><Minus className="w-4 h-4" /></button>
                <span className="w-6 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="hover:text-bakery-caramel"><Plus className="w-4 h-4" /></button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-bakery-brown text-bakery-cream px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-black transition-colors"
              >
                Add to Bag - ₹{(product.price * quantity).toFixed(2)}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
