"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h1 className="font-serif text-5xl md:text-6xl mb-6 text-balance mx-auto">Our Story</h1>
          <p className="text-lg text-bakery-brown/70 max-w-2xl mx-auto text-balance">
            Rooted in tradition, passionate about flavor.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square md:aspect-[4/5] rounded-t-full overflow-hidden"
          >
            <Image
              src="/images/story_baker.png"
              alt="Baker preparing dough"
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl mb-6">The Journey Begins</h2>
            <p className="text-lg leading-relaxed mb-6 text-bakery-brown/80">
              Crumb & Bloom was born out of a profound love for the art of French baking and a desire to bring unparalleled quality to our local community.
            </p>
            <p className="text-lg leading-relaxed text-bakery-brown/80">
              Our founder, trained in Paris, spent years perfecting the delicate balance of butter, flour, and time. Today, that dedication is baked into every single item that leaves our ovens.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 md:order-1"
          >
            <h2 className="font-serif text-4xl mb-6">Uncompromising Quality</h2>
            <p className="text-lg leading-relaxed mb-6 text-bakery-brown/80">
              We source our ingredients meticulously. From grass-fed butter to organic, stone-milled flours, we believe that the best pastries start with the best components.
            </p>
            <p className="text-lg leading-relaxed text-bakery-brown/80">
              We never rush the process. True artisan baking requires patience—allowing flavors to develop naturally and doughs to ferment slowly.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 relative aspect-square md:aspect-[4/5] rounded-b-full overflow-hidden"
          >
            <Image
              src="/images/story_ingredients.png"
              alt="Fresh ingredients"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
