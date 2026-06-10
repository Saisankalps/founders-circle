"use client";import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const SEED_USERS = [
  {
    id: "u1", name: "Arjun Mehta", role: "Developer", track: "early",
    bio: "CS sophomore building anything I can. 4-6 hackathons/year. Looking for reliable teammates.",
    skills: ["React", "Python", "Firebase", "Node.js"], interests: ["EdTech", "AI Tools", "Developer Tools"],
    location: "Bangalore", avatar: "AM", avatarBg: "#FF6B35", verified: false,
    trustScore: 42, trustTier: "builder", github: true, linkedin: false,
    projectsJoined: 2, lastActive: "2h ago"
  },
  {
    id: "u2", name: "Riya Sharma", role: "Product Manager", track: "startup",
    bio: "Second-time founder. Product vision ready, need a tech co-founder and designer. I ship fast.",
    skills: ["Product Strategy", "Figma", "Go-to-Market", "User Research"], interests: ["FinTech", "Consumer Apps", "SaaS"],
    location: "Mumbai", avatar: "RS", avatarBg: "#7C3AED", verified: true,
    trustScore: 71, trustTier: "verified", github: false, linkedin: true,
    projectsJoined: 4, lastActive: "30m ago"
  },
  {
    id: "u3", name: "Karan Patel", role: "Developer", track: "startup",
    bio: "Full-stack dev, 2 yrs freelance. Want to build something meaningful. Not here for fake projects.",
    skills: ["TypeScript", "Next.js", "PostgreSQL", "AWS"], interests: ["B2B SaaS", "Developer Tools", "Web3"],
    location: "Pune", avatar: "KP", avatarBg: "#059669", verified: true,
    trustScore: 68, trustTier: "verified", github: true, linkedin: true,
    projectsJoined: 5, lastActive: "1h ago"
  },
  {
    id: "u4", name: "Meera Nair", role: "Designer", track: "early",
    bio: "UX designer who can also code. Obsessed with clean interfaces and strong design systems.",
    skills: ["Figma", "Motion Design", "CSS", "Branding"], interests: ["Consumer Apps", "Design Tools", "HealthTech"],
    location: "Chennai", avatar: "MN", avatarBg: "#DB2777", verified: false,
    trustScore: 35, trustTier: "builder", github: false, linkedin: true,
    projectsJoined: 1, lastActive: "5h ago"
  },
  {
    id: "u5", name: "Dev Anand", role: "Developer", track: "startup",
    bio: "ML engineer, ex-Swiggy. Building in the intersection of AI and infrastructure.",
    skills: ["Python", "PyTorch", "MLOps", "FastAPI"], interests: ["AI/ML", "Infrastructure", "B2B SaaS"],
    location: "Hyderabad", avatar: "DA", avatarBg: "#D97706", verified: true,
    trustScore: 88, trustTier: "top", github: true, linkedin: true,
    projectsJoined: 7, lastActive: "Just now"
  },
  {
    id: "u6", name: "Priya Singh", role: "Designer", track: "startup",
    bio: "Brand + product designer. Previously built the design system at a Series A startup.",
    skills: ["Brand Design", "Figma", "Prototyping", "Design Systems"], interests: ["Consumer Apps", "FinTech", "Creator Tools"],
    location: "Delhi", avatar: "PS", avatarBg: "#7C3AED", verified: true,
    trustScore: 62, trustTier: "verified", github: false, linkedin: true,
    projectsJoined: 3, lastActive: "3h ago"
  },
];

const SEED_PROJECTS = [
  {
    id: "p1", title: "BuildFast", creator: "Dev Anand", creatorId: "u5",
    description: "An AI-powered project management tool specifically for indie hackers. Auto-generates tasks from rough feature descriptions.",
    skills: ["React", "Python", "OpenAI API", "PostgreSQL"], track: "startup",
    stage: "MVP", teamSize: 4, currentTeam: 2, status: "OPEN",
    applicants: 7, posted: "2 days ago", creatorTier: "top"
  },
  {
    id: "p2", title: "CampusConnect", creator: "Arjun Mehta", creatorId: "u1",
    description: "A platform connecting college students across campuses for study groups, project teams, and events.",
    skills: ["React Native", "Node.js", "MongoDB"], track: "early",
    stage: "Idea", teamSize: 3, currentTeam: 1, status: "OPEN",
    applicants: 3, posted: "5 days ago", creatorTier: "builder"
  },
  {
    id: "p3", title: "DesignOS", creator: "Riya Sharma", creatorId: "u2",
    description: "An operating system for design teams — asset management, version control, and handoff all in one product.",
    skills: ["TypeScript", "Figma Plugin API", "PostgreSQL", "Design Systems"], track: "startup",
    stage: "Idea", teamSize: 3, currentTeam: 1, status: "OPEN",
    applicants: 12, posted: "1 week ago", creatorTier: "verified"
  },
  {
    id: "p4", title: "Reciperoo", creator: "Meera Nair", creatorId: "u4",
    description: "A social recipe platform where users share, remix, and collaborate on food content. Think GitHub for recipes.",
    skills: ["React", "Node.js", "Image Processing", "UX Design"], track: "early",
    stage: "MVP", teamSize: 2, currentTeam: 2, status: "IN_PROGRESS",
    applicants: 5, posted: "2 weeks ago", creatorTier: "builder"
  },
];

const ONBOARDING_STEPS = [
  { id: "welcome", title: "Meet builders.\nStart projects.\nBuild together.", sub: "Founder's Circle connects ambitious people to build real things — not just talk about them." },
  { id: "track", title: "What stage are you at?", sub: "This shapes who you'll see first." },
  { id: "profile", title: "Tell us who you are", sub: "Your name and a quick bio go a long way." },
  { id: "role", title: "What do you bring?", sub: "Pick your role and the skills you're proud of." },
  { id: "interests", title: "What do you want to build?", sub: "Pick at least 2 areas you're excited about." },
  { id: "verify", title: "Build credibility", sub: "Connect accounts to earn a trust badge. You can skip this." },
];

const ALL_SKILLS = ["React", "Next.js", "TypeScript", "Python", "Node.js", "PostgreSQL", "Firebase", "AWS", "Figma", "CSS", "React Native", "MongoDB", "FastAPI", "PyTorch", "MLOps", "GraphQL", "Design Systems", "Branding", "UX Research", "Motion Design"];
const ALL_INTERESTS = ["AI/ML", "EdTech", "FinTech", "HealthTech", "Consumer Apps", "B2B SaaS", "Developer Tools", "Creator Tools", "Web3", "Design Tools", "Infrastructure", "Gaming"];
const ALL_ROLES = ["Developer", "Designer", "Product Manager", "Marketer", "Other"];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const getTierColor = (tier) => ({
  new: "#94a3b8", builder: "#3b82f6", verified: "#8b5cf6", top: "#f59e0b"
}[tier] || "#94a3b8");

