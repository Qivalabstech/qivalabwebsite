"use client";
import { useState } from "react";
import { CheckCircle2, ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <>
      <section style={{ background: "linear-gradient(155deg, #0A1628 0%, #0c1e3a 100%)", paddingTop: "8rem", paddingBottom: "4rem", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 520 }}>
          <div className="tag" style={{ marginBottom: "1.25rem" }}>Get In Touch</div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "0.875rem", letterSpacing: "-0.025em", lineHeight: 1.15 }}>
            Let&apos;s <span style={{ color: "#0B9BAA" }}>Talk</span>
          </h1>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
            We reply within 2 hours on WhatsApp. Or fill the form below.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "#f7f9fc" }}>
        <div className="container" style={{ maxWidth: 960 }}>
          <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: "2rem", alignItems: "start" }}>

            {/* Left: contact info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ background: "#fff", border: "1px solid #e8ecf0", borderRadius: 16, padding: "1.75rem" }}>
                <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "#0A1628", marginBottom: "1.5rem" }}>Contact Details</p>
                {[
                  { icon: <Mail size={15} />, label: "Email", value: "hello@qivalabs.com", href: "mailto:hello@qivalabs.com" },
                  { icon: <Phone size={15} />, label: "Phone", value: "+91 99999 99999", href: "tel:+919999999999" },
                  { icon: <MapPin size={15} />, label: "Location", value: "India — nationwide", href: undefined },
                ].map(c => (
                  <div key={c.label} style={{ display: "flex", gap: 12, marginBottom: "1.25rem", alignItems: "flex-start" }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(11,155,170,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0B9BAA", flexShrink: 0 }}>
                      {c.icon}
                    </div>
                    <div>
                      <p style={{ fontSize: "0.75rem", color: "#9ca3af", fontWeight: 500, marginBottom: 2 }}>{c.label}</p>
                      {c.href ? (
                        <a href={c.href} style={{ fontSize: "0.875rem", fontWeight: 600, color: "#0A1628", textDecoration: "none" }}>{c.value}</a>
                      ) : (
                        <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#0A1628" }}>{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: "#0A1628", borderRadius: 16, padding: "1.5rem" }}>
                <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "#fff", marginBottom: "0.625rem" }}>Fastest response</p>
                <p style={{ fontSize: "0.8125rem", color: "#8899aa", lineHeight: 1.6, marginBottom: "1.25rem" }}>
                  Click below to start a WhatsApp chat. We reply within 30 minutes during business hours.
                </p>
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" style={{
                  display: "inline-flex", alignItems: "center", gap: 8, padding: "0.625rem 1.25rem",
                  borderRadius: 9, background: "#25D366", color: "#fff", fontSize: "0.875rem",
                  fontWeight: 600, textDecoration: "none",
                }}>
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.062.522 4.003 1.435 5.7L0 24l6.438-1.408A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.03-1.384l-.36-.214-3.724.815.838-3.624-.234-.373A9.817 9.817 0 012.182 12c0-5.422 4.396-9.818 9.818-9.818S21.818 6.578 21.818 12 17.422 21.818 12 21.818z"/></svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Right: form */}
            {done ? (
              <div style={{ background: "#fff", border: "1px solid #e8ecf0", borderRadius: 20, padding: "3rem", textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(11,155,170,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem" }}>
                  <CheckCircle2 size={30} color="#0B9BAA" />
                </div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#0A1628", marginBottom: "0.75rem" }}>Message Sent!</h2>
                <p style={{ fontSize: "0.9375rem", color: "#6b7280", lineHeight: 1.7 }}>
                  We will get back to you within 2 hours. Check WhatsApp too — we may reach out there.
                </p>
              </div>
            ) : (
              <div style={{ background: "#fff", border: "1px solid #e8ecf0", borderRadius: 20, padding: "2rem" }}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0A1628", marginBottom: "1.75rem" }}>Send Us a Message</h2>
                <form onSubmit={e => { e.preventDefault(); setDone(true); }} style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Your Name *</label>
                      <input required className="input" value={form.name} onChange={e => set("name", e.target.value)} placeholder="Ramesh Agarwal" />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Phone / WhatsApp *</label>
                      <input required type="tel" className="input" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Email</label>
                    <input type="email" className="input" value={form.email} onChange={e => set("email", e.target.value)} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Subject</label>
                    <input className="input" value={form.subject} onChange={e => set("subject", e.target.value)} placeholder="Demo request / Pricing query / Partnership" />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem" }}>Message *</label>
                    <textarea required className="input" rows={5} value={form.message} onChange={e => set("message", e.target.value)} placeholder="Tell us about your mandi business and what you need..." style={{ resize: "none" }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ justifyContent: "center", padding: "0.9rem", fontSize: "0.9375rem" }}>
                    Send Message <ArrowRight size={15} />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
