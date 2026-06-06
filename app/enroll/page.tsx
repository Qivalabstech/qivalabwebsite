"use client";
import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

const plans = ["Starter — ₹2,499/month", "Growth — ₹5,999/month", "Enterprise — Custom"];
const langs = ["Hindi", "Marathi", "Gujarati", "English", "Other"];

export default function EnrollPage() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", business: "", phone: "", whatsapp: "", plan: "", city: "", lang: "", notes: "" });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <>
      {/* Hero */}
      <section style={{ background: "linear-gradient(155deg, #0A1628 0%, #0c1e3a 100%)", paddingTop: "8rem", paddingBottom: "4rem", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 560 }}>
          <div className="tag" style={{ marginBottom: "1.25rem" }}>14-Day Free Trial</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "0.875rem", letterSpacing: "-0.025em", lineHeight: 1.15 }}>
            Start Your <span style={{ color: "#0B9BAA" }}>Free Trial</span>
          </h1>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
            No credit card. No technical setup. Live in under 3 minutes.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="section" style={{ background: "#f7f9fc" }}>
        <div className="container" style={{ maxWidth: 960 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "2rem", alignItems: "start" }}>

            {/* Left: form */}
            {done ? (
              <div style={{ background: "#fff", border: "1px solid #e8ecf0", borderRadius: 20, padding: "3rem", textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(11,155,170,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem" }}>
                  <CheckCircle2 size={30} color="#0B9BAA" />
                </div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0A1628", marginBottom: "0.75rem" }}>You&apos;re Enrolled!</h2>
                <p style={{ fontSize: "0.9375rem", color: "#6b7280", lineHeight: 1.7 }}>
                  Our team will reach out on WhatsApp within 2 hours to complete your setup. Welcome to QIVA.
                </p>
              </div>
            ) : (
              <div style={{ background: "#fff", border: "1px solid #e8ecf0", borderRadius: 20, padding: "2rem" }}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0A1628", marginBottom: "1.75rem" }}>Tell Us About Your Business</h2>
                <form onSubmit={e => { e.preventDefault(); setDone(true); }} style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Your Name *</label>
                      <input required className="input" value={form.name} onChange={e => set("name", e.target.value)} placeholder="Ramesh Agarwal" />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Business Name *</label>
                      <input required className="input" value={form.business} onChange={e => set("business", e.target.value)} placeholder="Agarwal Traders" />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Phone Number *</label>
                      <input required type="tel" className="input" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>WhatsApp Number *</label>
                      <input required type="tel" className="input" value={form.whatsapp} onChange={e => set("whatsapp", e.target.value)} placeholder="Number to connect the bot" />
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>City / Mandi *</label>
                      <input required className="input" value={form.city} onChange={e => set("city", e.target.value)} placeholder="e.g. Azadpur, Delhi" />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Plan</label>
                      <select className="input" value={form.plan} onChange={e => set("plan", e.target.value)} style={{ cursor: "pointer" }}>
                        <option value="">Select a plan</option>
                        {plans.map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.5rem" }}>Preferred Language(s)</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {langs.map(l => (
                        <button key={l} type="button" onClick={() => set("lang", l)} style={{
                          padding: "0.375rem 0.875rem", borderRadius: 20, fontSize: "0.8125rem",
                          fontWeight: 500, cursor: "pointer", transition: "all 0.15s",
                          background: form.lang === l ? "#0B9BAA" : "#f3f4f6",
                          color: form.lang === l ? "#fff" : "#374151",
                          border: form.lang === l ? "1.5px solid #0B9BAA" : "1.5px solid #e5e7eb",
                        }}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Anything else?</label>
                    <textarea className="input" rows={3} value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="E.g. I sell 20 products, 150 buyers, need multi-language..." style={{ resize: "none" }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ justifyContent: "center", padding: "0.9rem 1.5rem", fontSize: "0.9375rem", marginTop: "0.25rem" }}>
                    Enroll Now — Free 14-Day Trial <ArrowRight size={15} />
                  </button>
                </form>
              </div>
            )}

            {/* Right: sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ background: "#fff", border: "1px solid #e8ecf0", borderRadius: 16, padding: "1.5rem" }}>
                <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "#0A1628", marginBottom: "1.25rem" }}>What Happens Next</p>
                {[
                  { n: "1", t: "We review your submission", s: "Within 2 hours" },
                  { n: "2", t: "WhatsApp onboarding call", s: "Team walks you through setup" },
                  { n: "3", t: "Your bot goes live", s: "Usually within 24 hours" },
                  { n: "4", t: "Free for 14 days", s: "No charge until you are satisfied" },
                ].map(s => (
                  <div key={s.n} style={{ display: "flex", gap: 12, marginBottom: "1rem", alignItems: "flex-start" }}>
                    <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#0B9BAA", color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.n}</div>
                    <div>
                      <p style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#0A1628", marginBottom: 2 }}>{s.t}</p>
                      <p style={{ fontSize: "0.75rem", color: "#9ca3af" }}>{s.s}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: "#0A1628", borderRadius: 16, padding: "1.5rem" }}>
                <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "#fff", marginBottom: "1rem" }}>Included in Your Trial</p>
                {["Full AI WhatsApp Bot", "CRM Dashboard", "All language support", "Unlimited messages", "Priority onboarding"].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <CheckCircle2 size={14} color="#0B9BAA" />
                    <span style={{ fontSize: "0.8125rem", color: "#8899aa" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
