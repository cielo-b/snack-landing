"use client";

import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Zap, ShieldCheck, TrendingUp } from "lucide-react";

const floatingBadges = [
  { icon: "✓", label: "Payment Received", sub: "Dispensing now...", color: "from-green-500 to-emerald-600", delay: 0 },
  { icon: "⚡", label: "2.4s avg payment", sub: "Fastest in Rwanda", color: "from-blue-500 to-cyan-600", delay: 0.4 },
  { icon: "🔄", label: "Auto Refund", sub: "Hardware protected", color: "from-purple-500 to-violet-600", delay: 0.8 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden dot-grid-dark">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb-1 absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-green-600/15 rounded-full blur-[120px]" />
        <div className="orb-2 absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="orb-3 absolute top-3/4 left-2/3 w-[400px] h-[400px] bg-cyan-600/8 rounded-full blur-[80px]" />
      </div>

      {/* Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(22,163,74,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(22,163,74,0.04)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left copy ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/25 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-semibold uppercase tracking-widest">
                Live · Smart Vending in Rwanda
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight"
            >
              Snacks on
              <span className="block shimmer-text">Demand. 24/7.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-slate-400 leading-relaxed max-w-lg"
            >
              Rwanda&apos;s smartest vending network — pay with{" "}
              <span className="text-yellow-400 font-semibold">MTN MoMo</span> or{" "}
              <span className="text-red-400 font-semibold">Airtel Money</span>, get your
              snacks in seconds. Fully automated, always online.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm transition-all shadow-xl shadow-green-900/40 hover:shadow-green-500/30 hover:-translate-y-1"
              >
                See How It Works
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/15 text-white hover:bg-white/10 font-bold text-sm transition-all hover:-translate-y-1"
              >
                Partner With Us
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 flex flex-wrap items-center gap-6"
            >
              {[
                { icon: Smartphone, label: "MTN & Airtel Ready" },
                { icon: Zap, label: "Instant Dispensing" },
                { icon: ShieldCheck, label: "Auto Refunds" },
                { icon: TrendingUp, label: "Live Dashboard" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-slate-500 text-sm">
                  <Icon size={14} className="text-green-500" />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: machine mockup ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Machine body */}
              <div className="relative w-72 h-[500px] glow-green rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl border border-slate-700/50" />

                {/* Header */}
                <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-r from-green-600 to-emerald-600 flex items-center px-4 gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/60 animate-pulse" />
                  <span className="text-white/80 text-[10px] font-mono font-bold tracking-widest">SNACKSPRINT v2.1</span>
                  <span className="ml-auto text-white/60 text-[9px]">● ONLINE</span>
                </div>

                {/* Screen */}
                <div className="absolute top-14 left-4 right-4 bottom-20 bg-slate-950 rounded-2xl overflow-hidden border border-slate-700/30">
                  <div className="h-8 bg-slate-900 flex items-center px-3 border-b border-slate-800">
                    <span className="text-slate-400 text-[9px]">SELECT YOUR SNACKS</span>
                    <span className="ml-auto text-green-400 text-[9px] font-mono">3 items</span>
                  </div>
                  <div className="p-2 space-y-1.5 overflow-hidden">
                    {[
                      { name: "Pringles Original", price: "600 RWF", lane: "A1", qty: 8, hot: true },
                      { name: "Dairy Milk Choco", price: "500 RWF", lane: "B2", qty: 5, hot: false },
                      { name: "Lays Classic BBQ", price: "700 RWF", lane: "C1", qty: 12, hot: true },
                      { name: "Fanta Orange", price: "400 RWF", lane: "D3", qty: 9, hot: false },
                      { name: "Coca Cola 330ml", price: "500 RWF", lane: "D4", qty: 7, hot: false },
                    ].map((item, i) => (
                      <motion.div
                        key={item.name}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + i * 0.08 }}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-2 border ${i === 0 ? "bg-green-500/10 border-green-500/30" : "bg-slate-800/50 border-slate-700/30"}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500 text-[8px] font-mono">{item.lane}</span>
                          <div>
                            <p className="text-white text-[9px] font-semibold">{item.name}</p>
                            <p className="text-green-400 text-[8px]">{item.price}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {item.hot && <span className="text-[7px] bg-orange-500/20 text-orange-400 px-1 rounded">HOT</span>}
                          <span className="text-slate-500 text-[8px]">×{item.qty}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Payment area */}
                <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                  <div className="glass rounded-xl p-3">
                    <p className="text-slate-400 text-[9px] font-semibold uppercase tracking-wider mb-2">PAY WITH</p>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-yellow-500/15 border border-yellow-500/30 rounded-lg p-2 text-center cursor-pointer hover:bg-yellow-500/25 transition-colors">
                        <span className="text-yellow-400 text-[9px] font-bold">MTN MoMo</span>
                      </div>
                      <div className="flex-1 bg-red-500/15 border border-red-500/30 rounded-lg p-2 text-center cursor-pointer hover:bg-red-500/25 transition-colors">
                        <span className="text-red-400 text-[9px] font-bold">Airtel Money</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl py-3 text-center cursor-pointer hover:from-green-400 hover:to-emerald-500 transition-all">
                    <span className="text-white text-xs font-black tracking-wide">PAY NOW</span>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              {floatingBadges.map((badge, i) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + badge.delay, duration: 0.4 }}
                  style={{ animationDelay: `${i * 0.8}s` }}
                  className={`float-card absolute glass-dark rounded-2xl px-3.5 py-2.5 shadow-xl ${
                    i === 0 ? "-right-8 top-24" :
                    i === 1 ? "-left-10 top-1/2" :
                    "-right-6 bottom-32"
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${badge.color} flex items-center justify-center text-xs mb-1`}>
                    {badge.icon}
                  </div>
                  <p className="text-white text-[9px] font-bold whitespace-nowrap">{badge.label}</p>
                  <p className="text-slate-400 text-[8px]">{badge.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/8"
        >
          {[
            { value: "24/7", label: "Availability" },
            { value: "4", label: "Payment Gateways" },
            { value: "<3s", label: "Payment Speed" },
            { value: "100%", label: "Auto Refund on Failure" },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white/[0.03] hover:bg-white/[0.06] px-8 py-7 text-center transition-colors">
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">{value}</p>
              <p className="text-slate-500 text-xs mt-1.5 font-medium">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
