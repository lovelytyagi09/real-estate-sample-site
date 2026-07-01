import { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  Star,
  TrendingUp,
  Shield,
  Home,
  Users,
  ChevronRight,
  Instagram,
  Facebook,
  Youtube,
  Send,
} from "lucide-react";

const GOLD = "#C9A24B";
const NAVY = "#0B1220";

/* ── Images ── */
const HERO_IMG =
  "https://images.unsplash.com/photo-1724992609085-04e76ba15f6a?w=1440&h=900&fit=crop&auto=format";
const ABOUT_IMG =
  "https://images.unsplash.com/photo-1684068524270-904e3bfc01f0?w=800&h=900&fit=crop&auto=format";

const PROPERTY_IMAGES = [
  "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1637649228998-6c78a67dfa6c?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1774281267183-93e0632b50d1?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1704040686413-2c607dbd2f06?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1776361964513-86fba5039617?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1697947656193-a87d460b5fb5?w=600&h=400&fit=crop&auto=format",
];

const PLOT_IMAGES = [
  "https://images.unsplash.com/photo-1747854805840-9be7d5e360e6?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1773215023063-e662ea91a69c?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1764222233275-87dc016c11dc?w=600&h=400&fit=crop&auto=format",
];

/* ── Data ── */
const NAV_LINKS = ["Home", "Properties", "Plots", "About", "Contact"];

const TRUST_ITEMS = [
  { icon: MapPin, label: "Prime Locations" },
  { icon: Star, label: "Modern Amenities" },
  { icon: Shield, label: "Safe & Secure" },
  { icon: TrendingUp, label: "High ROI" },
  { icon: Users, label: "Perfect for Families" },
];

const PROPERTIES = [
  {
    title: "Serene Heights",
    location: "Anna Nagar, Chennai",
    type: "3 BHK Apartment",
    price: "₹1.85 Cr",
    tag: "For Sale",
    img: PROPERTY_IMAGES[0],
  },
  {
    title: "Elysian Residency",
    location: "Velachery, Chennai",
    type: "2 BHK Apartment",
    price: "₹98 L",
    tag: "For Sale",
    img: PROPERTY_IMAGES[1],
  },
  {
    title: "Azure Skyline",
    location: "ECR, Chennai",
    type: "Penthouse",
    price: "₹3.2 Cr",
    tag: "Premium",
    img: PROPERTY_IMAGES[2],
  },
  {
    title: "Magnolia Court",
    location: "OMR, Chennai",
    type: "3 BHK Villa",
    price: "₹2.1 Cr",
    tag: "For Sale",
    img: PROPERTY_IMAGES[3],
  },
  {
    title: "Oceanic Crest",
    location: "Besant Nagar, Chennai",
    type: "4 BHK Duplex",
    price: "₹4.5 Cr",
    tag: "Luxury",
    img: PROPERTY_IMAGES[4],
  },
  {
    title: "Verde Enclave",
    location: "Porur, Chennai",
    type: "2 BHK Apartment",
    price: "₹72 L",
    tag: "For Rent",
    img: PROPERTY_IMAGES[5],
  },
];

const PLOTS = [
  {
    title: "Greenfield Estate",
    location: "Vandalur, Chennai",
    size: "2400 sq.ft",
    price: "₹48 L",
    img: PLOT_IMAGES[0],
  },
  {
    title: "Sunrise Acres",
    location: "Oragadam, Chennai",
    size: "1800 sq.ft",
    price: "₹32 L",
    img: PLOT_IMAGES[1],
  },
  {
    title: "Horizon Lands",
    location: "Maraimalai Nagar",
    size: "3200 sq.ft",
    price: "₹65 L",
    img: PLOT_IMAGES[2],
  },
];

