"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl mb-6">Contact Us</h1>
          <p className="text-lg text-bakery-brown/70 max-w-2xl mx-auto">
            We'd love to hear from you. Stop by for a fresh pastry, or drop us a message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-serif text-3xl mb-8">Get In Touch</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-widest mb-2">Name</label>
                  <input type="text" className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                </div>
                <div>
                  <label className="block text-sm font-semibold uppercase tracking-widest mb-2">Email</label>
                  <input type="email" className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold uppercase tracking-widest mb-2">Message</label>
                <textarea rows={6} className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3"></textarea>
              </div>
              <button className="bg-bakery-brown text-bakery-cream px-10 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-bakery-caramel transition-colors">
                Send Message
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-bakery-warmWhite p-10 lg:p-16 flex flex-col justify-center"
          >
            <div className="space-y-10">
              <div className="flex gap-4 items-start">
                <MapPin className="w-6 h-6 text-bakery-caramel shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl mb-2">Location</h3>
                  <p className="text-bakery-brown/70 font-sans">123 Artisan Bakery Lane<br />Bandra West, Mumbai 400050</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <Clock className="w-6 h-6 text-bakery-caramel shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl mb-2">Opening Hours</h3>
                  <p className="text-bakery-brown/70 font-sans">Monday - Friday: 7am - 5pm<br />Saturday - Sunday: 8am - 4pm</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="w-6 h-6 text-bakery-caramel shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl mb-2">Phone</h3>
                  <p className="text-bakery-brown/70 font-sans">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail className="w-6 h-6 text-bakery-caramel shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl mb-2">Email</h3>
                  <p className="text-bakery-brown/70 font-sans">hello@crumbandbloom.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
