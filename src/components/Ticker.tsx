const items = [
  "✦ MTN Mobile Money",
  "✦ Airtel Money",
  "✦ IremboPay",
  "✦ IntouchPay",
  "✦ Real-Time Inventory",
  "✦ Auto Refunds",
  "✦ 24/7 Uptime",
  "✦ Machine Monitoring",
  "✦ Smart Vending",
  "✦ Rwanda's #1 Network",
  "✦ Live Dashboard",
  "✦ Dynamic Advertising",
];

export default function Ticker() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-green-600 py-3.5 overflow-hidden border-y border-green-500/30">
      <div className="flex items-center gap-8 marquee-track whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="text-white/90 text-xs font-semibold tracking-widest uppercase flex-shrink-0">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
