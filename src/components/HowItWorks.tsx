"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Smartphone, Package } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ShoppingCart,
    title: "Browse & Select",
    description: "Customer browses the machine's touch screen, selects snacks, and sees the price in Rwandan Francs.",
    tag: "Up to 8 items per cart",
    color: "from-green-500 to-emerald-600",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Pay with Mobile Money",
    description: "Enters phone number and confirms the MTN MoMo or Airtel Money prompt. Done in seconds.",
    tag: "MTN & Airtel supported",
    color: "from-blue-500 to-cyan-600",
  },
  {
    number: "03",
    icon: Package,
    title: "Collect Instantly",
    description: "Machine dispenses after payment confirmation. If anything fails, the customer is automatically refunded.",
    tag: "Auto-refund on failure",
    color: "from-purple-500 to-violet-600",
  },
];

const txLines = [
  { label: "Cart", value: "Pringles × 1, Lays × 2", style: "bg-slate-800/50" },
  { label: "Total", value: "1,900 RWF", style: "bg-slate-800/50" },
  { label: "Phone", value: "07X XXX XXXX (MTN)", style: "bg-yellow-900/30 border border-yellow-800/40" },
  { label: "Payment", value: "✓ Confirmed", style: "bg-green-900/40 border border-green-700/40" },
  { label: "Dispense", value: "✓ All items delivered", style: "bg-green-900/40 border border-green-700/40" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — live transaction mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="glass-dark rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-3 text-slate-500 text-xs font-mono">transaction • live</span>
              </div>

              <div className="space-y-3">
                {txLines.map(({ label, value, style }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.12, duration: 0.4 }}
                    className={`${style} rounded-xl px-4 py-3 flex items-center justify-between`}
                  >
                    <span className="text-slate-400 text-xs font-medium">{label}</span>
                    <span className="text-white text-xs font-bold">{value}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
                className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between"
              >
                <span className="text-slate-600 text-xs font-mono">REF: SNK-20260610-8472</span>
                <span className="text-green-400 text-xs font-bold">● Complete</span>
              </motion.div>
            </div>

            {/* Stat cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="float-card absolute -top-5 -right-5 bg-white rounded-2xl shadow-2xl px-5 py-4 border border-slate-100"
            >
              <p className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">Avg. payment</p>
              <p className="text-slate-900 font-black text-3xl">2.4s</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="float-card-delay absolute -bottom-5 -left-5 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-2xl px-5 py-4"
            >
              <p className="text-green-100 text-[10px] font-medium uppercase tracking-wider">Success rate</p>
              <p className="text-white font-black text-3xl">99.8%</p>
            </motion.div>
          </motion.div>

          {/* Right — steps */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 font-semibold text-xs uppercase tracking-widest mb-4">
                How It Works
              </span>
              <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">
                From selection to snack{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                  in seconds
                </span>
              </h2>
              <p className="mt-4 text-slate-400 text-lg leading-relaxed">
                Designed to be the fastest, most frictionless vending experience in Rwanda.
              </p>
            </motion.div>

            <div className="mt-10 space-y-0">
              {steps.map(({ number, icon: Icon, title, description, tag, color }, i) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="flex gap-5 group"
                >
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-slate-700 to-transparent mt-2 mb-2 min-h-[32px]" />
                    )}
                  </div>
                  <div className={`pb-8 ${i === steps.length - 1 ? "pb-0" : ""}`}>
                    <div className="flex items-center gap-2 mb-1 pt-2.5">
                      <span className="text-green-500 font-mono text-xs font-bold">{number}</span>
                      <h3 className="font-bold text-white text-base">{title}</h3>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
                    <span className="inline-block mt-2.5 text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
