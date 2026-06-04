import React from "react";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const revalidate = 0; // Disable cache for admin

export default async function AdminPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-bakery-warmWhite">
      <div className="container mx-auto px-6 max-w-6xl">
        <h1 className="font-serif text-4xl mb-10">Admin Dashboard</h1>

        <div className="bg-bakery-cream p-8 shadow-sm">
          <h2 className="font-serif text-2xl mb-6">Recent Orders</h2>
          
          {orders.length === 0 ? (
            <p className="text-bakery-brown/60">No orders found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-bakery-softBeige text-sm uppercase tracking-widest text-bakery-brown/70">
                    <th className="py-4 px-4 font-semibold">Order ID</th>
                    <th className="py-4 px-4 font-semibold">Customer</th>
                    <th className="py-4 px-4 font-semibold">Date</th>
                    <th className="py-4 px-4 font-semibold">Total</th>
                    <th className="py-4 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-bakery-softBeige hover:bg-bakery-softBeige/20 transition-colors">
                      <td className="py-4 px-4 font-medium">{order.orderNumber}</td>
                      <td className="py-4 px-4">
                        <div className="font-medium">{order.customerName}</div>
                        <div className="text-xs text-bakery-brown/60">{order.email}</div>
                      </td>
                      <td className="py-4 px-4 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-4 px-4 font-serif text-lg">₹{order.totalAmount.toFixed(2)}</td>
                      <td className="py-4 px-4">
                        <span className="bg-green-100 text-green-800 px-3 py-1 text-xs uppercase tracking-widest font-semibold rounded-full">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
