import { useState } from "react";

const sections = [
  {
    id: "overview",
    emoji: "🎯",
    title: "Product Overview",
    color: "#FF6B35",
    items: [
      { label: "App Name", value: "MoonMap" },
      { label: "Tagline", value: "Build the hype. Time the launch. Ape responsibly." },
      { label: "Platform", value: "Web app (mobile-responsive)" },
      { label: "Primary User", value: "Memecoin community builders & marketing leads" },
      { label: "Core Output", value: "A shareable, step-by-step launch strategy + timeline" },
    ],
  },
  {
    id: "problem",
    emoji: "🔥",
    title: "Problem & Solution",
    color: "#9B5DE5",
    items: [
      { label: "Problem", value: "Community builders waste days copy-pasting launch plans from Discord servers and CT threads with no structure." },
      { label: "Solution", value: "A guided wizard that asks smart questions and generates a professional launch strategy in minutes — no crypto experience needed." },
      { label: "Key Insight", value: "The best memecoins aren't luck — they're engineered hype. The app surfaces that playbook for anyone." },
    ],
  },
  {
    id: "features",
    emoji: "⚙️",
    title: "Core Features (MVP)",
    color: "#00C49A",
    items: [
      { label: "Feature 1", value: "🧙 Launch Wizard — guided Q&A: coin name, theme, target chain, launch date goal, community size" },
      { label: "Feature 2", value: "📅 Auto-generated Timeline — Phase 1: Stealth, Phase 2: Soft launch, Phase 3: Volume push, Phase 4: Trending" },
      { label: "Feature 3", value: "📋 Task Checklist — daily actions for each phase (pinned tweets, AMA schedule, influencer DMs, LP add timing)" },
      { label: "Feature 4", value: "📤 Export & Share — copy-paste to Notion, download PDF, or share a public link" },
      { label: "Feature 5", value: "🔁 Remix Plans — duplicate and modify past plans for new launches" },
    ],
  },
  {
    id: "userflow",
    emoji: "🗺️",
    title: "User Flow",
    color: "#F7B731",
    items: [
      { label: "Step 1", value: "Land on homepage → click 'Build My Plan'" },
      { label: "Step 2", value: "Answer 5–7 wizard questions (name, chain, budget, timeline, community size)" },
      { label: "Step 3", value: "AI generates personalized launch plan with phases + daily tasks" },
      { label: "Step 4", value: "User reviews, edits inline, marks tasks complete" },
      { label: "Step 5", value: "Export or share plan with team" },
    ],
  },
  {
    id: "screens",
    emoji: "📱",
    title: "Key Screens",
    color: "#EF476F",
    items: [
      { label: "Home / Landing", value: "Hero with CTA, sample plan preview, social proof ('1,200 plans created')" },
      { label: "Wizard", value: "Full-screen step-by-step form, progress bar, fun copy & emoji-heavy UI" },
      { label: "Plan View", value: "Timeline with collapsible phases, checkbox task list, edit-in-place fields" },
      { label: "Dashboard", value: "List of saved plans, status tags (Draft / Active / Launched), quick actions" },
      { label: "Share Page", value: "Public read-only view of a plan — shareable link, no login required to view" },
    ],
  },
  {
    id: "tech",
    emoji: "🛠️",
    title: "Tech Stack (Recommended)",
    color: "#118AB2",
    items: [
      { label: "Frontend", value: "Next.js + Tailwind CSS" },
      { label: "Backend / AI", value: "Claude API (plan generation), Node.js" },
      { label: "Auth", value: "Clerk or NextAuth (email + wallet connect)" },
      { label: "Database", value: "Supabase (plans, users)" },
      { label: "Export", value: "react-pdf for PDF export, short.io for shareable links" },
    ],
  },
  {
    id: "mvp",
    emoji: "🚀",
    title: "MVP Scope & Timeline",
    color: "#FF6B35",
    items: [
      { label: "Week 1–2", value: "Wizard UI + static plan template output" },
      { label: "Week 3", value: "AI plan generation via Claude API" },
      { label: "Week 4", value: "Save / edit / export functionality" },
      { label: "Week 5", value: "Auth + dashboard + shareable links" },
      { label: "Week 6", value: "Polish, QA, soft launch to community" },
    ],
  },
  {
    id: "success",
    emoji: "📈",
    title: "Success Metrics",
    color: "#9B5DE5",
    items: [
      { label: "Activation", value: "User completes wizard and views a generated plan" },
      { label: "Engagement", value: "% of plans with ≥1 task marked complete" },
      { label: "Retention", value: "Users who create a 2nd plan within 30 days" },
      { label: "Virality", value: "Shared plan links clicked (K-factor)" },
      { label: "Goal (Month 1)", value: "500 plans created, 30% share rate" },
    ],
  },
];