const getTierLabel = (tier) => ({
  new: "New", builder: "Builder", verified: "Verified", top: "Top Builder"
}[tier] || "New");

const getStageColor = (stage) => ({
  Idea: "#3b82f6", MVP: "#f59e0b", Live: "#10b981"
}[stage] || "#3b82f6");

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Avatar({ user, size = 48 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: user.avatarBg || "#FF6B35",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 700, color: "#fff",
      fontFamily: "'Syne', sans-serif", flexShrink: 0,
      boxShadow: `0 0 0 2px rgba(255,255,255,0.1)`
    }}>
      {user.avatar || user.name?.slice(0,2).toUpperCase()}
    </div>
  );
}

function TrustBadge({ tier, score }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 8px", borderRadius: 20,
      background: getTierColor(tier) + "22",
      color: getTierColor(tier),
      fontSize: 11, fontWeight: 700, fontFamily: "'Syne', sans-serif",
      border: `1px solid ${getTierColor(tier)}44`
    }}>
      {tier === "top" ? "⭐" : tier === "verified" ? "✓" : tier === "builder" ? "🔨" : "●"}
      {" "}{getTierLabel(tier)}
    </span>
  );
}

function SkillTag({ skill, small }) {
  return (
    <span style={{
      padding: small ? "2px 8px" : "4px 10px",
      borderRadius: 6,
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.1)",
      color: "#cbd5e1",
      fontSize: small ? 10 : 12,
      fontWeight: 500,
      fontFamily: "'DM Mono', monospace",
      whiteSpace: "nowrap"
    }}>
      {skill}
    </span>
  );
}

function Notification({ msg, type = "info" }) {
  const colors = { info: "#3b82f6", success: "#10b981", warning: "#f59e0b" };
  return (
    <div style={{
      position: "fixed", bottom: 80, left: "50%", transform: "translateX(-50%)",
      background: "#1e293b", border: `1px solid ${colors[type]}55`,
      color: "#f1f5f9", padding: "12px 20px", borderRadius: 12,
      fontSize: 13, fontFamily: "'DM Sans', sans-serif",
      zIndex: 9999, boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      display: "flex", alignItems: "center", gap: 8,
      animation: "slideUp 0.3s ease"
    }}>
      <span style={{ color: colors[type], fontSize: 16 }}>
        {type === "success" ? "✓" : type === "warning" ? "⚠" : "ℹ"}
      </span>
      {msg}
    </div>
  );
}

// ─── SCREENS ─────────────────────────────────────────────────────────────────

// LANDING PAGE
function LandingPage({ onStart }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh", background: "#060912",
      display: "flex", flexDirection: "column",
      fontFamily: "'DM Sans', sans-serif", overflow: "hidden", position: "relative"
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle at 20% 30%, rgba(124,58,237,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,107,53,0.12) 0%, transparent 50%)",
        pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none"
      }} />

      {/* Nav */}
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 32px", position: "relative", zIndex: 10
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #FF6B35, #7C3AED)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16
          }}>⬡</div>
          <span style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.5px" }}>
            Founder's Circle
          </span>
        </div>
        <button onClick={onStart} style={{
          background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
          color: "#f1f5f9", padding: "8px 20px", borderRadius: 8, cursor: "pointer",
          fontSize: 14, fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s"
        }}>Sign in</button>
      </nav>

      {/* Hero */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", textAlign: "center", padding: "40px 24px",
        position: "relative", zIndex: 10,
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)"
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.3)",
          padding: "6px 14px", borderRadius: 20, marginBottom: 32,
          color: "#FF6B35", fontSize: 12, fontWeight: 700,
          fontFamily: "'Syne', sans-serif", letterSpacing: 1, textTransform: "uppercase"
        }}>
          🚀 Now in Beta — Join 200+ builders
        </div>

        <h1 style={{
          fontSize: "clamp(40px, 8vw, 80px)", fontFamily: "'Syne', sans-serif",
          fontWeight: 800, color: "#f8fafc", lineHeight: 1.05,
          letterSpacing: "-2px", marginBottom: 24, maxWidth: 800
        }}>
          Meet builders.<br />
          <span style={{
            background: "linear-gradient(135deg, #FF6B35, #7C3AED)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>Start projects.</span><br />
          Build together.
        </h1>

        <p style={{
          color: "#94a3b8", fontSize: "clamp(16px, 2.5vw, 20px)",
          maxWidth: 520, lineHeight: 1.6, marginBottom: 48
        }}>
          The collaboration-first platform for builders. Find teammates, join projects, and ship real things — not just talk about them.
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={onStart} style={{
            background: "linear-gradient(135deg, #FF6B35, #E84A1D)",
            border: "none", color: "#fff",
            padding: "14px 32px", borderRadius: 12, cursor: "pointer",
            fontSize: 16, fontWeight: 700, fontFamily: "'Syne', sans-serif",
            letterSpacing: "-0.3px", boxShadow: "0 4px 24px rgba(255,107,53,0.4)",
            transition: "all 0.2s"
          }}>
            Get started — it's free →
          </button>
          <button style={{
            background: "transparent", border: "1px solid rgba(255,255,255,0.15)",
            color: "#94a3b8", padding: "14px 24px", borderRadius: 12, cursor: "pointer",
            fontSize: 15, fontFamily: "'DM Sans', sans-serif"
          }}>See how it works</button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: 40, marginTop: 64, flexWrap: "wrap", justifyContent: "center"
        }}>
          {[["200+", "Builders"], ["40+", "Active Projects"], ["85%", "Match Rate"], ["48h", "Avg. First Reply"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "-1px" }}>{n}</div>
              <div style={{ color: "#64748b", fontSize: 13, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Social proof row */}
      <div style={{
        padding: "20px 32px", borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
        position: "relative", zIndex: 10
      }}>
        <div style={{ display: "flex" }}>
          {SEED_USERS.slice(0,5).map((u, i) => (
            <div key={u.id} style={{
              width: 28, height: 28, borderRadius: "50%",
              background: u.avatarBg, border: "2px solid #060912",
              marginLeft: i === 0 ? 0 : -8,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, fontWeight: 700, color: "#fff", fontFamily: "'Syne', sans-serif"
            }}>{u.avatar}</div>
          ))}
        </div>
        <span style={{ color: "#64748b", fontSize: 13 }}>Join builders from IIT, BITS, and top startups</span>
      </div>
    </div>
  );
}

