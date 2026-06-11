"use client";

import { motion } from "framer-motion";
import {
  Smartphone, BarChart3, RefreshCcw, Package,
  Wifi, Bell, ShieldCheck, Tv2,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Mobile Money Payments",
    description: "Pay instantly via MTN MoMo or Airtel Money — no card, no cash. Rwanda's top wallets, fully integrated.",
    gradient: "from-yellow-400 to-orange-500",
    glow: "group-hover:shadow-yellow-500/20",
    bg: "group-hover:bg-yellow-50",
  },
  {
    icon: RefreshCcw,
    title: "Automatic Refunds",
    description: "Hardware failure? Customer gets refunded to their mobile wallet in seconds. Zero manual work.",
    gradient: "from-green-400 to-emerald-600",
    glow: "group-hover:shadow-green-500/20",
    bg: "group-hover:bg-green-50",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboard",
    description: "Live view of every transaction, machine health, inventory and revenue across your entire fleet.",
    gradient: "from-blue-400 to-cyan-600",
    glow: "group-hover:shadow-blue-500/20",
    bg: "group-hover:bg-blue-50",
  },
  {
    icon: Package,
    title: "Smart Inventory",
    description: "Track stock from warehouse to lane. Batch management, machine allocation, and mismatch alerts.",
    gradient: "from-purple-400 to-violet-600",
    glow: "group-hover:shadow-purple-500/20",
    bg: "group-hover:bg-purple-50",
  },
  {
    icon: Bell,
    title: "Proactive Alerts",
    description: "Email alerts the moment a machine goes offline, stock dips below threshold, or a batch depletes.",
    gradient: "from-orange-400 to-red-500",
    glow: "group-hover:shadow-orange-500/20",
    bg: "group-hover:bg-orange-50",
  },
  {
    icon: Wifi,
    title: "Remote Machine Sync",
    description: "Push product catalogs, settings, and adverts to all machines from the cloud — no USB needed.",
    gradient: "from-cyan-400 to-teal-600",
    glow: "group-hover:shadow-cyan-500/20",
    bg: "group-hover:bg-cyan-50",
  },
  {
    icon: Tv2,
    title: "Dynamic Advertising",
    description: "Schedule image or video ads per machine, time slot, and date range from the dashboard.",
    gradient: "from-pink-400 to-rose-600",
    glow: "group-hover:shadow-pink-500/20",
    bg: "group-hover:bg-pink-50",
  },
  {
    icon: ShieldCheck,
    title: "Hardware Detection",
    description: "Every dispense is tracked per lane with status codes. Success, empty lane, or hardware error — detected automatically.",
    gradient: "from-slate-400 to-slate-600",
    glow: "group-hover:shadow-slate-500/20",
    bg: "group-hover:bg-slate-50",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <section id="features" className="py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 font-semibold text-xs uppercase tracking-widest mb-4">
            Platform Features
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Everything to run a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
              vending empire
            </span>
          </h2>
          <p className="mt-4 text-slate-500 text-lg leading-relaxed">
            Payments, inventory, monitoring, and advertising — all in one platform built for Rwanda.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map(({ icon: Icon, title, description, gradient, glow, bg }) => (
            <motion.div
              key={title}
              variants={card}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`group relative bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl ${glow} transition-all duration-300 cursor-default overflow-hidden`}
            >
              {/* Hover bg tint */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${bg} rounded-2xl`} />

              <div className="relative">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${gradient} shadow-lg mb-4`}>
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-2 leading-snug">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
