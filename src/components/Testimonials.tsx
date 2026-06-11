"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "SnackSprint completely transformed how we manage our vending machines. The real-time dashboard and auto-refund feature alone saved us hours of manual work every week.",
    name: "Jean-Pierre M.",
    role: "Vending Operator, Kigali CBD",
    avatar: "JP",
    color: "from-green-500 to-emerald-600",
    stars: 5,
  },
  {
    quote: "Customers love how fast the payments go through. MTN MoMo integration is flawless — we've seen a 40% increase in sales since switching to SnackSprint.",
    name: "Amina K.",
    role: "Mall Manager, Nyamirambo",
    avatar: "AK",
    color: "from-blue-500 to-cyan-600",
    stars: 5,
  },
  {
    quote: "The inventory tracking system is incredible. We always know exactly what's in each machine lane before we even get there for restocking. Game changer.",
    name: "David R.",
    role: "Warehouse & Logistics, Remera",
    avatar: "DR",
    color: "from-purple-500 to-violet-600",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-dark" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 font-semibold text-xs uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">
            Trusted by operators{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
              across Rwanda
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, role, avatar, color, stars }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-dark rounded-3xl p-7 hover:border-white/15 transition-all group"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: stars }).map((_, j) => (
                  <span key={j} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-7">
                &ldquo;{quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-black text-xs flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  {avatar}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{name}</p>
                  <p className="text-slate-500 text-xs">{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
