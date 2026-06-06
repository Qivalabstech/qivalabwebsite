import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle2, ArrowRight, MessageCircle, Clock, Users, Zap, RefreshCw, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "AI-Powered WhatsApp Bot — QIVA Labs",
  description: "Smart WhatsApp bots that run under your own number, speaking real mandi language. Handle orders, bhav queries, and follow-ups 24/7 without staff.",
};

const howItWorks = [
  { step: "01", title: "Connect Your WhatsApp Number", desc: "We link QIVA to your existing WhatsApp Business number. No new number, no setup hassle. Your buyers see only you." },
  { step: "02", title: "Train It on Your Business", desc: "We feed it your product list, rates, customer history, and response style — so it sounds like you, not a robot." },
  { step: "03", title: "Bot Goes Live 24/7", desc: "From that moment, every message is handled automatically — orders, rate queries, delivery tracking, payment reminders." },
  { step: "04", title: "You Review, Not Reply", desc: "You get a daily summary of all conversations. Review the dashboard. Focus on growing your business, not typing." },
];

const capabilities = [
  { icon: <MessageCircle size={20} />, title: "Order Taking", desc: "Accepts orders in any format — voice transcription, text, or structured messages." },
  { icon: <Zap size={20} />, title: "Instant Rate Replies", desc: "Sends today's rates within seconds. Customers never wait. Rates update live from your input." },
  { icon: <Clock size={20} />, title: "Payment Reminders", desc: "Automatically follows up on outstanding payments — politely, in the buyer's language." },
  { icon: <Users size={20} />, title: "Customer Recognition", desc: "Recognises returning customers and greets them by name. Knows their history, preferences, and credit." },
  { icon: <RefreshCw size={20} />, title: "Delivery Updates", desc: "Sends automatic dispatch confirmations and delivery ETAs so buyers never need to call." },
  { icon: <Globe size={20} />, title: "Multi-Language", desc: "Fluent in Hindi, Marathi, Gujarati, and English. Switches languages mid-conversation automatically." },
];

export default function WhatsAppBotPage() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-28 pb-20 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0A1628, #0d2040)" }}>
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "linear-gradient(#0B9BAA 1px, transparent 1px), linear-gradient(90deg, #0B9BAA 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6" style={{ background: "#0B9BAA22", color: "#0B9BAA", border: "1px solid #0B9BAA44" }}>
            <MessageCircle size={12} /> AI-Powered WhatsApp Bot
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
            Your WhatsApp — <span style={{ color: "#0B9BAA" }}>Always On.</span><br />Even at 3 AM.
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto mb-8">
            A smart AI bot runs under your own WhatsApp number, speaking real mandi language. Orders, bhav, follow-ups — handled automatically. Your buyers never know it is automated.
          </p>
          <Link href="/enroll" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg" style={{ background: "linear-gradient(135deg, #0B9BAA, #087a87)" }}>
            Get Started Free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#0A1628" }}>What the Bot Handles</h2>
            <p className="text-gray-500">Everything a WhatsApp operator does — but faster, cheaper, and 24/7.</p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 70} className="group p-6 rounded-2xl border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all duration-300 cursor-pointer bg-white">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-white" style={{ background: "linear-gradient(135deg, #0B9BAA, #0A1628)" }}>
                  {c.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1.5" style={{ color: "#0A1628" }}>{c.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{c.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20" style={{ background: "#f8fafc" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3" style={{ color: "#0A1628" }}>How It Works</h2>
            <p className="text-gray-500">Live in under 3 minutes. No technical knowledge needed.</p>
          </AnimatedSection>
          <div className="space-y-6">
            {howItWorks.map((h, i) => (
              <AnimatedSection key={h.step} delay={i * 100} className="flex gap-6 items-start p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="text-3xl font-black shrink-0" style={{ color: "#0B9BAA22" }}>{h.step}</div>
                <div>
                  <h3 className="font-semibold text-base mb-1" style={{ color: "#0A1628" }}>{h.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{h.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Included */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-10" style={{ color: "#0A1628" }}>Everything Included</h2>
            <div className="grid sm:grid-cols-2 gap-4 text-left mb-10">
              {[
                "WhatsApp Business API integration",
                "Unlimited messages per month",
                "Hindi, Marathi, Gujarati, English support",
                "Order management & tracking",
                "Automated payment reminders",
                "Daily conversation summaries",
                "Rate broadcast to customer groups",
                "Custom greeting & tone per your brand",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} style={{ color: "#0B9BAA" }} />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <Link href="/enroll" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm cursor-pointer hover:scale-105 transition-all duration-200" style={{ background: "linear-gradient(135deg, #0B9BAA, #0A1628)" }}>
              Start Free Trial <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
