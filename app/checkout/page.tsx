"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/components/CartProvider";
import Link from "next/link";
import { CheckCircle2, ChevronRight, CreditCard, Wallet, Banknote } from "lucide-react";

type Step = "details" | "payment" | "success";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<Step>("details");
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [orderId, setOrderId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          totalAmount: cartTotal,
          items: cart.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
          }))
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setOrderId(data.order.orderNumber);
        clearCart();
        setStep("success");
      }
    } catch (error) {
      console.error("Checkout failed", error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0 && step !== "success") {
    return (
      <div className="pt-40 pb-24 min-h-screen text-center">
        <h1 className="font-serif text-4xl mb-6">Your bag is empty</h1>
        <Link href="/menu" className="border-b border-bakery-brown pb-1 uppercase tracking-widest text-sm hover:text-bakery-caramel">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-bakery-warmWhite">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-12 flex justify-center items-center gap-4 text-sm uppercase tracking-widest font-semibold">
          <span className={step === "details" ? "text-bakery-caramel" : "text-bakery-brown/40"}>Details</span>
          <ChevronRight className="w-4 h-4 text-bakery-brown/20" />
          <span className={step === "payment" ? "text-bakery-caramel" : "text-bakery-brown/40"}>Payment</span>
          <ChevronRight className="w-4 h-4 text-bakery-brown/20" />
          <span className={step === "success" ? "text-bakery-caramel" : "text-bakery-brown/40"}>Complete</span>
        </div>

        <div className="bg-bakery-cream p-8 md:p-12 shadow-premium relative overflow-hidden min-h-[500px]">
          <AnimatePresence mode="wait">
            {step === "details" && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-serif text-3xl mb-8 border-b border-bakery-softBeige pb-4">Shipping Details</h2>
                <form onSubmit={handleDetailsSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-bakery-brown/70">Full Name</label>
                      <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-bakery-brown/70">Email</label>
                      <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-bakery-brown/70">Phone</label>
                    <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-bakery-brown/70">Delivery Address</label>
                    <textarea required rows={3} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3"></textarea>
                  </div>
                  
                  <div className="pt-6 flex justify-between items-center border-t border-bakery-softBeige">
                    <div className="font-serif text-xl">Total: ₹{cartTotal.toFixed(2)}</div>
                    <button type="submit" className="bg-bakery-brown text-bakery-cream px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-bakery-caramel transition-colors">
                      Continue to Payment
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === "payment" && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-serif text-3xl mb-8 border-b border-bakery-softBeige pb-4">Payment Method</h2>
                <form onSubmit={handlePaymentSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { id: "card", icon: CreditCard, label: "Credit Card" },
                      { id: "upi", icon: Wallet, label: "UPI" },
                      { id: "cash", icon: Banknote, label: "Cash on Delivery" }
                    ].map(method => (
                      <div
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`cursor-pointer border p-6 flex flex-col items-center justify-center gap-3 transition-colors ${paymentMethod === method.id ? 'border-bakery-caramel bg-bakery-caramel/5 text-bakery-caramel' : 'border-bakery-softBeige text-bakery-brown/60 hover:border-bakery-brown'}`}
                      >
                        <method.icon className="w-8 h-8" />
                        <span className="text-sm font-semibold uppercase tracking-widest">{method.label}</span>
                      </div>
                    ))}
                  </div>

                  {paymentMethod === "card" && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-bakery-brown/70">Card Number</label>
                        <input required type="text" placeholder="0000 0000 0000 0000" className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-bakery-brown/70">Expiry</label>
                          <input required type="text" placeholder="MM/YY" className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-widest mb-2 text-bakery-brown/70">CVC</label>
                          <input required type="text" placeholder="123" className="w-full bg-transparent border border-bakery-softBeige focus:border-bakery-caramel focus:outline-none px-4 py-3" />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-6 flex justify-between items-center border-t border-bakery-softBeige">
                    <button type="button" onClick={() => setStep("details")} className="text-sm uppercase tracking-widest font-semibold hover:text-bakery-caramel">
                      Back
                    </button>
                    <button disabled={isProcessing} type="submit" className="bg-bakery-brown text-bakery-cream px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-bakery-caramel transition-colors disabled:opacity-50">
                      {isProcessing ? "Processing..." : `Pay ₹${cartTotal.toFixed(2)}`}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="font-serif text-4xl mb-4">Order Confirmed!</h2>
                <p className="text-lg text-bakery-brown/70 mb-2">Thank you for your purchase, {formData.name}.</p>
                <p className="text-bakery-brown/50 mb-10">Your order number is <strong className="text-bakery-brown">{orderId}</strong></p>
                
                <Link href="/" className="inline-block bg-bakery-brown text-bakery-cream px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-bakery-caramel transition-colors">
                  Return to Home
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
