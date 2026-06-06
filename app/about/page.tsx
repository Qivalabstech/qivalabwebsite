import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — QIVA Labs",
  description: "QIVA Labs was built to give India's wholesale traders the technology the rest of the world already has — in the language they actually use.",
};

const values = [
  { title: "Built for Bharat", desc: "Designed specifically for India's agricultural wholesale market. Not a global product adapted for India — built from the ground up for how mandis actually work." },
  { title: "Traders First", desc: "Every feature starts with one question: does this make a mandi trader's day easier? If the answer is no, we do not build it." },
  { title: "AI with Purpose", desc: "We use AI to solve one real, specific problem. Our bot speaks mandi language because that is what traders actually need — not to impress anyone." },
];

export default function AboutPage() {
  return (
    <>
      <section style={{ background: "linear-gradient(155deg, #0A1628 0%, #0c1e3a 100%)", paddingTop: "8rem", paddingBottom: "4rem" }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="tag" style={{ marginBottom: "1.25rem" }}>Our Story</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "1rem", letterSpacing: "-0.025em", lineHeight: 1.15 }}>
            Built by People Who <span style={{ color: "#0B9BAA" }}>Know Mandis</span>
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, maxWidth: 520 }}>
            QIVA Labs was founded with one mission: to give India&apos;s wholesale traders the technology that the rest of the world already has — in the language they actually use.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <p className="label" style={{ marginBottom: "1.25rem" }}>How We Got Here</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[
              "India's wholesale mandis process hundreds of billions of rupees in agricultural trade every year. But the tools most traders use are a mix of WhatsApp groups, handwritten ledgers, and human memory.",
              "We saw commission agents and wholesale traders spending ₹10,000–₹15,000 per month just to have someone reply to WhatsApp messages. We saw orders missed because the operator was sleeping. We saw traders unable to tell you their top 10 customers or outstanding balances without digging through notebooks.",
              "We built QIVA to fix that. A smart WhatsApp bot that works under your own number, speaks the way a real mandi operator would, and remembers every customer, every order, every rate — automatically.",
              "We are not a generic SaaS company that stumbled into agriculture. We understand the rhythm of a mandi — early mornings, seasonal price spikes, the trust-based credit system, the importance of relationships. QIVA is built around all of that.",
            ].map((p, i) => (
              <p key={i} style={{ fontSize: "1rem", color: "#4a5568", lineHeight: 1.8 }}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: "#f7f9fc" }}>
        <div className="container">
          <div style={{ maxWidth: 480, marginBottom: "3rem" }}>
            <p className="label" style={{ marginBottom: "0.75rem" }}>What We Stand For</p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700, color: "#0A1628", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              Our Values
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {values.map((v, i) => (
              <div key={i} className="card" style={{ cursor: "default" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg, #0B9BAA, #0A1628)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
                  <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>{i + 1}</span>
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#0A1628", marginBottom: "0.5rem" }}>{v.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", lineHeight: 1.75 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission quote */}
      <section style={{ background: "#0A1628", padding: "4.5rem 0", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#0B9BAA", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.25rem" }}>Our Mission</p>
          <p style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 600, color: "#fff", lineHeight: 1.6, letterSpacing: "-0.01em" }}>
            To make every wholesale trader in India as{" "}
            <span style={{ color: "#0B9BAA" }}>operationally powerful</span>{" "}
            as a large enterprise — without the enterprise price tag.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: "#fff", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 500 }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, color: "#0A1628", marginBottom: "0.875rem", letterSpacing: "-0.02em" }}>
            Want to Learn More?
          </h2>
          <p style={{ fontSize: "0.9375rem", color: "#6b7280", lineHeight: 1.75, marginBottom: "2rem" }}>
            Talk to us. We would love to understand your mandi and show you exactly what QIVA can do.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">Talk to Us <ArrowRight size={15} /></Link>
            <Link href="/enroll" className="btn-outline">Start Free Trial</Link>
          </div>
        </div>
      </section>
    </>
  );
}
