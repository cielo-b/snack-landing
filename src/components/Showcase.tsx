"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const bentoItems = [
  {
    id: "main",
    title: "Smart Vending Machines",
    desc: "Deployed across Kigali and growing.",
    span: "lg:col-span-2 lg:row-span-2",
    img: "https://picsum.photos/seed/vending-machine-retail/800/600",
    overlay: "from-slate-900/80 via-slate-900/40 to-transparent",
    badge: { text: "● 12 Active Machines", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  },
  {
    id: "mobile",
    title: "Mobile Money First",
    desc: "MTN & Airtel natively integrated.",
    span: "lg:col-span-1",
    img: "https://picsum.photos/seed/mobile-payment-africa/600/400",
    overlay: "from-yellow-900/80 via-yellow-900/40 to-transparent",
    badge: { text: "MTN · Airtel · QR", color: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" },
  },
  {
    id: "snacks",
    title: "Premium Snack Selection",
    desc: "Chips, drinks, chocolates & more.",
    span: "lg:col-span-1",
    img: "https://picsum.photos/seed/snack-food-colorful/600/400",
    overlay: "from-orange-900/80 via-orange-900/40 to-transparent",
    badge: { text: "50+ Products", color: "bg-orange-500/20 text-orange-300 border-orange-500/30" },
  },
  {
    id: "dashboard",
    title: "Live Dashboard",
    desc: "Monitor every machine in real time.",
    span: "lg:col-span-1",
    img: "https://picsum.photos/seed/dashboard-analytics-dark/600/400",
    overlay: "from-blue-900/80 via-blue-900/40 to-transparent",
    badge: { text: "Real-time Analytics", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  },
  {
    id: "kigali",
    title: "Based in Kigali",
    desc: "Serving Rwanda's fastest growing city.",
    span: "lg:col-span-2",
    img: "https://picsum.photos/seed/kigali-city-modern/800/400",
    overlay: "from-slate-900/70 via-slate-900/30 to-transparent",
    badge: { text: "🇷🇼 Made in Rwanda", color: "bg-white/10 text-white border-white/20" },
  },
];

export default function Showcase() {
  return (
    <section id="showcase" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 font-semibold text-xs uppercase tracking-widest mb-4">
            The Platform in Action
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Built for the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
              real world
            </span>
          </h2>
          <p className="mt-4 text-slate-500 text-lg">
            From warehouse to machine lane, every part of the vending experience is covered.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 lg:grid-rows-2 gap-4 h-auto lg:h-[640px]">
          {bentoItems.map(({ id, title, desc, span, img, overlay, badge }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className={`${span} relative rounded-3xl overflow-hidden group cursor-default min-h-[220px]`}
            >
              <Image
                src={img}
                alt={title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${overlay}`} />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-full border mb-2 ${badge.color}`}>
                  {badge.text}
                </span>
                <h3 className="text-white font-black text-lg leading-tight">{title}</h3>
                <p className="text-white/70 text-sm mt-0.5">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
