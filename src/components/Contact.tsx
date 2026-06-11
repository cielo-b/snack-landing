"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="py-28 bg-white relative overflow-hidden">
      {/* Top gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-green-50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 font-semibold text-xs uppercase tracking-widest mb-5">
              Contact Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Let&apos;s build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
                something great
              </span>
            </h2>
            <p className="mt-4 text-slate-500 text-lg leading-relaxed">
              Whether you want to deploy SnackSprint machines, become a supplier, or partner with us — we&apos;d love to hear from you.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: MapPin, label: "Location", value: "Kigali, Rwanda" },
                { icon: Mail, label: "Email", value: "hello@snacksprint.rw" },
                { icon: Phone, label: "Phone", value: "+250 788 000 000" },
              ].map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 transition-all">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-medium">{label}</p>
                    <p className="text-slate-900 font-bold text-sm">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Payment badges */}
            <div className="mt-10">
              <p className="text-slate-400 text-xs uppercase tracking-widest mb-3 font-medium">Supported payments</p>
              <div className="flex gap-3 flex-wrap">
                {[
                  { label: "MTN MoMo", style: "bg-yellow-50 border-yellow-200 text-yellow-700" },
                  { label: "Airtel Money", style: "bg-red-50 border-red-200 text-red-700" },
                  { label: "IremboPay", style: "bg-blue-50 border-blue-200 text-blue-700" },
                  { label: "QR Code", style: "bg-slate-50 border-slate-200 text-slate-600" },
                ].map(({ label, style }) => (
                  <span key={label} className={`px-4 py-2 rounded-xl border text-xs font-bold ${style}`}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-100"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <span className="text-4xl">✅</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-500">We&apos;ll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { label: "Full Name", type: "text", placeholder: "Jean de Dieu" },
                    { label: "Phone Number", type: "tel", placeholder: "+250 7XX XXX XXX" },
                  ].map(({ label, type, placeholder }) => (
                    <div key={label}>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">{label}</label>
                      <input
                        type={type}
                        required
                        placeholder={placeholder}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">I&apos;m interested in...</label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition"
                  >
                    <option value="">Select an option</option>
                    <option>Deploying machines at my location</option>
                    <option>Becoming a product supplier</option>
                    <option>Partnership / Investment</option>
                    <option>General inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us more about what you need..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-black text-sm transition-all shadow-xl shadow-green-200"
                >
                  Send Message
                  <Send size={15} />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