// ONBOARDING
function OnboardingFlow({ onComplete }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ track: "", name: "", bio: "", role: "", skills: [], interests: [] });
  const stepCount = ONBOARDING_STEPS.length;

  const next = () => { if (step < stepCount - 1) setStep(s => s + 1); else onComplete(data); };
  const back = () => setStep(s => s - 1);

  const current = ONBOARDING_STEPS[step];
  const progress = ((step + 1) / stepCount) * 100;

  const canProceed = () => {
    if (step === 0) return true;
    if (step === 1) return data.track !== "";
    if (step === 2) return data.name.trim().length > 1;
    if (step === 3) return data.role !== "" && data.skills.length >= 2;
    if (step === 4) return data.interests.length >= 2;
    return true;
  };

  const toggleTag = (field, val) => {
    setData(d => ({
      ...d,
      [field]: d[field].includes(val) ? d[field].filter(x => x !== val) : [...d[field], val]
    }));
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#060912", fontFamily: "'DM Sans', sans-serif",
      display: "flex", flexDirection: "column"
    }}>
      {/* Progress */}
      <div style={{ padding: "20px 24px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          {step > 0 && (
            <button onClick={back} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 22, padding: 0 }}>←</button>
          )}
          <div style={{ marginLeft: "auto", color: "#64748b", fontSize: 13 }}>{step + 1} / {stepCount}</div>
        </div>
        <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #FF6B35, #7C3AED)", borderRadius: 2, transition: "width 0.4s ease" }} />
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "40px 24px 24px", maxWidth: 440, margin: "0 auto", width: "100%" }}>
        <div style={{ flex: 1 }}>
          <h2 style={{
            color: "#f8fafc", fontFamily: "'Syne', sans-serif",
            fontWeight: 800, fontSize: 28, letterSpacing: "-0.8px",
            marginBottom: 8, lineHeight: 1.2, whiteSpace: "pre-line"
          }}>{current.title}</h2>
          <p style={{ color: "#64748b", fontSize: 15, marginBottom: 32 }}>{current.sub}</p>

          {/* Step 0: Welcome */}
          {step === 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { icon: "🎯", text: "Swipe through builders with matching skills" },
                { icon: "💬", text: "Chat with matches and start collaborating" },
                { icon: "🚀", text: "Post or join real projects — not fake side hustles" },
                { icon: "🏆", text: "Build trust and unlock the full platform" },
              ].map(({ icon, text }) => (
                <div key={text} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 16px", borderRadius: 10,
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)"
                }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <span style={{ color: "#cbd5e1", fontSize: 14 }}>{text}</span>
                </div>
              ))}
            </div>
          )}

          {/* Step 1: Track */}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { val: "early", label: "Early Builder", desc: "Student, hackathon participant, learning by doing", icon: "🌱" },
                { val: "startup", label: "Startup Builder", desc: "Founder, developer, designer building real products", icon: "🚀" },
              ].map(({ val, label, desc, icon }) => (
                <button key={val} onClick={() => setData(d => ({ ...d, track: val }))} style={{
                  padding: "18px 20px", borderRadius: 12, cursor: "pointer", textAlign: "left",
                  background: data.track === val ? "rgba(255,107,53,0.15)" : "rgba(255,255,255,0.04)",
                  border: `2px solid ${data.track === val ? "#FF6B35" : "rgba(255,255,255,0.08)"}`,
                  transition: "all 0.2s"
                }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
                  <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 16, fontFamily: "'Syne', sans-serif" }}>{label}</div>
                  <div style={{ color: "#64748b", fontSize: 13, marginTop: 2 }}>{desc}</div>
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Profile */}
          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ color: "#94a3b8", fontSize: 12, fontWeight: 600, letterSpacing: 0.5, display: "block", marginBottom: 6 }}>YOUR NAME *</label>
                <input
                  placeholder="e.g. Karan Patel"
                  value={data.name}
                  onChange={e => setData(d => ({ ...d, name: e.target.value }))}
                  style={{
                    width: "100%", padding: "12px 14px", borderRadius: 10,
                    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                    color: "#f1f5f9", fontSize: 15, fontFamily: "'DM Sans', sans-serif",
                    outline: "none", boxSizing: "border-box"
                  }}
                />
              </div>
              <div>
                <label style={{ color: "#94a3b8", fontSize: 12, fontWeight: 600, letterSpacing: 0.5, display: "block", marginBottom: 6 }}>ONE-LINE BIO</label>
                <textarea
                  placeholder="e.g. Full-stack dev building AI tools for teams"
                  value={data.bio}
                  onChange={e => setData(d => ({ ...d, bio: e.target.value }))}
                  rows={3}
                  style={{
                    width: "100%", padding: "12px 14px", borderRadius: 10,
                    background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                    color: "#f1f5f9", fontSize: 15, fontFamily: "'DM Sans', sans-serif",
                    outline: "none", resize: "none", boxSizing: "border-box"
                  }}
                />
              </div>
            </div>
          )}

          {/* Step 3: Role & Skills */}
          {step === 3 && (
            <div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ color: "#94a3b8", fontSize: 12, fontWeight: 600, letterSpacing: 0.5, display: "block", marginBottom: 8 }}>YOUR ROLE *</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {ALL_ROLES.map(r => (
                    <button key={r} onClick={() => setData(d => ({ ...d, role: r }))} style={{
                      padding: "8px 16px", borderRadius: 8, cursor: "pointer",
                      background: data.role === r ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.05)",
                      border: `1.5px solid ${data.role === r ? "#7C3AED" : "rgba(255,255,255,0.1)"}`,
                      color: data.role === r ? "#a78bfa" : "#94a3b8", fontSize: 13, fontWeight: 600,
                      transition: "all 0.15s"
                    }}>{r}</button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ color: "#94a3b8", fontSize: 12, fontWeight: 600, letterSpacing: 0.5, display: "block", marginBottom: 8 }}>
                  YOUR SKILLS (pick 2+) *
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {ALL_SKILLS.map(s => {
                    const selected = data.skills.includes(s);
                    return (
                      <button key={s} onClick={() => toggleTag("skills", s)} style={{
                        padding: "6px 12px", borderRadius: 6, cursor: "pointer",
                        background: selected ? "rgba(255,107,53,0.15)" : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${selected ? "#FF6B35" : "rgba(255,255,255,0.08)"}`,
                        color: selected ? "#FF6B35" : "#64748b", fontSize: 12,
                        fontFamily: "'DM Mono', monospace", transition: "all 0.15s"
                      }}>{s}</button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Interests */}
          {step === 4 && (
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {ALL_INTERESTS.map(i => {
                  const selected = data.interests.includes(i);
                  return (
                    <button key={i} onClick={() => toggleTag("interests", i)} style={{
                      padding: "10px 16px", borderRadius: 10, cursor: "pointer",
                      background: selected ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${selected ? "#7C3AED" : "rgba(255,255,255,0.1)"}`,
                      color: selected ? "#a78bfa" : "#94a3b8", fontSize: 13, fontWeight: 600,
                      transition: "all 0.15s"
                    }}>{i}</button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Verify */}
          {step === 5 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { icon: "⬡", label: "Connect GitHub", sub: "Verify dev identity + show contribution activity", pts: "+20 pts", color: "#f1f5f9" },
                { icon: "in", label: "Connect LinkedIn", sub: "Verify professional identity", pts: "+10 pts", color: "#0ea5e9" },
              ].map(({ icon, label, sub, pts, color }) => (
                <button key={label} style={{
                  padding: "16px 18px", borderRadius: 12, cursor: "pointer", textAlign: "left",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", gap: 14
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, background: "rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, color
                  }}>{icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#f1f5f9", fontWeight: 600, fontSize: 14 }}>{label}</div>
                    <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>{sub}</div>
                  </div>
                  <span style={{ color: "#10b981", fontSize: 12, fontWeight: 700 }}>{pts}</span>
                </button>
              ))}
              <div style={{ color: "#64748b", fontSize: 12, textAlign: "center", marginTop: 4 }}>
                Connect later from your profile — you won't lose these points.
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 32 }}>
          <button
            onClick={next}
            disabled={!canProceed()}
            style={{
              width: "100%", padding: "14px", borderRadius: 12,
              background: canProceed() ? "linear-gradient(135deg, #FF6B35, #E84A1D)" : "rgba(255,255,255,0.06)",
              border: "none", color: canProceed() ? "#fff" : "#475569",
              fontSize: 15, fontWeight: 700, fontFamily: "'Syne', sans-serif",
              cursor: canProceed() ? "pointer" : "not-allowed",
              transition: "all 0.2s", letterSpacing: "-0.3px"
            }}
          >
            {step === stepCount - 1 ? "Enter Founder's Circle →" : "Continue →"}
          </button>
          {step === 5 && (
            <button onClick={() => onComplete(data)} style={{
              width: "100%", marginTop: 10, padding: "12px", borderRadius: 12,
              background: "none", border: "none", color: "#64748b",
              fontSize: 14, cursor: "pointer"
            }}>Skip for now</button>
          )}
        </div>
      </div>
    </div>
  );
}

