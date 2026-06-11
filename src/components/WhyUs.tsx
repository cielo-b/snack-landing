"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const forOperators = [
  "Real-time inventory and sales dashboard",
  "Email alerts for offline machines and low stock",
  "Automated batch and warehouse tracking",
  "Multi-machine management from one account",
  "Full transaction history with Excel export",
  "Role-based access: Admin, Supplier, Super Admin",
];

const forCustomers = [
  "Pay with MTN MoMo or Airtel Money — no card",
  "Instant dispensing after payment confirmation",
  "Automatic refund if machine fails to dispense",
  "24/7 availability — no cashier required",
  "Real-time payment status on the screen",
  "Support contact visible on every machine",
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 font-semibold text-xs uppercase tracking-widest mb-4">
            Why SnackSprint
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Built for operators{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
              and customers
            </span>
          </h2>
          <p className="mt-4 text-slate-500 text-lg">
            Every feature was designed with one goal: make vending profitable for operators and delightful for customers.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          {/* Operator card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="bg-slate-900 rounded-3xl p-8 border border-slate-800 group hover:border-slate-700 transition-all"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🖥️
              </div>
              <div>
                <h3 className="font-black text-white text-lg">For Machine Operators</h3>
                <p className="text-slate-500 text-sm">Full control from the dashboard</p>
              </div>
            </div>
            <ul className="space-y-3.5">
              {forOperators.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Customer card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="bg-gradient-to-br from-green-500 to-emerald-700 rounded-3xl p-8 shadow-xl shadow-green-200/50 group transition-all"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🛍️
              </div>
              <div>
                <h3 className="font-black text-white text-lg">For Customers</h3>
                <p className="text-green-100/70 text-sm">Fast, simple, and safe</p>
              </div>
            </div>
            <ul className="space-y-3.5">
              {forCustomers.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={16} className="text-green-200 mt-0.5 flex-shrink-0" />
                  <span className="text-white/90 text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 border border-slate-700/50"
        >
          <div>
            <h3 className="text-2xl font-black text-white">Ready to modernize your vending?</h3>
            <p className="mt-1.5 text-slate-400">
              Join Rwanda&apos;s growing smart vending network — fully automated, always profitable.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-black text-sm transition-all shadow-xl shadow-green-900/50 hover:-translate-y-1"
          >
            Get in Touch →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
