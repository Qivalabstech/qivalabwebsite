import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "QIVA Labs — AI WhatsApp Automation for Mandi Traders",
  description: "Smart bots under your own WhatsApp number — taking orders, answering bhav queries, and following up 24/7 in real mandi language. No extra staff needed.",
};

const stats = [
  { value: "24/7", label: "Order handling" },
  { value: "₹0", label: "Extra staff cost" },
  { value: "3 min", label: "Setup time" },
  { value: "4", label: "Languages supported" },
];

const features = [
  {
    title: "Speaks real mandi language",
    desc: "Understands bhav queries, order confirmations, and follow-ups in Hindi, Marathi, Gujarati, and English — exactly like your own staff.",
  },
  {
    title: "24/7 without any staff",
    desc: "Your WhatsApp bot handles orders and rate queries round the clock. Save ₹10–15k/month you spend on human WhatsApp operators.",
  },
  {
    title: "Remembers every customer",
    desc: "Full order history, preferred rates, and payment behaviour tracked automatically for every buyer. No manual entry ever.",
  },
  {
    title: "Auto CRM from conversations",
    desc: "Every WhatsApp chat becomes structured business data. See trends, outstanding payments, and top customers in one dashboard.",
  },
  {
    title: "Runs under your own number",
    desc: "Bots operate on your existing WhatsApp Business number. Your buyers always see your name and number — not ours.",
  },
  {
    title: "Enterprise white-label",
    desc: "B2B clients can license the full platform under their own brand with custom workflows, integrations, and dedicated support.",
  },
];

const steps = [
  { n: "01", title: "Connect your WhatsApp", desc: "We link QIVA to your existing WhatsApp Business number in minutes. No new number required." },
  { n: "02", title: "We train it on your business", desc: "Your product list, rates, customer names, and response style — the bot sounds exactly like you." },
  { n: "03", title: "Bot goes live 24/7", desc: "Every order, every bhav query, every payment follow-up handled automatically from that moment." },
  { n: "04", title: "You review, not reply", desc: "Get a daily business summary. Spend your time growing the business, not typing on WhatsApp." },
];

