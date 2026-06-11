"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { target: 24, suffix: "/7", label: "Always Available", desc: "Machines never close. Your revenue doesn't sleep." },
  { target: 4, suffix: "", label: "Payment Gateways", desc: "MTN, Airtel, IremboPay, IntouchPay — fully integrated." },
  { target: 3, suffix: "s", label: "Avg Payment Speed", prefix: "<", desc: "From tap to dispense in under 3 seconds." },
  { target: 100, suffix: "%", label: "Refund Coverage", desc: "Every hardware failure triggers an automatic refund." },
];

export default function Stats() {
  return (
    <section className="py-24 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 gradient-animate relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3" />
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight">
            Numbers that matter
          </h2>
          <p className="mt-3 text-green-100 text-lg">
            The platform that keeps vending machines profitable and customers happy.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ target, suffix, label, desc, prefix }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="bg-white/10 backdrop-blur rounded-2xl p-7 border border-white/15 hover:bg-white/15 transition-all"
            >
              <p className="text-5xl font-black text-white mb-2">
                <Counter target={target} suffix={suffix} prefix={prefix} />
              </p>
              <p className="text-white font-bold text-sm mb-1">{label}</p>
              <p className="text-green-100/70 text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