const TESTIMONIALS = [
  {
    name: "Ramesh Krishnamurthy",
    property: "3 BHK at Anna Nagar",
    quote:
      "MS Properties guided us through every step with patience and expertise. We found our dream home well within budget. Truly a world-class experience.",
  },
  {
    name: "Priya Subramaniam",
    property: "Plot at Vandalur",
    quote:
      "The team's knowledge of Chennai's real estate landscape is unmatched. The transparency throughout the purchase gave us immense confidence.",
  },
  {
    name: "Arjun Venkatesh",
    property: "Penthouse at ECR",
    quote:
      "From site visit to registration, every detail was handled impeccably. MS Properties redefined what premium real estate service feels like.",
  },
];

/* ── Helpers ── */
function GoldDivider() {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div style={{ width: 40, height: 1, background: GOLD }} />
      <div style={{ width: 8, height: 8, background: GOLD, transform: "rotate(45deg)" }} />
      <div style={{ width: 40, height: 1, background: GOLD }} />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start mb-2">
      <GoldDivider />
      <p
        style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.18em" }}
        className="text-xs font-semibold uppercase tracking-widest"
      >
        {children}
      </p>
    </div>
  );
}

function GoldButton({
  children,
  outline = false,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  outline?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold tracking-widest uppercase transition-all duration-300 ${
        outline
          ? "border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
          : "bg-primary text-primary-foreground hover:bg-amber-400"
      } ${className}`}
      style={{
        borderColor: outline ? GOLD : undefined,
        fontFamily: "Inter, sans-serif",
        letterSpacing: "0.12em",
      }}
    >
      {children}
    </button>
  );
}

/* ── Navbar ── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(11,18,32,0.97)" : "transparent",
        borderBottom: scrolled ? `1px solid rgba(201,162,75,0.2)` : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 flex items-center justify-center font-bold text-lg"
            style={{
              background: GOLD,
              color: NAVY,
              fontFamily: "Playfair Display, serif",
              fontWeight: 700,
            }}
          >
            MS
          </div>
          <div style={{ fontFamily: "Playfair Display, serif" }}>
            <div className="text-foreground font-semibold text-sm leading-tight tracking-wide">
              MS Properties
            </div>
            <div
              className="text-xs tracking-widest uppercase"
              style={{ color: GOLD, letterSpacing: "0.15em", fontFamily: "Inter, sans-serif" }}
            >
              & Constructions
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm tracking-wide transition-colors duration-200 hover:text-primary"
              style={{
                color: "#B8C4D4",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.06em",
              }}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <GoldButton>
            <Phone size={14} />
            Call Now
          </GoldButton>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="lg:hidden px-6 pb-6 pt-2"
          style={{ background: "rgba(11,18,32,0.98)" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="block py-3 text-sm border-b"
              style={{
                color: "#B8C4D4",
                borderColor: "rgba(201,162,75,0.1)",
                fontFamily: "Inter, sans-serif",
              }}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <div className="pt-4">
            <GoldButton className="w-full justify-center">
              <Phone size={14} />
              Call Now
            </GoldButton>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center" style={{ background: NAVY }}>
      <img
        src={HERO_IMG}
        alt="Chennai city skyline — prime real estate locations"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.35 }}
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(11,18,32,0.92) 0%, rgba(11,18,32,0.5) 60%, rgba(11,18,32,0.85) 100%)",
        }}
      />
      {/* Gold bottom border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24">
        <div className="max-w-3xl">
          <SectionLabel>Chennai's Premier Real Estate Agency</SectionLabel>
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mt-4 mb-6"
            style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
          >
            Prime Locations.
            <br />
            <span style={{ color: GOLD }}>Premium Living.</span>
          </h1>
          <p
            className="text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
            style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
          >
            Buy, sell, rent, or build — MS Properties & Constructions delivers exceptional real
            estate experiences across Chennai's most sought-after neighbourhoods.
          </p>
          <div className="flex flex-wrap gap-4">
            <GoldButton>Contact Us</GoldButton>
            <GoldButton outline>
              View Properties <ChevronRight size={16} />
            </GoldButton>
          </div>

          {/* Quick stats */}
          <div className="flex gap-10 mt-16 pt-8" style={{ borderTop: `1px solid rgba(201,162,75,0.2)` }}>
            {[
              { value: "15+", label: "Years Experience" },
              { value: "850+", label: "Projects Delivered" },
              { value: "2,400+", label: "Happy Families" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="text-3xl font-bold"
                  style={{ fontFamily: "Playfair Display, serif", color: GOLD }}
                >
                  {s.value}
                </div>
                <div
                  className="text-xs mt-1 tracking-wider uppercase"
                  style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Trust Strip ── */
function TrustStrip() {
  return (
    <section
      className="py-12"
      style={{
        background: "#0d1626",
        borderTop: `1px solid rgba(201,162,75,0.15)`,
        borderBottom: `1px solid rgba(201,162,75,0.15)`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center text-center gap-3 group">
              <div
                className="w-12 h-12 flex items-center justify-center transition-colors duration-300"
                style={{
                  border: `1px solid rgba(201,162,75,0.3)`,
                  background: "rgba(201,162,75,0.05)",
                }}
              >
                <Icon size={22} style={{ color: GOLD }} />
              </div>
              <span
                className="text-sm font-medium tracking-wide"
                style={{ color: "#B8C4D4", fontFamily: "Inter, sans-serif" }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Featured Properties ── */
function PropertyCard({ prop }: { prop: (typeof PROPERTIES)[0] }) {
  return (
    <div
      className="group overflow-hidden transition-transform duration-300 hover:-translate-y-1"
      style={{ background: "#111827", border: `1px solid rgba(201,162,75,0.12)` }}
    >
      <div className="relative overflow-hidden h-56 bg-slate-800">
        <img
          src={prop.img}
          alt={prop.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold tracking-wider uppercase"
          style={{
            background: GOLD,
            color: NAVY,
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.1em",
          }}
        >
          {prop.tag}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3
              className="text-lg font-semibold mb-0.5"
              style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
            >
              {prop.title}
            </h3>
            <div
              className="flex items-center gap-1.5 text-xs"
              style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
            >
              <MapPin size={12} style={{ color: GOLD }} />
              {prop.location}
            </div>
          </div>
          <div
            className="text-right text-xs"
            style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
          >
            {prop.type}
          </div>
        </div>
        <div
          className="h-px my-4"
          style={{ background: "rgba(201,162,75,0.15)" }}
        />
        <div className="flex items-center justify-between">
          <div
            className="text-xl font-bold"
            style={{ fontFamily: "Playfair Display, serif", color: GOLD }}
          >
            {prop.price}
          </div>
          <button
            className="flex items-center gap-1 text-xs font-semibold tracking-wider uppercase transition-colors duration-200 hover:text-primary"
            style={{
              color: "#8A9BB5",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            View Details <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function FeaturedProperties() {
  return (
    <section className="py-24 px-6 lg:px-12" style={{ background: NAVY }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <SectionLabel>Featured Properties</SectionLabel>
            <h2
              className="text-4xl md:text-5xl font-bold mt-2"
              style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
            >
              Curated for Discerning <br className="hidden md:block" />
              <span style={{ color: GOLD }}>Homeowners</span>
            </h2>
          </div>
          <GoldButton outline className="mt-6 md:mt-0">
            All Properties <ChevronRight size={16} />
          </GoldButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROPERTIES.map((prop) => (
            <PropertyCard key={prop.title} prop={prop} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Plots ── */
function Plots() {
  return (
    <section
      className="py-24 px-6 lg:px-12"
      style={{ background: "#0d1626" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <SectionLabel>Available Plots</SectionLabel>
          <h2
            className="text-4xl md:text-5xl font-bold mt-2"
            style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
          >
            Secure Your Land,
            <br />
            <span style={{ color: GOLD }}>Shape Your Future</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLOTS.map((plot) => (
            <div
              key={plot.title}
              className="group overflow-hidden transition-transform duration-300 hover:-translate-y-1"
              style={{ background: "#111827", border: `1px solid rgba(201,162,75,0.12)` }}
            >
              <div className="relative h-52 overflow-hidden bg-slate-800">
                <img
                  src={plot.img}
                  alt={`${plot.title} — plot land`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(11,18,32,0.7), transparent)" }}
                />
                <div
                  className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: GOLD, fontFamily: "Inter, sans-serif" }}
                >
                  Plot Land
                </div>
              </div>
              <div className="p-5">
                <h3
                  className="text-xl font-semibold mb-1"
                  style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
                >
                  {plot.title}
                </h3>
                <div
                  className="flex items-center gap-1.5 text-xs mb-4"
                  style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
                >
                  <MapPin size={12} style={{ color: GOLD }} />
                  {plot.location}
                </div>
                <div
                  className="flex items-center justify-between py-3"
                  style={{ borderTop: `1px solid rgba(201,162,75,0.15)` }}
                >
                  <div>
                    <div
                      className="text-xs uppercase tracking-wider mb-0.5"
                      style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
                    >
                      Plot Size
                    </div>
                    <div
                      className="font-semibold"
                      style={{ color: "#F4F1EA", fontFamily: "Inter, sans-serif" }}
                    >
                      {plot.size}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className="text-xs uppercase tracking-wider mb-0.5"
                      style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
                    >
                      Price
                    </div>
                    <div
                      className="text-xl font-bold"
                      style={{ fontFamily: "Playfair Display, serif", color: GOLD }}
                    >
                      {plot.price}
                    </div>
                  </div>
                </div>
                <button
                  className="mt-3 w-full py-2.5 text-xs font-semibold tracking-widest uppercase transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
                  style={{
                    border: `1px solid rgba(201,162,75,0.35)`,
                    color: GOLD,
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.12em",
                  }}
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── About ── */
function About() {
  return (
    <section className="py-24 px-6 lg:px-12" style={{ background: NAVY }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image side */}
        <div className="relative">
          <div
            className="absolute -top-4 -left-4 w-full h-full"
            style={{ border: `1px solid rgba(201,162,75,0.25)` }}
          />
          <img
            src={ABOUT_IMG}
            alt="MS Properties landmark building in Chennai"
            className="relative w-full object-cover"
            style={{ height: 540 }}
          />
          {/* Floating badge */}
          <div
            className="absolute -bottom-6 -right-6 px-8 py-6 text-center"
            style={{ background: GOLD }}
          >
            <div
              className="text-4xl font-bold"
              style={{ fontFamily: "Playfair Display, serif", color: NAVY }}
            >
              15+
            </div>
            <div
              className="text-xs font-semibold uppercase tracking-widest mt-1"
              style={{ color: NAVY, fontFamily: "Inter, sans-serif" }}
            >
              Years of Trust
            </div>
          </div>
        </div>

        {/* Content side */}
        <div>
          <SectionLabel>About MS Properties</SectionLabel>
          <h2
            className="text-4xl md:text-5xl font-bold mt-2 mb-6 leading-tight"
            style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
          >
            Built on Trust,
            <br />
            <span style={{ color: GOLD }}>Delivered with Excellence</span>
          </h2>
          <p
            className="text-base leading-relaxed mb-4"
            style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
          >
            Established in Chennai, MS Properties & Constructions has been transforming the city's
            skyline for over 15 years. From compact apartments for young families to grand villas
            for those who demand nothing but the finest — we bring expertise, integrity, and a
            personal touch to every transaction.
          </p>
          <p
            className="text-base leading-relaxed mb-10"
            style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
          >
            Our construction division handles end-to-end building projects across residential,
            commercial, and mixed-use segments — ensuring quality that stands the test of time.
          </p>

          <div
            className="grid grid-cols-3 gap-6 py-8 mb-10"
            style={{ borderTop: `1px solid rgba(201,162,75,0.2)`, borderBottom: `1px solid rgba(201,162,75,0.2)` }}
          >
            {[
              { value: "15+", label: "Years" },
              { value: "850+", label: "Projects" },
              { value: "2,400+", label: "Clients" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-3xl font-bold"
                  style={{ fontFamily: "Playfair Display, serif", color: GOLD }}
                >
                  {s.value}
                </div>
                <div
                  className="text-xs mt-1 uppercase tracking-widest"
                  style={{ color: "#8A9BB5", fontFamily: "Inter, sans-serif" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <GoldButton>
            Our Story <ChevronRight size={16} />
          </GoldButton>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ── */
function Testimonials() {
  return (
    <section
      className="py-24 px-6 lg:px-12"
      style={{
        background: "#0d1626",
        borderTop: `1px solid rgba(201,162,75,0.1)`,
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="flex justify-center mb-4">
            <GoldDivider />
          </div>
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.18em" }}
          >
            Client Stories
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
          >
            Words from Our <span style={{ color: GOLD }}>Homeowners</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="p-8 flex flex-col"
              style={{
                background: "#111827",
                border: `1px solid rgba(201,162,75,0.15)`,
              }}
            >
              <div
                className="text-4xl mb-4 font-serif leading-none"
                style={{ color: GOLD, opacity: 0.6, fontFamily: "Playfair Display, serif" }}
              >
                "
              </div>
              <p
                className="flex-1 text-base leading-relaxed mb-6 italic"
                style={{ color: "#B8C4D4", fontFamily: "Playfair Display, serif" }}
              >
                {t.quote}
              </p>
              <div
                className="pt-4"
                style={{ borderTop: `1px solid rgba(201,162,75,0.15)` }}
              >
                <div
                  className="font-semibold"
                  style={{ color: "#F4F1EA", fontFamily: "Playfair Display, serif" }}
                >
                  {t.name}
                </div>
                <div
                  className="text-xs mt-1 flex items-center gap-1.5"
                  style={{ color: GOLD, fontFamily: "Inter, sans-serif" }}
                >
                  <Home size={11} /> {t.property}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", phone: "", message: "" });
  }

  return (
    <section className="py-24 px-6 lg:px-12" style={{ background: NAVY }} id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 text-center">
          <div className="flex justify-center mb-4">
            <GoldDivider />
          </div>
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.18em" }}
          >
            Get In Touch
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
          >
            Let's Find Your <span style={{ color: GOLD }}>Perfect Home</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden" style={{ border: `1px solid rgba(201,162,75,0.18)` }}>
          {/* Left: Info */}
          <div className="p-10 lg:p-14" style={{ background: "#0d1626" }}>
            <h3
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
            >
              Visit Our Office
            </h3>
            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  label: "Address",
                  value: "No. 42, Anna Salai, Teynampet,\nChennai — 600 018, Tamil Nadu",
                },
                { icon: Phone, label: "Phone", value: "+91 98765 43210\n+91 44 2812 3456" },
                {
                  icon: Mail,
                  label: "Email",
                  value: "info@msproperties.in\nsales@msproperties.in",
                },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div
                    className="w-10 h-10 flex-shrink-0 flex items-center justify-center mt-0.5"
                    style={{
                      border: `1px solid rgba(201,162,75,0.3)`,
                      background: "rgba(201,162,75,0.06)",
                    }}
                  >
                    <Icon size={16} style={{ color: GOLD }} />
                  </div>
                  <div>
                    <div
                      className="text-xs uppercase tracking-widest mb-1"
                      style={{ color: GOLD, fontFamily: "Inter, sans-serif" }}
                    >
                      {label}
                    </div>
                    <div
                      className="text-sm leading-relaxed whitespace-pre-line"
                      style={{ color: "#B8C4D4", fontFamily: "Inter, sans-serif" }}
                    >
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map embed placeholder */}
            <div
              className="mt-10 overflow-hidden"
              style={{ height: 200, border: `1px solid rgba(201,162,75,0.2)` }}
            >
              <iframe
                title="MS Properties Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0!2d80.2707!3d13.0511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAzJzAzLjkiTiA4MMKwMTYnMTQuNiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) brightness(0.8)" }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div className="p-10 lg:p-14" style={{ background: "#111827" }}>
            <h3
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "Playfair Display, serif", color: "#F4F1EA" }}
            >
              Send an Enquiry
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { id: "name", label: "Full Name", type: "text", placeholder: "Arjun Venkatesh" },
                { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-xs uppercase tracking-widest mb-2"
                    style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.12em" }}
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    className="w-full px-4 py-3 text-sm outline-none transition-all duration-200"
                    style={{
                      background: "#0d1626",
                      border: `1px solid rgba(201,162,75,0.2)`,
                      color: "#F4F1EA",
                      fontFamily: "Inter, sans-serif",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = GOLD)}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(201,162,75,0.2)")}
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-widest mb-2"
                  style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.12em" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Tell us what you're looking for..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 text-sm outline-none resize-none transition-all duration-200"
                  style={{
                    background: "#0d1626",
                    border: `1px solid rgba(201,162,75,0.2)`,
                    color: "#F4F1EA",
                    fontFamily: "Inter, sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = GOLD)}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(201,162,75,0.2)")}
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300"
                style={{
                  background: sent ? "#1a3a1a" : GOLD,
                  color: sent ? "#4ade80" : NAVY,
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.12em",
                  border: sent ? "1px solid #4ade80" : "none",
                }}
              >
                {sent ? (
                  "Enquiry Sent — We'll be in Touch"
                ) : (
                  <>
                    Send Enquiry <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer
      style={{
        background: "#070e1a",
        borderTop: `1px solid rgba(201,162,75,0.18)`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 flex items-center justify-center font-bold text-lg"
                style={{ background: GOLD, color: NAVY, fontFamily: "Playfair Display, serif" }}
              >
                MS
              </div>
              <div style={{ fontFamily: "Playfair Display, serif" }}>
                <div className="text-foreground font-semibold text-sm leading-tight">
                  MS Properties
                </div>
                <div
                  className="text-xs"
                  style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.12em" }}
                >
                  & Constructions
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "#5A6B82", fontFamily: "Inter, sans-serif" }}
            >
              Chennai's trusted real estate partner since 2009. Buy, Sell, Rent & Build with
              confidence.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
                  style={{
                    border: `1px solid rgba(201,162,75,0.25)`,
                    color: "#5A6B82",
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-5"
              style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.15em" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm transition-colors duration-200 hover:text-primary flex items-center gap-2"
                    style={{ color: "#5A6B82", fontFamily: "Inter, sans-serif" }}
                  >
                    <ChevronRight size={12} style={{ color: GOLD }} />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-5"
              style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.15em" }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {["Buy Property", "Sell Property", "Rental Homes", "Plot Sales", "Construction", "Interior Design"].map((s) => (
                <li key={s}>
                  <a
                    href="#"
                    className="text-sm transition-colors duration-200 hover:text-primary flex items-center gap-2"
                    style={{ color: "#5A6B82", fontFamily: "Inter, sans-serif" }}
                  >
                    <ChevronRight size={12} style={{ color: GOLD }} />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-widest mb-5"
              style={{ color: GOLD, fontFamily: "Inter, sans-serif", letterSpacing: "0.15em" }}
            >
              Contact
            </h4>
            <div className="space-y-4">
              {[
                { icon: MapPin, text: "No. 42, Anna Salai, Teynampet, Chennai — 600 018" },
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "info@msproperties.in" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex gap-3 items-start">
                  <Icon size={14} className="mt-0.5 flex-shrink-0" style={{ color: GOLD }} />
                  <span
                    className="text-sm"
                    style={{ color: "#5A6B82", fontFamily: "Inter, sans-serif" }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div
        className="px-6 lg:px-12 py-5"
        style={{ borderTop: `1px solid rgba(201,162,75,0.1)` }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{ color: "#3A4A5E", fontFamily: "Inter, sans-serif" }}
          >
            © {new Date().getFullYear()} MS Properties & Constructions. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "RERA Registered"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-xs transition-colors duration-200 hover:text-primary"
                style={{ color: "#3A4A5E", fontFamily: "Inter, sans-serif" }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── App ── */
export default function App() {
  return (
    <div className="bg-background text-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <Hero />
      <TrustStrip />
      <FeaturedProperties />
      <Plots />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
