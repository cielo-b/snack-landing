"use client";

import { motion } from "framer-motion";

const links = {
  Platform: ["Features", "How It Works", "Pricing", "Security"],
  Company: ["About Us", "Careers", "Blog", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Refund Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-500 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-white font-black text-sm">SS</span>
              </div>
              <span className="font-black text-lg text-white">
                Snack<span className="text-green-400">Sprint</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-slate-500 mb-6">
              Rwanda&apos;s smart vending network — powered by mobile money, driven by real-time intelligence.
            </p>
            <div className="flex gap-2">
              {[
                { label: "𝕏", href: "#" },
                { label: "in", href: "#" },
                { label: "fb", href: "#" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 bg-slate-800 hover:bg-green-600 rounded-lg flex items-center justify-center text-xs text-slate-400 hover:text-white transition-all"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-bold text-white text-sm mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm hover:text-green-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} SnackSprint. All rights reserved. Made with ❤️ in Rwanda.
          </p>
          <div className="flex gap-2">
            <span className="px-2.5 py-1 bg-yellow-900/30 text-yellow-600 rounded-full text-[10px] font-bold">MTN MoMo</span>
            <span className="px-2.5 py-1 bg-red-900/30 text-red-600 rounded-full text-[10px] font-bold">Airtel Money</span>
            <span className="px-2.5 py-1 bg-green-900/30 text-green-600 rounded-full text-[10px] font-bold">🇷🇼 Rwanda</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
