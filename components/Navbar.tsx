"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/whatsapp-bot" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // All pages have dark hero sections, so nav text is white until scrolled
  const isDark = !scrolled;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #e8ecf0" : "none",
        padding: scrolled ? "0" : "0",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "70px" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: "#0B9BAA",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 16, fontFamily: "Poppins,sans-serif" }}>Q</span>
          </div>
          <span style={{
            fontWeight: 700, fontSize: 20, letterSpacing: "-0.01em",
            color: isDark ? "#fff" : "#0A1628", fontFamily: "Poppins,sans-serif",
          }}>
            QIVA<span style={{ color: "#0B9BAA" }}>Labs</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{
              fontSize: "0.9rem", fontWeight: 500, textDecoration: "none", fontFamily: "Poppins,sans-serif",
              color: isDark ? "rgba(255,255,255,0.85)" : pathname === l.href ? "#0B9BAA" : "#374151",
              borderBottom: pathname === l.href ? "2px solid #0B9BAA" : "2px solid transparent",
              paddingBottom: 2, transition: "color 0.15s",
            }}>
              {l.label}
            </Link>
          ))}
          <Link href="/enroll" className="btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}>
            Enroll Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(v => !v)}
          className="md:hidden"
          aria-label="Menu"
          style={{ color: isDark ? "#fff" : "#0A1628", background: "none", border: "none", cursor: "pointer", padding: 4 }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{ background: "#fff", borderTop: "1px solid #e8ecf0", padding: "1rem 1.5rem 1.5rem" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{
              display: "block", padding: "0.75rem 0", fontSize: "0.95rem", fontWeight: 500,
              color: pathname === l.href ? "#0B9BAA" : "#374151", textDecoration: "none",
              borderBottom: "1px solid #f3f4f6", fontFamily: "Poppins,sans-serif",
            }}>
              {l.label}
            </Link>
          ))}
          <Link href="/enroll" className="btn-primary" style={{ marginTop: "1rem", width: "100%", justifyContent: "center", fontSize: "0.9rem" }}>
            Enroll Now
          </Link>
        </div>
      )}
    </header>
  );
}