const testimonials = [
  {
    name: "Ramesh Agarwal",
    role: "Commission Agent, Azadpur Mandi, Delhi",
    quote: "Pehle 2 log sirf WhatsApp handle karte the. Ab ek bhi nahi chahiye. QIVA sab sambhal leta hai — orders, bhav, payment reminders sab.",
  },
  {
    name: "Suresh Patel",
    role: "Wholesale Trader, APMC Vashi, Mumbai",
    quote: "Customer ko lagta hai hum khud reply kar rahe hain. Actually bot kar raha hai. Mera ₹14,000/month staff cost zero ho gaya.",
  },
  {
    name: "Dinesh Shah",
    role: "Arhtiya, Unjha Mandi, Gujarat",
    quote: "CRM mein sab history milti hai. Kaunse buyer ne kitna liya, kab bhugtan kiya — sab automatic. Bahut time bachta hai.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{
        background: "linear-gradient(155deg, #0A1628 0%, #0c1e3a 55%, #0d2745 100%)",
        paddingTop: "7.5rem", paddingBottom: "5rem", position: "relative", overflow: "hidden",
      }}>
        {/* Subtle grid overlay */}
        <div aria-hidden style={{
          position: "absolute", inset: 0, opacity: 0.04, pointerEvents: "none",
          backgroundImage: "linear-gradient(#0B9BAA 1px, transparent 1px), linear-gradient(90deg, #0B9BAA 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }} />
        {/* Glow blob */}
        <div aria-hidden style={{
          position: "absolute", top: -120, right: -120, width: 600, height: 600,
          borderRadius: "50%", background: "radial-gradient(circle, rgba(11,155,170,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="container" style={{ position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "3rem", alignItems: "center" }}>
            {/* Left */}
            <div style={{ maxWidth: 580 }}>
              <div className="tag" style={{ marginBottom: "1.5rem" }}>
                AI-Powered WhatsApp Automation
              </div>
              <h1 style={{
                fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1,
                letterSpacing: "-0.025em", color: "#fff", marginBottom: "1.25rem",
              }}>
                Your Mandi Business,{" "}
                <span style={{ color: "#0B9BAA" }}>Running 24/7</span>{" "}
                on WhatsApp
              </h1>
              <p style={{
                fontSize: "1.0625rem", lineHeight: 1.75, color: "rgba(255,255,255,0.65)",
                marginBottom: "2rem", maxWidth: 480,
              }}>
                Smart bots under your own WhatsApp number — taking orders, answering bhav queries, and following up on payments in real mandi language. No extra staff. No missed messages.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "2rem" }}>
                <Link href="/enroll" className="btn-primary">
                  Start Free Trial <ArrowRight size={15} />
                </Link>
                <Link href="/services/whatsapp-bot" className="btn-ghost">
                  See How It Works
                </Link>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem" }}>
                {["No technical setup required", "Works on your existing number", "Cancel anytime"].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <CheckCircle2 size={14} color="#0B9BAA" />
                    <span style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.5)" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Phone mockup */}
            <div className="hidden lg:block float" style={{ flexShrink: 0 }}>
              <div style={{
                width: 260, borderRadius: 32, padding: 8,
                background: "rgba(255,255,255,0.06)",
                border: "1.5px solid rgba(11,155,170,0.3)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
              }}>
                <div style={{ borderRadius: 26, overflow: "hidden", background: "#ECE5DD" }}>
                  {/* WA header */}
                  <div style={{ background: "#075E54", padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#0B9BAA", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>R</div>
                    <div>
                      <p style={{ color: "#fff", fontSize: 12, fontWeight: 600, margin: 0 }}>Ramesh Traders</p>
                      <p style={{ color: "#b2dfdb", fontSize: 10, margin: 0 }}>Online</p>
                    </div>
                  </div>
                  {/* Messages */}
                  <div style={{ padding: "12px 10px", minHeight: 300, display: "flex", flexDirection: "column", gap: 6 }}>
                    {[
                      { from: "c", text: "Bhai aaj tamatar ka bhav kya hai?" },
                      { from: "b", text: "Namaste Ramesh ji! Aaj tamatar: Grade A ₹28/kg, Grade B ₹22/kg. Last order 50kg tha — isi rate pe chahiye?" },
                      { from: "c", text: "Haan, 80kg Grade A bhejdo" },
                      { from: "b", text: "Order confirm! 80kg × ₹28 = ₹2,240. Delivery kal 8 baje. Payment pehle ya baad?" },
                    ].map((m, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: m.from === "c" ? "flex-start" : "flex-end" }}>
                        <div style={{
                          padding: "7px 10px", borderRadius: 10, fontSize: 10.5,
                          lineHeight: 1.5, maxWidth: "82%", color: "#111",
                          background: m.from === "c" ? "#fff" : "#DCF8C6",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                        }}>
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{
                marginTop: -12, marginLeft: "auto", marginRight: 12,
                background: "#0B9BAA", color: "#fff", fontSize: 10, fontWeight: 700,
                padding: "4px 10px", borderRadius: 20, display: "inline-block",
              }}>
                Bot replied at 2:47 AM
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: "#fff", borderBottom: "1px solid #e8ecf0" }}>
        <div className="container" style={{ padding: "2.5rem 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
            {stats.map(s => (
              <div key={s.label} style={{ textAlign: "center", padding: "1rem" }}>
                <p style={{ fontSize: "2rem", fontWeight: 800, color: "#0B9BAA", marginBottom: 4, letterSpacing: "-0.02em" }}>{s.value}</p>
                <p style={{ fontSize: "0.8125rem", color: "#718096", fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM / SOLUTION ── */}
      <section className="section" style={{ background: "#f7f9fc" }}>
        <div className="container">
          <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center", marginBottom: "3.5rem" }}>
            <p className="label" style={{ marginBottom: "0.75rem" }}>The Problem</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "#0A1628", lineHeight: 1.2, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
              Your Business Runs on WhatsApp.<br />But WhatsApp Does Not Scale.
            </h2>
            <p style={{ fontSize: "1rem", color: "#6b7280", lineHeight: 1.75 }}>
              You are paying ₹10–15k/month for staff who only handle messages. They sleep, miss orders, and quit. Every conversation disappears — no history, no data.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", maxWidth: 860, margin: "0 auto" }}>
            {/* Before */}
            <div style={{ background: "#fff5f5", border: "1px solid #fecaca", borderRadius: 16, padding: "1.75rem" }}>
              <p style={{ fontWeight: 700, fontSize: "0.875rem", color: "#dc2626", marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>Before QIVA</p>
              {[
                "₹12,000/month on WhatsApp staff",
                "Orders missed at night and weekends",
                "No record of customer conversations",
                "Staff cannot remember 200 buyers",
                "Zero business insights from chats",
              ].map(t => (
                <div key={t} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 14, marginTop: 2, flexShrink: 0 }}>✕</span>
                  <span style={{ fontSize: "0.875rem", color: "#7f1d1d", lineHeight: 1.6 }}>{t}</span>
                </div>
              ))}
            </div>

            {/* After */}
            <div style={{ background: "#f0fdfa", border: "1px solid rgba(11,155,170,0.25)", borderRadius: 16, padding: "1.75rem" }}>
              <p style={{ fontWeight: 700, fontSize: "0.875rem", color: "#0B9BAA", marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>After QIVA</p>
              {[
                "₹0 staff — bot handles everything",
                "24/7 ordering in real mandi language",
                "Full customer history saved to CRM",
                "Bot knows every buyer's rates and credit",
                "Every chat becomes structured data",
              ].map(t => (
                <div key={t} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                  <CheckCircle2 size={15} color="#0B9BAA" style={{ marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontSize: "0.875rem", color: "#134e4a", lineHeight: 1.6 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ maxWidth: 540, margin: "0 auto", textAlign: "center", marginBottom: "3rem" }}>
            <p className="label" style={{ marginBottom: "0.75rem" }}>What QIVA Does</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "#0A1628", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              Everything Your Staff Does — Automatically
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
            {features.map((f, i) => (
              <div key={i} className="card" style={{ cursor: "default" }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, marginBottom: "1rem",
                  background: "linear-gradient(135deg, #0B9BAA 0%, #0A1628 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#0A1628", marginBottom: "0.5rem" }}>{f.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section" style={{ background: "#f7f9fc" }}>
        <div className="container">
          <div style={{ maxWidth: 540, margin: "0 auto", textAlign: "center", marginBottom: "3rem" }}>
            <p className="label" style={{ marginBottom: "0.75rem" }}>How It Works</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "#0A1628", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              Live in Under 3 Minutes
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.25rem", maxWidth: 960, margin: "0 auto" }}>
            {steps.map((s) => (
              <div key={s.n} style={{ background: "#fff", border: "1px solid #e8ecf0", borderRadius: 16, padding: "1.75rem" }}>
                <p style={{ fontSize: "2.5rem", fontWeight: 800, color: "#e8ecf0", marginBottom: "0.75rem", lineHeight: 1, letterSpacing: "-0.02em" }}>{s.n}</p>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#0A1628", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ background: "#0A1628" }}>
        <div className="container">
          <div style={{ maxWidth: 540, margin: "0 auto", textAlign: "center", marginBottom: "3rem" }}>
            <p className="label" style={{ marginBottom: "0.75rem" }}>Real Results</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              Traders Across India Love QIVA
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {testimonials.map((t) => (
              <div key={t.name} style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16, padding: "1.75rem",
              }}>
                <div style={{ display: "flex", gap: 3, marginBottom: "1rem" }}>
                  {[1,2,3,4,5].map(i => <Star key={i} size={13} fill="#0B9BAA" color="#0B9BAA" />)}
                </div>
                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.75, marginBottom: "1.25rem", fontStyle: "italic" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#fff", marginBottom: 2 }}>{t.name}</p>
                <p style={{ fontSize: "0.75rem", color: "#566778" }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "linear-gradient(135deg, #0B9BAA 0%, #0a8896 100%)", padding: "5rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#fff", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Ready to Automate Your Mandi Business?
          </h2>
          <p style={{ fontSize: "1.0625rem", color: "rgba(255,255,255,0.8)", marginBottom: "2rem", maxWidth: 500, margin: "0 auto 2rem" }}>
            Join traders saving ₹10,000+ per month while handling more orders than ever.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/enroll" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "0.875rem 2rem", borderRadius: 10, background: "#fff",
              color: "#0A1628", fontWeight: 700, fontSize: "0.9375rem", textDecoration: "none",
              transition: "transform 0.2s", boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            }}>
              Start Free Trial <ArrowRight size={15} />
            </Link>
            <Link href="/pricing" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "0.875rem 2rem", borderRadius: 10,
              border: "1.5px solid rgba(255,255,255,0.4)", color: "#fff",
              fontWeight: 600, fontSize: "0.9375rem", textDecoration: "none",
            }}>
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