export default function MemeSpec() {
  const [activeSection, setActiveSection] = useState("overview");
  const [checked, setChecked] = useState({});

  const current = sections.find((s) => s.id === activeSection);

  const toggle = (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div style={{
      fontFamily: "'Courier New', monospace",
      background: "#0D0D0D",
      minHeight: "100vh",
      color: "#F0F0F0",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "2px solid #222",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: "#111",
      }}>
        <span style={{ fontSize: 28 }}>🌕</span>
        <div>
          <div style={{ fontSize: 18, fontWeight: "bold", letterSpacing: 2, color: "#fff" }}>MOONMAP</div>
          <div style={{ fontSize: 11, color: "#666", letterSpacing: 1 }}>DESIGN SPECIFICATION v1.0</div>
        </div>
        <div style={{ marginLeft: "auto", fontSize: 11, color: "#444", letterSpacing: 1 }}>
          MEMECOIN LAUNCH PLANNER APP
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        {/* Sidebar */}
        <div style={{
          width: 200,
          background: "#111",
          borderRight: "2px solid #1a1a1a",
          padding: "16px 0",
          flexShrink: 0,
        }}>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                padding: "10px 18px",
                background: activeSection === s.id ? "#1a1a1a" : "transparent",
                border: "none",
                borderLeft: activeSection === s.id ? `3px solid ${s.color}` : "3px solid transparent",
                color: activeSection === s.id ? "#fff" : "#555",
                cursor: "pointer",
                textAlign: "left",
                fontSize: 12,
                letterSpacing: 0.5,
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: 14 }}>{s.emoji}</span>
              <span>{s.title}</span>
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: "32px 40px", overflowY: "auto" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 32,
            borderBottom: `2px solid ${current.color}22`,
            paddingBottom: 16,
          }}>
            <span style={{ fontSize: 32 }}>{current.emoji}</span>
            <div>
              <h2 style={{ margin: 0, fontSize: 22, letterSpacing: 2, color: current.color, fontWeight: "bold" }}>
                {current.title.toUpperCase()}
              </h2>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {current.items.map((item, i) => {
              const key = `${activeSection}-${i}`;
              const isCheckable = ["features", "userflow", "mvp"].includes(activeSection);
              return (
                <div
                  key={i}
                  onClick={() => isCheckable && toggle(key)}
                  style={{
                    background: "#141414",
                    border: `1px solid ${checked[key] ? current.color + "55" : "#222"}`,
                    borderRadius: 6,
                    padding: "16px 20px",
                    display: "flex",
                    gap: 16,
                    cursor: isCheckable ? "pointer" : "default",
                    opacity: checked[key] ? 0.6 : 1,
                    transition: "all 0.2s",
                  }}
                >
                  {isCheckable && (
                    <div style={{
                      width: 18,
                      height: 18,
                      border: `2px solid ${checked[key] ? current.color : "#444"}`,
                      borderRadius: 3,
                      background: checked[key] ? current.color : "transparent",
                      flexShrink: 0,
                      marginTop: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      color: "#000",
                      fontWeight: "bold",
                      transition: "all 0.15s",
                    }}>
                      {checked[key] ? "✓" : ""}
                    </div>
                  )}
                  <div>
                    <div style={{
                      fontSize: 10,
                      letterSpacing: 2,
                      color: current.color,
                      marginBottom: 5,
                      fontWeight: "bold",
                    }}>
                      {item.label.toUpperCase()}
                    </div>
                    <div style={{ fontSize: 14, color: "#ccc", lineHeight: 1.6 }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {isCheckable(activeSection) && (
            <div style={{ marginTop: 20, fontSize: 11, color: "#444", letterSpacing: 1 }}>
              ↑ CLICK ITEMS TO TRACK PROGRESS
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function isCheckable(id) {
  return ["features", "userflow", "mvp"].includes(id);
}
