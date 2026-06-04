"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "./CartProvider";
import { Plus } from "lucide-react";

type ProductProps = {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    category: string;
    image: string;
  };
  index?: number;
};

export default function ProductCard({ product, index = 0 }: ProductProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group relative flex flex-col"
    >
      <Link href={`/product/${product.slug}`} className="block relative aspect-[4/5] overflow-hidden mb-6 bg-bakery-softBeige shadow-sm group-hover:shadow-xl transition-shadow duration-500 rounded-sm">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
              });
            }}
            className="pointer-events-auto translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white/90 backdrop-blur-sm text-bakery-brown px-8 py-4 uppercase tracking-widest text-xs font-semibold hover:bg-bakery-brown hover:text-white border border-transparent hover:border-white shadow-lg"
          >
            Add to Bag
          </button>
        </div>
      </Link>

      <div className="flex justify-between items-start">
        <div>
          <p className="text-bakery-caramel text-xs uppercase tracking-widest mb-2 font-semibold">
            {product.category}
          </p>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-2xl hover:text-bakery-caramel transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>
        <p className="font-serif text-xl">₹{product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
}