// DISCOVER / SWIPE
function DiscoverScreen({ currentUser, onNotif }) {
  const [queue, setQueue] = useState([...SEED_USERS]);
  const [current, setCurrent] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null);
  const [matches, setMatches] = useState([]);
  const [showMatch, setShowMatch] = useState(null);

  const user = queue[current];

  const swipe = (dir) => {
    setSwipeDir(dir);
    if (dir === "right") {
      // Simulate match on some swipes
      if (Math.random() > 0.4) {
        setTimeout(() => {
          setShowMatch(user);
          setMatches(m => [...m, user]);
          onNotif(`You matched with ${user.name}! 🎉`, "success");
        }, 400);
      }
    }
    setTimeout(() => {
      setSwipeDir(null);
      setCurrent(c => c + 1);
    }, 350);
  };

  if (current >= queue.length) {
    return (
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", height: "70vh", gap: 16, padding: 24
      }}>
        <div style={{ fontSize: 48 }}>🎯</div>
        <div style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, textAlign: "center" }}>
          No more builders right now
        </div>
        <div style={{ color: "#64748b", fontSize: 14, textAlign: "center", maxWidth: 280 }}>
          You've seen everyone matching your interests. Check back tomorrow — new builders join daily.
        </div>
        <button onClick={() => setCurrent(0)} style={{
          marginTop: 8, padding: "10px 24px", borderRadius: 10,
          background: "rgba(255,107,53,0.15)", border: "1px solid #FF6B3555",
          color: "#FF6B35", fontSize: 14, fontWeight: 600, cursor: "pointer"
        }}>Start over</button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 16px 0" }}>
      {showMatch && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", zIndex: 1000, gap: 20, padding: 24
        }}>
          <div style={{ fontSize: 56 }}>🎉</div>
          <div style={{ color: "#FF6B35", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "-0.5px" }}>
            It's a Match!
          </div>
          <div style={{ display: "flex", gap: -12, alignItems: "center" }}>
            <Avatar user={currentUser || { avatar: "ME", avatarBg: "#FF6B35" }} size={64} />
            <span style={{ color: "#FF6B35", fontSize: 24, marginLeft: 8, marginRight: 8 }}>❤</span>
            <Avatar user={showMatch} size={64} />
          </div>
          <div style={{ color: "#94a3b8", fontSize: 15, textAlign: "center" }}>
            You and <strong style={{ color: "#f1f5f9" }}>{showMatch.name}</strong> both liked each other.
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <button onClick={() => setShowMatch(null)} style={{
              padding: "12px 24px", borderRadius: 10,
              background: "linear-gradient(135deg, #FF6B35, #E84A1D)",
              border: "none", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer"
            }}>Say hello 👋</button>
            <button onClick={() => setShowMatch(null)} style={{
              padding: "12px 24px", borderRadius: 10,
              background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)",
              color: "#94a3b8", fontSize: 14, cursor: "pointer"
            }}>Keep swiping</button>
          </div>
        </div>
      )}

      {/* Card */}
      <div style={{
        width: "100%", maxWidth: 380,
        transform: swipeDir === "right" ? "translateX(60px) rotate(8deg) scale(0.95)" :
                   swipeDir === "left" ? "translateX(-60px) rotate(-8deg) scale(0.95)" : "none",
        opacity: swipeDir ? 0 : 1,
        transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)"
      }}>
        {/* Card top */}
        <div style={{
          background: "linear-gradient(160deg, #0f172a, #1e293b)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20, padding: "24px 22px",
          boxShadow: "0 24px 64px rgba(0,0,0,0.6)"
        }}>
          {/* Header */}
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 16 }}>
            <Avatar user={user} size={60} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18 }}>{user.name}</span>
                {user.verified && <span style={{ color: "#a78bfa", fontSize: 13 }}>✓</span>}
              </div>
              <div style={{ color: "#64748b", fontSize: 13, marginTop: 2 }}>{user.role} · {user.location}</div>
              <div style={{ marginTop: 6 }}><TrustBadge tier={user.trustTier} score={user.trustScore} /></div>
            </div>
            <div style={{ color: "#475569", fontSize: 11 }}>{user.lastActive}</div>
          </div>

          <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>{user.bio}</p>

          {/* Skills */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ color: "#475569", fontSize: 11, fontWeight: 600, letterSpacing: 0.5, marginBottom: 8 }}>SKILLS</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {user.skills.map(s => <SkillTag key={s} skill={s} small />)}
            </div>
          </div>

          {/* Interests */}
          <div>
            <div style={{ color: "#475569", fontSize: 11, fontWeight: 600, letterSpacing: 0.5, marginBottom: 8 }}>BUILDING IN</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {user.interests.map(i => (
                <span key={i} style={{
                  padding: "3px 9px", borderRadius: 6, fontSize: 11,
                  background: "rgba(124,58,237,0.12)", color: "#a78bfa",
                  border: "1px solid rgba(124,58,237,0.2)"
                }}>{i}</span>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div style={{
            display: "flex", gap: 16, marginTop: 16, paddingTop: 16,
            borderTop: "1px solid rgba(255,255,255,0.06)"
          }}>
            <div>
              <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 16, fontFamily: "'Syne', sans-serif" }}>{user.projectsJoined}</div>
              <div style={{ color: "#475569", fontSize: 11 }}>Projects</div>
            </div>
            <div>
              <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 16, fontFamily: "'Syne', sans-serif" }}>{user.trustScore}</div>
              <div style={{ color: "#475569", fontSize: 11 }}>Trust</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              {user.github && <span style={{ fontSize: 11, color: "#64748b", background: "rgba(255,255,255,0.06)", padding: "2px 8px", borderRadius: 4 }}>GitHub ✓</span>}
              {user.linkedin && <span style={{ fontSize: 11, color: "#0ea5e9", background: "rgba(14,165,233,0.1)", padding: "2px 8px", borderRadius: 4 }}>LinkedIn ✓</span>}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 20, paddingBottom: 8 }}>
          <button onClick={() => swipe("left")} style={{
            width: 56, height: 56, borderRadius: "50%",
            background: "rgba(239,68,68,0.1)", border: "2px solid rgba(239,68,68,0.3)",
            fontSize: 22, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.15s", color: "#ef4444"
          }}>✕</button>
          <button onClick={() => swipe("right")} style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "linear-gradient(135deg, #FF6B35, #E84A1D)",
            border: "none", fontSize: 24, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 20px rgba(255,107,53,0.5)", color: "#fff", marginTop: -4
          }}>♥</button>
          <button style={{
            width: 56, height: 56, borderRadius: "50%",
            background: "rgba(234,179,8,0.1)", border: "2px solid rgba(234,179,8,0.3)",
            fontSize: 22, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            color: "#eab308"
          }}>⭐</button>
        </div>
      </div>

      {/* Queue indicator */}
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        {queue.slice(0, 6).map((_, i) => (
          <div key={i} style={{
            width: i === current ? 20 : 6, height: 6, borderRadius: 3,
            background: i === current ? "#FF6B35" : i < current ? "rgba(255,107,53,0.2)" : "rgba(255,255,255,0.1)",
            transition: "all 0.3s"
          }} />
        ))}
      </div>
    </div>
  );
}

