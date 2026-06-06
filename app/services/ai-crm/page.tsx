import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { BarChart3, ArrowRight, CheckCircle2, TrendingUp, Users, FileText, Bell, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "AI-Powered CRM — QIVA Labs",
  description: "Turn every WhatsApp conversation into structured business data. Track customers, orders, payments, and trends — all automatically from your chats.",
};

const features = [
  { icon: <Users size={20} />, title: "Auto Customer Profiles", desc: "Every buyer gets a profile built from their WhatsApp history — order patterns, preferred products, payment behaviour, and credit history." },
  { icon: <FileText size={20} />, title: "Order History Timeline", desc: "See every order, every rate quoted, every delivery — for every customer — in a clean timeline. No manual entry ever." },
  { icon: <TrendingUp size={20} />, title: "Business Analytics", desc: "Top buyers, best-selling products, revenue trends, seasonal patterns — all from your daily WhatsApp conversations." },
  { icon: <Bell size={20} />, title: "Smart Alerts", desc: "Get notified about overdue payments, inactive customers, unusual order drops, or price-sensitive buyers automatically." },
  { icon: <Search size={20} />, title: "Instant Search", desc: "Find any customer, any order, any rate, any conversation in seconds. No more scrolling through WhatsApp chats." },
  { icon: <BarChart3 size={20} />, title: "Payment Tracking", desc: "Outstanding amounts, payment history, credit terms — tracked automatically for every buyer. Never lose a rupee." },
];

export default function AiCrmPage() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-28 pb-20 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0A1628, #0d2040)" }}>
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "linear-gradient(#0B9BAA 1px, transparent 1px), linear-gradient(90deg, #0B9BAA 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6" style={{ background: "#0B9BAA22", color: "#0B9BAA", border: "1px solid #0B9BAA44" }}>
            <BarChart3 size={12} /> AI-Powered CRM
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
            Every Chat Becomes <span style={{ color: "#0B9BAA" }}>Business Intelligence</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto mb-8">
            The QIVA CRM reads every WhatsApp conversation and automatically builds structured customer data — orders, payments, preferences, trends. No spreadsheets. No data entry.
          </p>
          <Link href="/enroll" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg" style={{ background: "linear-gradient(135deg, #0B9BAA, #087a87)" }}>
            Get Started Free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#0A1628" }}>Your Entire Business in One Dashboard</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Built specifically for mandi traders — not a generic CRM adapted for agriculture.</p>
          </AnimatedSection>

          {/* Mock dashboard */}
          <AnimatedSection className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
            <div className="px-5 py-4 flex items-center gap-2" style={{ background: "#0A1628" }}>
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-4 text-xs text-gray-400">QIVA CRM Dashboard</span>
            </div>
            <div className="p-6" style={{ background: "#f8fafc" }}>
              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Active Buyers", value: "247", change: "+12 this week" },
                  { label: "Orders Today", value: "38", change: "↑ 8 from yesterday" },
                  { label: "Outstanding (₹)", value: "1.2L", change: "14 buyers pending" },
                  { label: "Revenue (MTD)", value: "₹18.4L", change: "+22% vs last month" },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-500 mb-1">{s.label}</p>
                    <p className="text-xl font-bold mb-0.5" style={{ color: "#0A1628" }}>{s.value}</p>
                    <p className="text-[11px]" style={{ color: "#0B9BAA" }}>{s.change}</p>
                  </div>
                ))}
              </div>
              {/* Customer table */}
              <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold" style={{ color: "#0A1628" }}>Recent Customers</p>
                </div>
                {[
                  { name: "Ramesh Agarwal", orders: 23, outstanding: "₹0", status: "Paid" },
                  { name: "Suresh Produce Co.", orders: 41, outstanding: "₹8,400", status: "Pending" },
                  { name: "Mahesh Traders", orders: 17, outstanding: "₹0", status: "Paid" },
                  { name: "Dinesh & Sons", orders: 56, outstanding: "₹22,000", status: "Overdue" },
                ].map((c) => (
                  <div key={c.name} className="px-4 py-3 border-b border-gray-50 flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-800">{c.name}</span>
                    <span className="text-gray-500 hidden sm:block">{c.orders} orders</span>
                    <span className="text-gray-600 hidden sm:block">{c.outstanding}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${c.status === "Paid" ? "bg-green-100 text-green-700" : c.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Features */}
      <section className="py-20" style={{ background: "#f8fafc" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold" style={{ color: "#0A1628" }}>CRM Features Built for Mandis</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 70} className="group p-6 rounded-2xl border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all duration-300 cursor-pointer bg-white">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, #0B9BAA, #0A1628)" }}>
                  {f.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1.5" style={{ color: "#0A1628" }}>{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#0A1628" }}>Start Building Your Mandi CRM Today</h2>
            <p className="text-gray-500 mb-8">No data entry. No spreadsheets. Just plug in your WhatsApp and QIVA does the rest.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/enroll" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm cursor-pointer hover:scale-105 transition-all duration-200" style={{ background: "linear-gradient(135deg, #0B9BAA, #0A1628)" }}>
                Get Started <ArrowRight size={16} />
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm cursor-pointer border border-gray-200 text-gray-700 hover:border-teal-400 transition-all duration-200">
                View Pricing
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
