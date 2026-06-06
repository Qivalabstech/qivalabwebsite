import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — QIVA Labs",
  description: "Simple, transparent pricing. Start free for 14 days. Save ₹10,000+ per month from day one.",
};

const plans = [
  {
    name: "Starter",
    price: "₹2,499",
    period: "/month",
    desc: "For small traders handling up to 50 orders per day.",
    highlight: false,
    features: [
      "1 WhatsApp number",
      "Up to 500 messages/day",
      "Order taking & rate replies",
      "Basic customer profiles",
      "Payment reminders",
      "Hindi + English support",
      "Email support",
    ],
    cta: "Start Free Trial",
    href: "/enroll",
  },
  {
    name: "Growth",
    price: "₹5,999",
    period: "/month",
    desc: "For growing traders with high volumes and multiple products.",
    highlight: true,
    badge: "Most Popular",
    features: [
      "2 WhatsApp numbers",
      "Unlimited messages",
      "Full AI WhatsApp Bot",
      "Complete CRM dashboard",
      "4 languages supported",
      "Delivery tracking & alerts",
      "Business analytics",
      "Priority support",
    ],
    cta: "Get Growth Plan",
    href: "/enroll",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large mandis, commission agents, and B2B white-label clients.",
    highlight: false,
    features: [
      "Unlimited WhatsApp numbers",
      "White-label under your brand",
      "Custom AI training on your data",
      "ERP / accounting integration",
      "Dedicated account manager",
      "SLA-backed uptime",
      "Custom reporting",
      "On-site onboarding",
    ],
    cta: "Contact Us",
    href: "/contact",
  },
];

const faqs = [
  { q: "Do I need a new WhatsApp number?", a: "No. QIVA connects to your existing WhatsApp Business number. Your buyers always see your name and number." },
  { q: "Is there a free trial?", a: "Yes — all plans include a 14-day free trial. No credit card required to start." },
  { q: "What languages does the bot speak?", a: "Growth and Enterprise plans support Hindi, Marathi, Gujarati, and English. The bot switches languages automatically based on the buyer." },
  { q: "Can I cancel anytime?", a: "Yes, cancel anytime with no penalties. We want you to stay because QIVA works — not because of a contract." },
  { q: "Can I change my plan?", a: "Upgrades take effect immediately. Downgrades apply at the start of your next billing cycle." },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(155deg, #0A1628 0%, #0c1e3a 100%)",
        paddingTop: "8rem", paddingBottom: "4rem", textAlign: "center",
      }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="tag" style={{ marginBottom: "1.25rem" }}>Simple, Honest Pricing</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "1rem", letterSpacing: "-0.025em", lineHeight: 1.15 }}>
            Save ₹10,000/Month{" "}<span style={{ color: "#0B9BAA" }}>From Day One</span>
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
            No hidden fees. No per-message charges. 14-day free trial. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="section" style={{ background: "#f7f9fc" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", maxWidth: 1000, margin: "0 auto", alignItems: "start" }}>
            {plans.map((p) => (
              <div key={p.name} style={{
                background: p.highlight ? "#0A1628" : "#fff",
                border: p.highlight ? "2px solid #0B9BAA" : "1px solid #e8ecf0",
                borderRadius: 20, padding: "2rem",
                boxShadow: p.highlight ? "0 20px 60px rgba(11,155,170,0.2)" : "none",
                position: "relative",
                transform: p.highlight ? "scale(1.03)" : "none",
              }}>
                {p.badge && (
                  <div style={{
                    position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                    background: "#0B9BAA", color: "#fff", fontSize: "0.75rem", fontWeight: 700,
                    padding: "4px 16px", borderRadius: 20, whiteSpace: "nowrap", letterSpacing: "0.04em",
                  }}>
                    {p.badge}
                  </div>
                )}

                <div style={{ marginBottom: "1.5rem" }}>
                  <p style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0B9BAA", marginBottom: "0.5rem" }}>{p.name}</p>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: "0.625rem" }}>
                    <span style={{ fontSize: "2.5rem", fontWeight: 800, color: p.highlight ? "#fff" : "#0A1628", letterSpacing: "-0.03em", lineHeight: 1 }}>{p.price}</span>
                    {p.period && <span style={{ fontSize: "0.875rem", color: p.highlight ? "#566778" : "#9ca3af" }}>{p.period}</span>}
                  </div>
                  <p style={{ fontSize: "0.875rem", color: p.highlight ? "#8899aa" : "#6b7280", lineHeight: 1.6 }}>{p.desc}</p>
                </div>

                <ul style={{ listStyle: "none", marginBottom: "1.75rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  {p.features.map(f => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                      <CheckCircle2 size={15} color="#0B9BAA" style={{ marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: "0.875rem", color: p.highlight ? "#c9d6df" : "#374151", lineHeight: 1.6 }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link href={p.href} style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                  padding: "0.8125rem 1.5rem", borderRadius: 10, fontWeight: 600, fontSize: "0.9rem",
                  textDecoration: "none", transition: "all 0.2s",
                  background: p.highlight ? "#0B9BAA" : "#0A1628",
                  color: "#fff",
                }}>
                  {p.cta} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="label" style={{ marginBottom: "0.75rem" }}>FAQ</p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700, color: "#0A1628", letterSpacing: "-0.02em" }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {faqs.map(f => (
              <div key={f.q} style={{ background: "#f7f9fc", borderRadius: 14, padding: "1.5rem", border: "1px solid #e8ecf0" }}>
                <p style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1628", marginBottom: "0.5rem" }}>{f.q}</p>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", lineHeight: 1.75 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