// PROJECTS SCREEN
function ProjectsScreen({ currentUser, onNotif }) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [applied, setApplied] = useState([]);

  const filtered = filter === "all" ? SEED_PROJECTS : SEED_PROJECTS.filter(p => p.track === filter);

  if (selected) {
    const p = selected;
    const isApplied = applied.includes(p.id);
    const canCreate = (currentUser?.trustScore || 0) >= 26;

    return (
      <div style={{ padding: "0 0 80px" }}>
        <div style={{
          padding: "16px 20px",
          display: "flex", alignItems: "center", gap: 12
        }}>
          <button onClick={() => setSelected(null)} style={{
            background: "none", border: "none", color: "#94a3b8", fontSize: 22, cursor: "pointer", padding: 0
          }}>←</button>
          <span style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16 }}>Project Detail</span>
        </div>

        <div style={{ padding: "0 20px" }}>
          <div style={{
            background: "linear-gradient(160deg, #0f172a, #1e293b)",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 20, marginBottom: 16
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
              <div>
                <h2 style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, letterSpacing: "-0.5px", marginBottom: 4 }}>{p.title}</h2>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ color: "#64748b", fontSize: 12 }}>by {p.creator}</span>
                  <TrustBadge tier={p.creatorTier} />
                  <span style={{
                    padding: "2px 8px", borderRadius: 6, fontSize: 11,
                    background: getStageColor(p.stage) + "22", color: getStageColor(p.stage),
                    border: `1px solid ${getStageColor(p.stage)}44`
                  }}>{p.stage}</span>
                </div>
              </div>
            </div>

            <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{p.description}</p>

            <div style={{ marginBottom: 16 }}>
              <div style={{ color: "#475569", fontSize: 11, fontWeight: 600, letterSpacing: 0.5, marginBottom: 8 }}>SKILLS NEEDED</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.skills.map(s => <SkillTag key={s} skill={s} />)}
              </div>
            </div>

            <div style={{ display: "flex", gap: 20, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div><div style={{ color: "#f1f5f9", fontWeight: 700 }}>{p.currentTeam}/{p.teamSize || "∞"}</div><div style={{ color: "#475569", fontSize: 11 }}>Team</div></div>
              <div><div style={{ color: "#f1f5f9", fontWeight: 700 }}>{p.applicants}</div><div style={{ color: "#475569", fontSize: 11 }}>Applicants</div></div>
              <div><div style={{ color: "#f1f5f9", fontWeight: 700 }}>{p.posted}</div><div style={{ color: "#475569", fontSize: 11 }}>Posted</div></div>
              <div>
                <div style={{ color: p.status === "OPEN" ? "#10b981" : "#f59e0b", fontWeight: 700 }}>{p.status}</div>
                <div style={{ color: "#475569", fontSize: 11 }}>Status</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              if (isApplied) return;
              setApplied(a => [...a, p.id]);
              onNotif(`Application sent to ${p.title}!`, "success");
            }}
            disabled={p.status !== "OPEN"}
            style={{
              width: "100%", padding: "14px", borderRadius: 12,
              background: isApplied ? "rgba(16,185,129,0.15)" :
                         p.status !== "OPEN" ? "rgba(255,255,255,0.06)" :
                         "linear-gradient(135deg, #FF6B35, #E84A1D)",
              border: isApplied ? "1px solid #10b98155" : "none",
              color: isApplied ? "#10b981" : p.status !== "OPEN" ? "#475569" : "#fff",
              fontSize: 15, fontWeight: 700, fontFamily: "'Syne', sans-serif",
              cursor: p.status === "OPEN" && !isApplied ? "pointer" : "not-allowed",
              letterSpacing: "-0.3px"
            }}
          >
            {isApplied ? "✓ Application Sent" : p.status !== "OPEN" ? "Not Accepting" : "Apply to This Project →"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "16px 16px 80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, letterSpacing: "-0.5px" }}>
          Projects
        </h2>
        <button onClick={() => onNotif("Project creation requires Builder tier (26+ trust score)", "warning")} style={{
          padding: "8px 16px", borderRadius: 8,
          background: "rgba(255,107,53,0.12)", border: "1px solid rgba(255,107,53,0.25)",
          color: "#FF6B35", fontSize: 13, fontWeight: 600, cursor: "pointer"
        }}>+ Post</button>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
        {[["all", "All"], ["early", "Early Builder"], ["startup", "Startup"]].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)} style={{
            padding: "6px 14px", borderRadius: 20, cursor: "pointer", whiteSpace: "nowrap",
            background: filter === val ? "rgba(255,107,53,0.15)" : "rgba(255,255,255,0.05)",
            border: `1.5px solid ${filter === val ? "#FF6B35" : "rgba(255,255,255,0.08)"}`,
            color: filter === val ? "#FF6B35" : "#64748b", fontSize: 13, fontWeight: 600
          }}>{label}</button>
        ))}
      </div>

      {/* Project cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(p => (
          <button key={p.id} onClick={() => setSelected(p)} style={{
            textAlign: "left", background: "linear-gradient(160deg, #0f172a, #1e293b)",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14,
            padding: "16px", cursor: "pointer", width: "100%",
            transition: "all 0.2s"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <span style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16 }}>{p.title}</span>
                <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                  <span style={{
                    padding: "1px 7px", borderRadius: 5, fontSize: 10,
                    background: getStageColor(p.stage) + "22", color: getStageColor(p.stage)
                  }}>{p.stage}</span>
                  <span style={{ color: p.status === "OPEN" ? "#10b981" : "#f59e0b", fontSize: 10, fontWeight: 700 }}>
                    ● {p.status}
                  </span>
                </div>
              </div>
              <span style={{ color: "#475569", fontSize: 11, flexShrink: 0, marginLeft: 8 }}>{p.posted}</span>
            </div>

            <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.5, marginBottom: 10,
              display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {p.description}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
              {p.skills.slice(0, 3).map(s => <SkillTag key={s} skill={s} small />)}
              {p.skills.length > 3 && <span style={{ color: "#475569", fontSize: 10, padding: "3px 6px" }}>+{p.skills.length - 3}</span>}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: "#475569", fontSize: 12 }}>by {p.creator}</div>
              <div style={{ color: "#64748b", fontSize: 12 }}>{p.applicants} applicants · {p.currentTeam}/{p.teamSize || "?"} team</div>
            </div>

            {applied.includes(p.id) && (
              <div style={{ marginTop: 8, color: "#10b981", fontSize: 12, fontWeight: 600 }}>✓ Applied</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// CHAT SCREEN
function ChatScreen({ onNotif }) {
  const [activeChat, setActiveChat] = useState(null);
  const [msg, setMsg] = useState("");
  const [chatHistory, setChatHistory] = useState({
    u2: [
      { from: "them", text: "Hey! Excited to connect. What are you working on?", time: "10:23" },
      { from: "me", text: "Working on a few ideas — really interested in your DesignOS project.", time: "10:25" },
      { from: "them", text: "That's perfect — I need a strong tech co-founder. Tell me more about your stack!", time: "10:26" },
    ],
    u5: [
      { from: "them", text: "Nice skills! Are you open to joining BuildFast as the frontend lead?", time: "9:15" },
    ]
  });

  const matches = SEED_USERS.filter(u => ["u2", "u5"].includes(u.id));

  const sendMsg = () => {
    if (!msg.trim() || !activeChat) return;
    setChatHistory(h => ({
      ...h,
      [activeChat.id]: [...(h[activeChat.id] || []), { from: "me", text: msg, time: "Now" }]
    }));
    setMsg("");
    setTimeout(() => {
      setChatHistory(h => ({
        ...h,
        [activeChat.id]: [...(h[activeChat.id] || []), {
          from: "them",
          text: ["Sounds great!", "Absolutely, let's set up a call.", "I'd love that! When are you free?"][Math.floor(Math.random() * 3)],
          time: "Now"
        }]
      }));
    }, 1200);
  };

  if (activeChat) {
    const messages = chatHistory[activeChat.id] || [];
    return (
      <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 140px)" }}>
        {/* Header */}
        <div style={{
          padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex", alignItems: "center", gap: 12
        }}>
          <button onClick={() => setActiveChat(null)} style={{ background: "none", border: "none", color: "#94a3b8", fontSize: 22, cursor: "pointer", padding: 0 }}>←</button>
          <Avatar user={activeChat} size={36} />
          <div>
            <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, fontFamily: "'Syne', sans-serif" }}>{activeChat.name}</div>
            <div style={{ color: "#10b981", fontSize: 11 }}>● Active {activeChat.lastActive}</div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "75%", padding: "10px 14px", borderRadius: m.from === "me" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                background: m.from === "me" ? "linear-gradient(135deg, #FF6B35, #E84A1D)" : "rgba(255,255,255,0.06)",
                color: "#f1f5f9", fontSize: 14, lineHeight: 1.5
              }}>
                {m.text}
                <div style={{ color: m.from === "me" ? "rgba(255,255,255,0.6)" : "#475569", fontSize: 10, marginTop: 4, textAlign: "right" }}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: 10 }}>
          <input
            value={msg} onChange={e => setMsg(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMsg()}
            placeholder="Type a message..."
            style={{
              flex: 1, padding: "10px 14px", borderRadius: 10,
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              color: "#f1f5f9", fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif"
            }}
          />
          <button onClick={sendMsg} style={{
            padding: "10px 16px", borderRadius: 10,
            background: "linear-gradient(135deg, #FF6B35, #E84A1D)",
            border: "none", color: "#fff", cursor: "pointer", fontSize: 18
          }}>→</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "16px 16px 80px" }}>
      <h2 style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, letterSpacing: "-0.5px", marginBottom: 20 }}>
        Messages
      </h2>

      {matches.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#475569" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>💬</div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>No messages yet</div>
          <div style={{ fontSize: 13 }}>Start swiping to find builders to connect with</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {matches.map(u => {
            const msgs = chatHistory[u.id] || [];
            const last = msgs[msgs.length - 1];
            return (
              <button key={u.id} onClick={() => setActiveChat(u)} style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "14px 12px", borderRadius: 12, cursor: "pointer",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                textAlign: "left", marginBottom: 6, transition: "all 0.15s"
              }}>
                <div style={{ position: "relative" }}>
                  <Avatar user={u} size={48} />
                  <div style={{
                    position: "absolute", bottom: 2, right: 2,
                    width: 10, height: 10, borderRadius: "50%",
                    background: "#10b981", border: "2px solid #060912"
                  }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, fontFamily: "'Syne', sans-serif" }}>{u.name}</span>
                    <span style={{ color: "#475569", fontSize: 11 }}>{last?.time}</span>
                  </div>
                  <div style={{ color: "#64748b", fontSize: 13, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {last ? (last.from === "me" ? "You: " : "") + last.text : "Matched — say hello!"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// PROFILE SCREEN
function ProfileScreen({ user, onNotif }) {
  const u = user || SEED_USERS[2];
  const completion = Math.min(100, 20 + (u.skills?.length || 0) * 5 + (u.bio ? 15 : 0) + (u.verified ? 30 : 0));

  return (
    <div style={{ padding: "16px 16px 100px" }}>
      {/* Cover / Avatar */}
      <div style={{
        background: "linear-gradient(135deg, rgba(255,107,53,0.2), rgba(124,58,237,0.2))",
        borderRadius: 16, padding: "24px 20px 20px",
        border: "1px solid rgba(255,255,255,0.08)", marginBottom: 16, position: "relative"
      }}>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
          <Avatar user={u} size={72} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20 }}>{u.name}</span>
              {u.verified && <span title="Verified" style={{ color: "#a78bfa" }}>✓</span>}
            </div>
            <div style={{ color: "#64748b", fontSize: 13, marginTop: 2 }}>{u.role} · {u.location}</div>
            <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
              <TrustBadge tier={u.trustTier} score={u.trustScore} />
              {u.github && <span style={{ fontSize: 11, color: "#64748b", background: "rgba(255,255,255,0.06)", padding: "2px 8px", borderRadius: 4 }}>GitHub ✓</span>}
              {u.linkedin && <span style={{ fontSize: 11, color: "#0ea5e9", background: "rgba(14,165,233,0.1)", padding: "2px 8px", borderRadius: 4 }}>LinkedIn ✓</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Trust Score Card */}
      <div style={{
        background: "linear-gradient(160deg, #0f172a, #1e293b)",
        border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 16, marginBottom: 14
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ color: "#f1f5f9", fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>Trust Score</span>
          <span style={{ color: getTierColor(u.trustTier), fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22 }}>{u.trustScore}</span>
        </div>
        <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, marginBottom: 10 }}>
          <div style={{ width: `${u.trustScore}%`, height: "100%", background: `linear-gradient(90deg, ${getTierColor(u.trustTier)}, ${getTierColor(u.trustTier)}88)`, borderRadius: 3 }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            ["Profile", 18, 20], ["Activity", 14, 30],
            ["Verification", u.github || u.linkedin ? 20 : 0, 30], ["Collaboration", 10, 20]
          ].map(([label, score, max]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#475569", fontSize: 12 }}>{label}</span>
              <span style={{ color: "#94a3b8", fontSize: 12, fontWeight: 600 }}>{score}/{max}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 8, background: "rgba(255,107,53,0.08)", border: "1px solid rgba(255,107,53,0.2)" }}>
          <span style={{ color: "#FF6B35", fontSize: 12 }}>
            {u.trustTier === "verified" || u.trustTier === "top" ? "✓ Project creation unlocked" : "🔒 Reach 26 pts to unlock project creation"}
          </span>
        </div>
      </div>

      {/* Bio */}
      {u.bio && (
        <div style={{
          background: "linear-gradient(160deg, #0f172a, #1e293b)",
          border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 16, marginBottom: 14
        }}>
          <div style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.6 }}>{u.bio}</div>
        </div>
      )}

      {/* Skills */}
      <div style={{
        background: "linear-gradient(160deg, #0f172a, #1e293b)",
        border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 16, marginBottom: 14
      }}>
        <div style={{ color: "#f1f5f9", fontWeight: 700, fontFamily: "'Syne', sans-serif", marginBottom: 10 }}>Skills</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {(u.skills || []).map(s => <SkillTag key={s} skill={s} />)}
        </div>
      </div>

      {/* Interests */}
      <div style={{
        background: "linear-gradient(160deg, #0f172a, #1e293b)",
        border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 16, marginBottom: 14
      }}>
        <div style={{ color: "#f1f5f9", fontWeight: 700, fontFamily: "'Syne', sans-serif", marginBottom: 10 }}>Building In</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {(u.interests || []).map(i => (
            <span key={i} style={{
              padding: "4px 10px", borderRadius: 6, fontSize: 12,
              background: "rgba(124,58,237,0.12)", color: "#a78bfa",
              border: "1px solid rgba(124,58,237,0.2)"
            }}>{i}</span>
          ))}
        </div>
      </div>

      {/* Edit button */}
      <button onClick={() => onNotif("Profile editing coming soon!", "info")} style={{
        width: "100%", padding: "13px", borderRadius: 12,
        background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
        color: "#94a3b8", fontSize: 14, fontWeight: 600, cursor: "pointer",
        fontFamily: "'Syne', sans-serif"
      }}>Edit Profile</button>
    </div>
  );
}

// HOME SCREEN
function HomeScreen({ currentUser, onNotif, onNavigate }) {
  const u = currentUser || { name: "You", trustScore: 35, trustTier: "builder", skills: ["React"] };

  return (
    <div style={{ padding: "16px 16px 100px" }}>
      {/* Greeting */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: "#64748b", fontSize: 13, marginBottom: 2 }}>Welcome back,</div>
        <h1 style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, letterSpacing: "-0.5px" }}>
          {u.name || "Builder"} 👋
        </h1>
      </div>

      {/* Quick stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[
          { label: "Trust", value: u.trustScore || 35, icon: "🏆" },
          { label: "Matches", value: 2, icon: "❤" },
          { label: "Projects", value: 1, icon: "🚀" }
        ].map(({ label, value, icon }) => (
          <div key={label} style={{
            background: "linear-gradient(160deg, #0f172a, #1e293b)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12, padding: "14px 12px", textAlign: "center"
          }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{icon}</div>
            <div style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20 }}>{value}</div>
            <div style={{ color: "#475569", fontSize: 11 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Trust progress */}
      <div style={{
        background: "linear-gradient(135deg, rgba(255,107,53,0.08), rgba(124,58,237,0.08))",
        border: "1px solid rgba(255,107,53,0.2)", borderRadius: 14, padding: "14px 16px", marginBottom: 20
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ color: "#f1f5f9", fontSize: 13, fontWeight: 600 }}>
            <TrustBadge tier={u.trustTier || "builder"} score={u.trustScore} />
          </span>
          <span style={{ color: "#64748b", fontSize: 12 }}>
            {u.trustScore}/100
          </span>
        </div>
        <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
          <div style={{ width: `${u.trustScore || 35}%`, height: "100%", background: "linear-gradient(90deg, #FF6B35, #7C3AED)", borderRadius: 3 }} />
        </div>
        <div style={{ color: "#64748b", fontSize: 11, marginTop: 6 }}>
          {56 - (u.trustScore || 35) > 0 ? `${56 - (u.trustScore || 35)} pts to Verified` : "You're Verified! 🎉"}
        </div>
      </div>

      {/* Suggested builders */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>Suggested Builders</span>
          <button onClick={() => onNavigate("discover")} style={{ background: "none", border: "none", color: "#FF6B35", fontSize: 13, cursor: "pointer" }}>See all →</button>
        </div>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
          {SEED_USERS.slice(0, 4).map(u => (
            <div key={u.id} style={{
              flexShrink: 0, width: 140,
              background: "linear-gradient(160deg, #0f172a, #1e293b)",
              border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "14px 12px"
            }}>
              <Avatar user={u} size={36} />
              <div style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 13, fontFamily: "'Syne', sans-serif", marginTop: 8, marginBottom: 2 }}>{u.name.split(" ")[0]}</div>
              <div style={{ color: "#475569", fontSize: 11, marginBottom: 6 }}>{u.role}</div>
              <TrustBadge tier={u.trustTier} />
            </div>
          ))}
        </div>
      </div>

      {/* Active projects */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>Hot Projects</span>
          <button onClick={() => onNavigate("projects")} style={{ background: "none", border: "none", color: "#FF6B35", fontSize: 13, cursor: "pointer" }}>See all →</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {SEED_PROJECTS.filter(p => p.status === "OPEN").slice(0, 2).map(p => (
            <div key={p.id} style={{
              background: "linear-gradient(160deg, #0f172a, #1e293b)",
              border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "14px"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, fontFamily: "'Syne', sans-serif" }}>{p.title}</span>
                <span style={{ color: "#10b981", fontSize: 11, fontWeight: 700 }}>● OPEN</span>
              </div>
              <p style={{ color: "#64748b", fontSize: 12, lineHeight: 1.5, marginBottom: 8,
                display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {p.description}
              </p>
              <div style={{ display: "flex", gap: 5 }}>
                {p.skills.slice(0, 2).map(s => <SkillTag key={s} skill={s} small />)}
                <span style={{ color: "#475569", fontSize: 10, padding: "3px 4px" }}>· {p.applicants} applicants</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("landing"); // landing | onboarding | app
  const [activeTab, setActiveTab] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);
  const [notif, setNotif] = useState(null);

  const showNotif = (msg, type = "info") => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3000);
  };

  const handleOnboardingComplete = (data) => {
    const newUser = {
      id: "me",
      name: data.name || "Builder",
      role: data.role || "Developer",
      track: data.track,
      bio: data.bio,
      skills: data.skills,
      interests: data.interests,
      avatar: (data.name || "ME").slice(0, 2).toUpperCase(),
      avatarBg: "#FF6B35",
      trustScore: 35,
      trustTier: "builder",
      verified: false,
      github: false,
      linkedin: false,
      projectsJoined: 0,
      location: "Anywhere",
      lastActive: "Just now"
    };
    setCurrentUser(newUser);
    setScreen("app");
    showNotif(`Welcome to Founder's Circle, ${data.name || "Builder"}! 🚀`, "success");
  };

  const TABS = [
    { id: "home", icon: "⌂", label: "Home" },
    { id: "discover", icon: "◎", label: "Discover" },
    { id: "projects", icon: "⬡", label: "Projects" },
    { id: "chat", icon: "✉", label: "Chat" },
    { id: "profile", icon: "◉", label: "Profile" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #060912; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        button { font-family: 'DM Sans', sans-serif; }
        @keyframes slideUp { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
      `}</style>

      <div style={{
        maxWidth: 430, margin: "0 auto", minHeight: "100vh",
        background: "#060912", position: "relative", overflow: "hidden"
      }}>
        {screen === "landing" && <LandingPage onStart={() => setScreen("onboarding")} />}
        {screen === "onboarding" && <OnboardingFlow onComplete={handleOnboardingComplete} />}

        {screen === "app" && (
          <div style={{ minHeight: "100vh", paddingBottom: 60 }}>
            {/* App header */}
            <div style={{
              padding: "16px 20px 12px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: "#060912", position: "sticky", top: 0, zIndex: 100
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 6,
                  background: "linear-gradient(135deg, #FF6B35, #7C3AED)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13
                }}>⬡</div>
                <span style={{ color: "#f1f5f9", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16, letterSpacing: "-0.3px" }}>
                  Founder's Circle
                </span>
              </div>
              <button onClick={() => showNotif("3 new notifications", "info")} style={{
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8, padding: "6px 10px", cursor: "pointer", color: "#94a3b8", fontSize: 16, position: "relative"
              }}>
                🔔
                <span style={{
                  position: "absolute", top: 4, right: 4,
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#FF6B35", border: "1.5px solid #060912"
                }} />
              </button>
            </div>

            {/* Page content */}
            <div style={{ overflowY: "auto" }}>
              {activeTab === "home" && <HomeScreen currentUser={currentUser} onNotif={showNotif} onNavigate={setActiveTab} />}
              {activeTab === "discover" && <DiscoverScreen currentUser={currentUser} onNotif={showNotif} />}
              {activeTab === "projects" && <ProjectsScreen currentUser={currentUser} onNotif={showNotif} />}
              {activeTab === "chat" && <ChatScreen onNotif={showNotif} />}
              {activeTab === "profile" && <ProfileScreen user={currentUser || SEED_USERS[2]} onNotif={showNotif} />}
            </div>

            {/* Bottom nav */}
            <div style={{
              position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
              width: "100%", maxWidth: 430,
              background: "rgba(6,9,18,0.95)", borderTop: "1px solid rgba(255,255,255,0.07)",
              backdropFilter: "blur(20px)",
              display: "flex", justifyContent: "space-around", padding: "8px 0 12px",
              zIndex: 200
            }}>
              {TABS.map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                  background: "none", border: "none", cursor: "pointer",
                  padding: "4px 12px", borderRadius: 8,
                  opacity: activeTab === t.id ? 1 : 0.4,
                  transition: "all 0.15s"
                }}>
                  <span style={{
                    fontSize: 18,
                    color: activeTab === t.id ? "#FF6B35" : "#f1f5f9",
                    transition: "all 0.15s"
                  }}>{t.icon}</span>
                  <span style={{
                    fontSize: 10, fontWeight: 600,
                    color: activeTab === t.id ? "#FF6B35" : "#475569",
                    fontFamily: "'DM Sans', sans-serif"
                  }}>{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {notif && <Notification msg={notif.msg} type={notif.type} />}
      </div>
    </>
  );
}
