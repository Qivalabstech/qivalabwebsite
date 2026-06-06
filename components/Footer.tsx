import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#0A1628", color: "#fff" }}>
      <div className="container" style={{ padding: "4rem 1.5rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2.5rem", marginBottom: "3rem" }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: "#0B9BAA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>Q</span>
              </div>
              <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.01em" }}>
                QIVA<span style={{ color: "#0B9BAA" }}>Labs</span>
              </span>
            </div>
            <p style={{ fontSize: "0.875rem", color: "#8899aa", lineHeight: 1.7, maxWidth: 220, marginBottom: "1.25rem" }}>
              AI-powered WhatsApp automation built for India&apos;s mandi traders.
            </p>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "0.5rem 1rem", borderRadius: 8, background: "#25D366",
                color: "#fff", fontSize: "0.8125rem", fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.062.522 4.003 1.435 5.7L0 24l6.438-1.408A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.03-1.384l-.36-.214-3.724.815.838-3.624-.234-.373A9.817 9.817 0 012.182 12c0-5.422 4.396-9.818 9.818-9.818S21.818 6.578 21.818 12 17.422 21.818 12 21.818z"/></svg>
              WhatsApp Us
            </a>
          </div>

          {/* Services */}
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#0B9BAA", marginBottom: "1rem" }}>Services</p>
            {[
              { label: "AI WhatsApp Bot", href: "/services/whatsapp-bot" },
              { label: "Pricing", href: "/pricing" },
              { label: "Enroll Now", href: "/enroll" },
            ].map(l => (
              <Link key={l.href} href={l.href} style={{ display: "block", fontSize: "0.875rem", color: "#8899aa", textDecoration: "none", marginBottom: "0.625rem", transition: "color 0.15s" }}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#0B9BAA", marginBottom: "1rem" }}>Company</p>
            {[
              { label: "About Us", href: "/about" },
              { label: "Contact", href: "/contact" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
            ].map(l => (
              <Link key={l.href} href={l.href} style={{ display: "block", fontSize: "0.875rem", color: "#8899aa", textDecoration: "none", marginBottom: "0.625rem" }}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#0B9BAA", marginBottom: "1rem" }}>Contact</p>
            <p style={{ fontSize: "0.875rem", color: "#8899aa", marginBottom: "0.625rem" }}>hello@qivalabs.com</p>
            <p style={{ fontSize: "0.875rem", color: "#8899aa", marginBottom: "0.625rem" }}>+91 99999 99999</p>
            <p style={{ fontSize: "0.875rem", color: "#8899aa" }}>India — serving mandis nationwide</p>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
          <p style={{ fontSize: "0.8125rem", color: "#566778" }}>© {new Date().getFullYear()} QIVA Labs. All rights reserved.</p>
          <p style={{ fontSize: "0.8125rem", color: "#566778" }}>Built for the backbone of India&apos;s agricultural trade.</p>
        </div>
      </div>
    </footer>
  );
}
