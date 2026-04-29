import { useState } from "react";

const NAV_LINKS = ["Home", "Courses", "About", "Placements", "Testimonials", "Team", "Gallery", "Contact"];

const COURSES = [
  { title: "Full Stack Development", duration: "6 Months", icon: "💻", tag: "Most Popular" },
  { title: "Data Science & AI", duration: "4 Months", icon: "📊", tag: "Trending" },
  { title: "Cloud Computing", duration: "3 Months", icon: "☁️", tag: "New" },
  { title: "DevOps Engineering", duration: "3 Months", icon: "⚙️", tag: "" },
  { title: "UI/UX Design", duration: "2 Months", icon: "🎨", tag: "" },
  { title: "Cybersecurity", duration: "4 Months", icon: "🔒", tag: "" },
];

const STATS = [
  { value: "5,000+", label: "Students Placed" },
  { value: "100%", label: "Hiring Support" },
  { value: "4.9★", label: "Google Rating" },
  { value: "17+", label: "Courses Available" },
];

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer @ Infosys",
    text: "Skillanic transformed my career. The hands-on projects and dedicated placement support helped me land my dream job within 2 months of course completion.",
    initials: "RS",
  },
  {
    name: "Priya Nair",
    role: "Data Analyst @ TCS",
    text: "The curriculum is perfectly aligned with industry needs. Mentors with 15+ years of experience made complex topics easy to understand.",
    initials: "PN",
  },
  {
    name: "Aditya Kumar",
    role: "DevOps Engineer @ Wipro",
    text: "100% placement assistance is not just a claim — they actually deliver. My career shifted completely after joining Skillanic.",
    initials: "AK",
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "#fff", borderBottom: "1px solid #f0f0f0",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)"
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "0 24px", height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <Logo />
        <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <a key={link} href="#" style={{
              fontSize: 14, fontWeight: 500, color: "#222",
              textDecoration: "none", fontFamily: "'DM Sans', sans-serif",
              transition: "color 0.2s"
            }}
              onMouseEnter={e => e.target.style.color = "#d62b2b"}
              onMouseLeave={e => e.target.style.color = "#222"}
            >{link}</a>
          ))}
          <EnrollButton />
        </div>
        <button onClick={() => setOpen(!open)} style={{
          display: "none", background: "none", border: "none",
          cursor: "pointer", fontSize: 22, color: "#222"
        }} className="menu-btn">☰</button>
      </div>
      {open && (
        <div style={{
          background: "#fff", borderTop: "1px solid #f0f0f0",
          padding: "16px 24px", display: "flex", flexDirection: "column", gap: 14
        }}>
          {NAV_LINKS.map(link => (
            <a key={link} href="#" style={{
              fontSize: 15, fontWeight: 500, color: "#222",
              textDecoration: "none", fontFamily: "'DM Sans', sans-serif"
            }}>{link}</a>
          ))}
          <div style={{ marginTop: 8 }}><EnrollButton /></div>
        </div>
      )}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:wght@700;800&display=swap');
        @media (max-width: 900px) { .desktop-nav { display: none !important; } .menu-btn { display: block !important; } }
      `}</style>
    </nav>
  );
}

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 8,
        background: "linear-gradient(135deg, #d62b2b, #ff6b6b)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff", fontWeight: 800, fontSize: 18,
        fontFamily: "'Fraunces', serif"
      }}>S</div>
      <div>
        <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: 18, color: "#111", lineHeight: 1 }}>SKILLANIC</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, color: "#888", letterSpacing: 2, textTransform: "uppercase" }}>LEARNING</div>
      </div>
    </div>
  );
}

function EnrollButton({ large }) {
  return (
    <a href="#" style={{
      background: "#d62b2b", color: "#fff",
      padding: large ? "14px 32px" : "10px 22px",
      borderRadius: 6, fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700, fontSize: large ? 15 : 13,
      textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6,
      letterSpacing: 0.5, transition: "background 0.2s, transform 0.15s",
      textTransform: "uppercase"
    }}
      onMouseEnter={e => { e.currentTarget.style.background = "#b52222"; e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "#d62b2b"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      ENROLL NOW <span style={{ fontSize: large ? 18 : 14 }}>→</span>
    </a>
  );
}

function Hero() {
  return (
    <section style={{
      maxWidth: 1200, margin: "0 auto",
      padding: "72px 24px 60px",
      display: "grid", gridTemplateColumns: "1fr 1fr",
      gap: 48, alignItems: "center"
    }} className="hero-grid">
      <div>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "#fff0f0", border: "1px solid #ffd0d0",
          borderRadius: 50, padding: "6px 14px", marginBottom: 24
        }}>
          <span style={{ color: "#d62b2b", fontSize: 12 }}>●</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#d62b2b", fontWeight: 500 }}>
            #1 IT Training Institute in Marathahalli, Bangalore
          </span>
        </div>
        <h1 style={{
          fontFamily: "'Fraunces', serif",
          fontSize: "clamp(36px, 5vw, 54px)",
          fontWeight: 800, color: "#111",
          lineHeight: 1.15, margin: "0 0 20px"
        }}>
          Transform Your Career<br />with Industry-Ready Skills
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: 16,
          color: "#555", lineHeight: 1.75, margin: "0 0 36px", maxWidth: 440
        }}>
          Placement-focused IT training with real-world projects, expert mentors & dedicated career support.
          Learn from industry professionals with 15+ years of experience.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#" style={{
            background: "#d62b2b", color: "#fff",
            padding: "14px 28px", borderRadius: 6,
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14,
            textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
            textTransform: "uppercase", letterSpacing: 0.5,
            transition: "background 0.2s, transform 0.15s"
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#b52222"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#d62b2b"; e.currentTarget.style.transform = "translateY(0)"; }}
          >EXPLORE COURSES →</a>
          <a href="#" style={{
            background: "#fff", color: "#111",
            padding: "14px 28px", borderRadius: 6,
            fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
            textDecoration: "none", border: "1.5px solid #ccc",
            transition: "border-color 0.2s, transform 0.15s"
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#d62b2b"; e.currentTarget.style.color = "#d62b2b"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#ccc"; e.currentTarget.style.color = "#111"; }}
          >ENROLL NOW</a>
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 28,
          marginTop: 40, paddingTop: 32, borderTop: "1px solid #f0f0f0", flexWrap: "wrap"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex" }}>
              {["#e74c3c","#3498db","#2ecc71","#f39c12","#9b59b6"].map((c, i) => (
                <div key={i} style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: c, border: "2px solid #fff",
                  marginLeft: i > 0 ? -8 : 0, fontSize: 11,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontWeight: 700
                }}>{i < 4 ? "" : "+"}</div>
              ))}
            </div>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#111" }}>5,000+</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#888" }}>Students Placed</div>
            </div>
          </div>
          <div style={{ width: 1, height: 36, background: "#e8e8e8" }} />
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 18, color: "#111" }}>100%</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#888" }}>Hiring Support</div>
          </div>
          <div style={{ width: 1, height: 36, background: "#e8e8e8" }} />
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#f5a623" }}>★★★★½</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#888" }}>4.9 Google Rating</div>
          </div>
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <div style={{
          borderRadius: 20, overflow: "hidden",
          background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
          aspectRatio: "4/3", display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative"
        }}>
          <div style={{
            width: "100%", height: "100%",
            background: "linear-gradient(135deg, #f5f5f5 60%, #e0e0e0)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 80 }}>👨‍💻</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#aaa", fontSize: 13 }}>Student at work</p>
            </div>
          </div>
          <div style={{
            position: "absolute", top: 20, right: 20,
            background: "#fff", borderRadius: 12, padding: "10px 16px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            display: "flex", alignItems: "center", gap: 10
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: "#fff0f0", display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <span style={{ fontSize: 18 }}>📚</span>
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: 20, color: "#111", lineHeight: 1 }}>17+</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#888" }}>Courses Available</div>
            </div>
          </div>
          <div style={{
            position: "absolute", bottom: 24, left: -12,
            background: "#fff", borderRadius: 14, padding: "12px 18px",
            boxShadow: "0 6px 24px rgba(0,0,0,0.12)",
            display: "flex", alignItems: "center", gap: 12
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: "#fff0f0", display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <span style={{ fontSize: 20 }}>🏅</span>
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: 18, color: "#111", lineHeight: 1 }}>100%</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#888" }}>Placement Assistance</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) { .hero-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function StatsBar() {
  return (
    <section style={{ background: "#111", padding: "36px 24px" }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 24, textAlign: "center"
      }}>
        {STATS.map(s => (
          <div key={s.value}>
            <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: 36, color: "#d62b2b" }}>{s.value}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#aaa", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CoursesSection() {
  return (
    <section style={{ padding: "80px 24px", background: "#fafafa" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
            color: "#d62b2b", textTransform: "uppercase", letterSpacing: 2
          }}>Our Programs</span>
          <h2 style={{
            fontFamily: "'Fraunces', serif", fontWeight: 800,
            fontSize: "clamp(28px, 4vw, 40px)", color: "#111", marginTop: 8, marginBottom: 12
          }}>Industry-Ready Courses</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
            Designed with top industry partners to ensure you're job-ready from day one.
          </p>
        </div>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24
        }}>
          {COURSES.map(c => (
            <div key={c.title} style={{
              background: "#fff", borderRadius: 16, padding: "28px 24px",
              border: "1px solid #f0f0f0", transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "pointer", position: "relative"
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {c.tag && (
                <span style={{
                  position: "absolute", top: 16, right: 16,
                  background: "#fff0f0", color: "#d62b2b",
                  fontSize: 11, fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
                  padding: "4px 10px", borderRadius: 50, border: "1px solid #ffd0d0"
                }}>{c.tag}</span>
              )}
              <div style={{ fontSize: 36, marginBottom: 16 }}>{c.icon}</div>
              <h3 style={{
                fontFamily: "'Fraunces', serif", fontWeight: 700,
                fontSize: 20, color: "#111", margin: "0 0 8px"
              }}>{c.title}</h3>
              <div style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: 13,
                color: "#888", marginBottom: 20
              }}>Duration: {c.duration}</div>
              <a href="#" style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: 13,
                fontWeight: 600, color: "#d62b2b", textDecoration: "none",
                display: "flex", alignItems: "center", gap: 6
              }}>Learn More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const features = [
    { icon: "🎯", title: "100% Placement Assistance", desc: "Dedicated career support team to help you land your dream job." },
    { icon: "👨‍🏫", title: "Expert Mentors", desc: "Learn from professionals with 15+ years of industry experience." },
    { icon: "🔬", title: "Real-World Projects", desc: "Hands-on experience with live projects and case studies." },
    { icon: "📜", title: "Industry Certifications", desc: "Earn globally recognized certificates to boost your profile." },
  ];
  return (
    <section style={{ padding: "80px 24px", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="why-grid">
        <div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: "#d62b2b", textTransform: "uppercase", letterSpacing: 2 }}>Why Choose Us</span>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: "clamp(26px, 4vw, 38px)", color: "#111", marginTop: 10, marginBottom: 16 }}>
            We Don't Just Train.<br />We Transform Careers.
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>
            At Skillanic, we combine curriculum precision with human mentorship to deliver results that matter — not just certificates, but careers.
          </p>
          <EnrollButton large />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {features.map(f => (
            <div key={f.title} style={{
              background: "#fafafa", borderRadius: 14, padding: "22px 18px",
              border: "1px solid #f0f0f0"
            }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#777", lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 768px) { .why-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

function Testimonials() {
  return (
    <section style={{ padding: "80px 24px", background: "#fafafa" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: "#d62b2b", textTransform: "uppercase", letterSpacing: 2 }}>Testimonials</span>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: "clamp(26px, 4vw, 38px)", color: "#111", marginTop: 8 }}>Students Who Made It</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={{
              background: "#fff", borderRadius: 16, padding: "28px 24px",
              border: "1px solid #f0f0f0", position: "relative"
            }}>
              <div style={{
                fontFamily: "'Fraunces', serif", fontSize: 48,
                color: "#ffd0d0", lineHeight: 1, marginBottom: 8
              }}>"</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#555", lineHeight: 1.8, marginBottom: 20 }}>{t.text}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: "50%",
                  background: "#fff0f0", display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, color: "#d62b2b"
                }}>{t.initials}</div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#111" }}>{t.name}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#888" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section style={{
      background: "#d62b2b", padding: "72px 24px", textAlign: "center"
    }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h2 style={{
          fontFamily: "'Fraunces', serif", fontWeight: 800,
          fontSize: "clamp(28px, 4vw, 42px)", color: "#fff", marginBottom: 16
        }}>Ready to Start Your Journey?</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.85)", fontSize: 16, marginBottom: 36 }}>
          Join 5,000+ students who transformed their careers with Skillanic. Enroll today and get dedicated placement support.
        </p>
        <a href="#" style={{
          background: "#fff", color: "#d62b2b",
          padding: "16px 40px", borderRadius: 8,
          fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15,
          textDecoration: "none", display: "inline-block",
          textTransform: "uppercase", letterSpacing: 0.5,
          transition: "transform 0.2s"
        }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >Enroll Now →</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#0d0d0d", padding: "52px 24px 28px", color: "#aaa" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <Logo />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#777", marginTop: 14, lineHeight: 1.8 }}>
              #1 IT Training Institute in Marathahalli, Bangalore. Transforming careers since 2015.
            </p>
          </div>
          {[
            { title: "Courses", links: ["Full Stack Dev", "Data Science", "Cloud Computing", "DevOps", "UI/UX Design"] },
            { title: "Company", links: ["About Us", "Placements", "Team", "Gallery", "Contact"] },
            { title: "Contact", links: ["Marathahalli, Bangalore", "+91 98765 43210", "info@skillanic.com"] }
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>{col.title}</h4>
              {col.links.map(l => <div key={l} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#777", marginBottom: 10 }}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid #1e1e1e", paddingTop: 24, textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#555" }}>
          © 2026 Skillanic Learning. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff" }}>
      <Navbar />
      <Hero />
      <StatsBar />
      <CoursesSection />
      <WhyUs />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
