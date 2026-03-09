import { useState } from "react";

// ─── Design Tokens ───────────────────────────────────────────────────
const C = {
  bg: "#F7F5F0",
  bgWarm: "#FDFCFA",
  surface: "#FFFFFF",
  card: "#FFFFFF",
  border: "#E8E4DC",
  borderLight: "#F0EDE6",
  accent: "#1A6B45",
  accentLight: "#E8F5EE",
  accentMid: "#C5E8D4",
  accentBright: "#22C55E",
  warn: "#DC4A2D",
  warnLight: "#FEF0ED",
  gold: "#D97706",
  goldLight: "#FEF3C7",
  blue: "#2563EB",
  blueLight: "#EFF6FF",
  coral: "#F97316",
  coralLight: "#FFF7ED",
  text: "#1C1917",
  textMed: "#44403C",
  textSoft: "#78716C",
  textMuted: "#A8A29E",
  shadow: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
  shadowMd: "0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
  shadowLg: "0 20px 40px rgba(0,0,0,0.1), 0 8px 16px rgba(0,0,0,0.06)",
};

const CATEGORIES = [
  { name: "Food", icon: "🍜", color: "#DC4A2D", light: "#FEF0ED", budget: 6000 },
  { name: "Transport", icon: "🚌", color: "#2563EB", light: "#EFF6FF", budget: 3000 },
  { name: "Shopping", icon: "🛍️", color: "#D97706", light: "#FEF3C7", budget: 5000 },
  { name: "Health", icon: "💊", color: "#1A6B45", light: "#E8F5EE", budget: 2000 },
  { name: "Entertainment", icon: "🎬", color: "#7C3AED", light: "#F5F3FF", budget: 2500 },
  { name: "Rent", icon: "🏠", color: "#F97316", light: "#FFF7ED", budget: 15000 },
  { name: "Utilities", icon: "⚡", color: "#0891B2", light: "#ECFEFF", budget: 2000 },
  { name: "Other", icon: "📦", color: "#78716C", light: "#F5F5F4", budget: 3000 },
];

const INITIAL_EXPENSES = [
  { id: 1, category: "Food", desc: "Swiggy order", amount: 420, date: "2024-03-09", icon: "🍜" },
  { id: 2, category: "Transport", desc: "Ola ride", amount: 180, date: "2024-03-09", icon: "🚌" },
  { id: 3, category: "Shopping", desc: "Amazon delivery", amount: 1299, date: "2024-03-08", icon: "🛍️" },
  { id: 4, category: "Food", desc: "Chai + breakfast", amount: 85, date: "2024-03-08", icon: "🍜" },
  { id: 5, category: "Entertainment", desc: "Netflix subscription", amount: 649, date: "2024-03-07", icon: "🎬" },
  { id: 6, category: "Health", desc: "Pharmacy", amount: 340, date: "2024-03-07", icon: "💊" },
  { id: 7, category: "Transport", desc: "Metro card recharge", amount: 500, date: "2024-03-06", icon: "🚌" },
  { id: 8, category: "Food", desc: "Lunch with team", amount: 780, date: "2024-03-06", icon: "🍜" },
  { id: 9, category: "Shopping", desc: "New headphones", amount: 2499, date: "2024-03-05", icon: "🛍️" },
  { id: 10, category: "Utilities", desc: "Electricity bill", amount: 1200, date: "2024-03-04", icon: "⚡" },
];

const INITIAL_GOALS = [
  { id: 1, name: "Emergency Fund", target: 50000, saved: 18500, icon: "🛡️", color: "#1A6B45", light: "#E8F5EE", deadline: "2024-08-01" },
  { id: 2, name: "Goa Trip", target: 25000, saved: 8200, icon: "✈️", color: "#2563EB", light: "#EFF6FF", deadline: "2024-06-01" },
  { id: 3, name: "New Laptop", target: 80000, saved: 22000, icon: "💻", color: "#D97706", light: "#FEF3C7", deadline: "2024-12-01" },
];

// ─── Micro Components ────────────────────────────────────────────────
const ProgressBar = ({ pct, color = "#1A6B45", height = 8 }) => (
  <div style={{ background: C.border, borderRadius: 99, height, overflow: "hidden" }}>
    <div style={{ width: `${Math.min(pct, 100)}%`, height: "100%", borderRadius: 99, background: pct > 90 ? C.warn : color, transition: "width 0.9s cubic-bezier(.22,1,.36,1)" }} />
  </div>
);

const Pill = ({ children, color = "#1A6B45", bg = "#E8F5EE" }) => (
  <span style={{ background: bg, color, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99, letterSpacing: "0.03em", display: "inline-block" }}>{children}</span>
);

const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{ background: C.surface, borderRadius: 20, padding: 20, boxShadow: C.shadow, border: `1px solid ${C.border}`, cursor: onClick ? "pointer" : "default", transition: "all 0.2s", ...style }}
    onMouseEnter={e => onClick && Object.assign(e.currentTarget.style, { boxShadow: C.shadowMd, transform: "translateY(-2px)" })}
    onMouseLeave={e => onClick && Object.assign(e.currentTarget.style, { boxShadow: C.shadow, transform: "translateY(0)" })}
  >{children}</div>
);

const Btn = ({ children, onClick, variant = "primary", style = {} }) => (
  <button onClick={onClick} style={{
    background: variant === "primary" ? C.accent : variant === "light" ? C.accentLight : C.surface,
    color: variant === "primary" ? "#fff" : variant === "light" ? C.accent : C.textMed,
    border: variant === "outline" ? `1.5px solid ${C.border}` : "none",
    borderRadius: 14, padding: "13px 22px", fontWeight: 700, fontSize: 14,
    cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif",
    transition: "all 0.15s", letterSpacing: "0.01em",
    boxShadow: variant === "primary" ? "0 2px 8px rgba(26,107,69,0.3)" : "none", ...style,
  }}
    onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
    onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
  >{children}</button>
);

const FloInput = ({ label, value, onChange, placeholder, type = "text", prefix }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <div style={{ color: C.textSoft, fontSize: 12, fontWeight: 700, marginBottom: 6, letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</div>}
    <div style={{ position: "relative" }}>
      {prefix && <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.textMuted, fontWeight: 600 }}>{prefix}</span>}
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} type={type}
        style={{ width: "100%", background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: prefix ? "12px 14px 12px 34px" : "12px 14px", color: C.text, fontSize: 15, fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", boxSizing: "border-box", transition: "border-color 0.15s" }}
        onFocus={e => e.target.style.borderColor = C.accent}
        onBlur={e => e.target.style.borderColor = C.border}
      />
    </div>
  </div>
);

// ─── Onboarding ──────────────────────────────────────────────────────
const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [income, setIncome] = useState("");
  const [budgetStyle, setBudgetStyle] = useState("50-30-20");
  const [goalName, setGoalName] = useState("");
  const [goalAmount, setGoalAmount] = useState("");

  const steps = [
    {
      emoji: "👋", title: "Welcome to flo", subtitle: "Your personal money coach. Set up in 3 minutes.",
      content: (
        <div>
          <FloInput label="What's your name?" value={name} onChange={setName} placeholder="Your first name" />
          <div style={{ background: C.accentLight, borderRadius: 12, padding: "12px 14px" }}>
            <span style={{ color: C.accent, fontSize: 13, fontWeight: 600 }}>✨ We personalize everything for you</span>
          </div>
        </div>
      ),
      canNext: name.length > 1,
    },
    {
      emoji: "💰", title: `Hi ${name || "there"}!`, subtitle: "What's your monthly take-home income?",
      content: (
        <div>
          <FloInput label="Monthly income" value={income} onChange={setIncome} placeholder="65,000" type="number" prefix="₹" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {["30000", "50000", "80000"].map(amt => (
              <div key={amt} onClick={() => setIncome(amt)} style={{ background: income === amt ? C.accentLight : C.bg, border: `1.5px solid ${income === amt ? C.accent : C.border}`, borderRadius: 10, padding: "8px 0", textAlign: "center", cursor: "pointer", color: income === amt ? C.accent : C.textSoft, fontSize: 13, fontWeight: 700, transition: "all 0.15s" }}>₹{Number(amt).toLocaleString()}</div>
            ))}
          </div>
        </div>
      ),
      canNext: Number(income) > 0,
    },
    {
      emoji: "🎯", title: "Budget style", subtitle: "How do you want to split your money?",
      content: (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { id: "50-30-20", label: "50/30/20 Rule", desc: "Needs · Wants · Savings", icon: "⚖️", rec: true },
            { id: "custom", label: "Custom Budget", desc: "Set your own limits", icon: "🎛️" },
            { id: "zero", label: "Zero-Based", desc: "Every rupee has a job", icon: "🔩" },
          ].map(opt => (
            <div key={opt.id} onClick={() => setBudgetStyle(opt.id)} style={{ background: budgetStyle === opt.id ? C.accentLight : C.bg, border: `1.5px solid ${budgetStyle === opt.id ? C.accent : C.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "all 0.15s" }}>
              <span style={{ fontSize: 22 }}>{opt.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: C.text, fontWeight: 700, fontSize: 14 }}>{opt.label}</span>
                  {opt.rec && <Pill color={C.accent} bg={C.accentMid}>Recommended</Pill>}
                </div>
                <div style={{ color: C.textSoft, fontSize: 12, marginTop: 2 }}>{opt.desc}</div>
              </div>
              <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${budgetStyle === opt.id ? C.accent : C.border}`, background: budgetStyle === opt.id ? C.accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {budgetStyle === opt.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff" }} />}
              </div>
            </div>
          ))}
        </div>
      ),
      canNext: true,
    },
    {
      emoji: "🏆", title: "First savings goal", subtitle: "What are you working towards?",
      content: (
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
            {[["Emergency Fund","🛡️"],["Vacation","✈️"],["New Phone","📱"],["Wedding","💍"],["Car","🚗"],["Home","🏠"]].map(([g, ico]) => (
              <div key={g} onClick={() => setGoalName(g)} style={{ background: goalName === g ? C.accentLight : C.bg, border: `1.5px solid ${goalName === g ? C.accent : C.border}`, borderRadius: 99, padding: "7px 14px", cursor: "pointer", color: goalName === g ? C.accent : C.textSoft, fontSize: 13, fontWeight: 600, transition: "all 0.15s" }}>{ico} {g}</div>
            ))}
          </div>
          <FloInput label="Or type your own" value={goalName} onChange={setGoalName} placeholder="My goal..." />
          <FloInput label="Target amount" value={goalAmount} onChange={setGoalAmount} placeholder="25,000" type="number" prefix="₹" />
        </div>
      ),
      canNext: goalName.length > 0 && Number(goalAmount) > 0,
    },
  ];

  const cur = steps[step];
  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ position: "fixed", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, #C5E8D430 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ width: 56, height: 56, borderRadius: 18, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 12px", boxShadow: "0 4px 16px rgba(26,107,69,0.3)" }}>🌿</div>
        <div style={{ color: C.accent, fontWeight: 900, fontSize: 24, letterSpacing: "-0.03em" }}>flo</div>
        <div style={{ color: C.textMuted, fontSize: 12, marginTop: 2 }}>money, made simple</div>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 32 }}>
        {steps.map((_, i) => <div key={i} style={{ width: i === step ? 28 : 8, height: 8, borderRadius: 99, background: i <= step ? C.accent : C.border, transition: "all 0.3s cubic-bezier(.22,1,.36,1)" }} />)}
      </div>
      <div style={{ width: "100%", maxWidth: 400, background: C.surface, borderRadius: 24, padding: 28, boxShadow: C.shadowLg, border: `1px solid ${C.border}` }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>{cur.emoji}</div>
          <h2 style={{ color: C.text, fontSize: 24, fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.03em" }}>{cur.title}</h2>
          <p style={{ color: C.textSoft, fontSize: 14, margin: 0 }}>{cur.subtitle}</p>
        </div>
        {cur.content}
        <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
          {step > 0 && <Btn variant="outline" onClick={() => setStep(s => s - 1)} style={{ flex: 1 }}>← Back</Btn>}
          <Btn onClick={() => step < steps.length - 1 ? setStep(s => s + 1) : onComplete({ name, income: Number(income), budgetStyle, goalName, goalAmount: Number(goalAmount) })}
            style={{ flex: 2, opacity: cur.canNext ? 1 : 0.35, pointerEvents: cur.canNext ? "all" : "none" }}>
            {step < steps.length - 1 ? "Continue →" : "Launch flo 🚀"}
          </Btn>
        </div>
      </div>
    </div>
  );
};

// ─── Add Expense Modal ────────────────────────────────────────────────
const AddExpenseModal = ({ onAdd, onClose }) => {
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("Food");
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(28,25,23,0.4)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: C.surface, borderRadius: "28px 28px 0 0", padding: "8px 24px 40px", width: "100%", maxWidth: 480, boxShadow: C.shadowLg, animation: "slideUp 0.35s cubic-bezier(.22,1,.36,1)" }}>
        <div style={{ width: 36, height: 4, background: C.border, borderRadius: 99, margin: "16px auto 24px" }} />
        <h3 style={{ color: C.text, fontSize: 20, fontWeight: 800, margin: "0 0 20px" }}>Log Expense</h3>
        <FloInput label="Amount" value={amount} onChange={setAmount} placeholder="0" type="number" prefix="₹" />
        <FloInput label="What did you spend on?" value={desc} onChange={setDesc} placeholder="Coffee, groceries, metro..." />
        <div style={{ marginBottom: 20 }}>
          <div style={{ color: C.textSoft, fontSize: 12, fontWeight: 700, marginBottom: 10, letterSpacing: "0.05em", textTransform: "uppercase" }}>Category</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CATEGORIES.map(c => (
              <div key={c.name} onClick={() => setCategory(c.name)} style={{ background: category === c.name ? c.light : C.bg, border: `1.5px solid ${category === c.name ? c.color : C.border}`, borderRadius: 99, padding: "6px 12px", cursor: "pointer", color: category === c.name ? c.color : C.textSoft, fontSize: 13, fontWeight: 600, transition: "all 0.15s" }}>{c.icon} {c.name}</div>
            ))}
          </div>
        </div>
        <Btn onClick={() => { if (amount && desc) { onAdd({ id: Date.now(), category, desc, amount: Number(amount), date: new Date().toISOString().split("T")[0], icon: CATEGORIES.find(c => c.name === category)?.icon || "📦" }); onClose(); } }} style={{ width: "100%", opacity: amount && desc ? 1 : 0.4 }}>Add Expense</Btn>
      </div>
    </div>
  );
};

// ─── Add Goal Modal ───────────────────────────────────────────────────
const AddGoalModal = ({ onAdd, onClose }) => {
  const [name, setName] = useState(""); const [target, setTarget] = useState(""); const [deadline, setDeadline] = useState(""); const [icon, setIcon] = useState("🏠");
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(28,25,23,0.4)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: C.surface, borderRadius: "28px 28px 0 0", padding: "8px 24px 40px", width: "100%", maxWidth: 480, boxShadow: C.shadowLg, animation: "slideUp 0.35s cubic-bezier(.22,1,.36,1)" }}>
        <div style={{ width: 36, height: 4, background: C.border, borderRadius: 99, margin: "16px auto 24px" }} />
        <h3 style={{ color: C.text, fontSize: 20, fontWeight: 800, margin: "0 0 20px" }}>New Goal</h3>
        <div style={{ marginBottom: 16 }}>
          <div style={{ color: C.textSoft, fontSize: 12, fontWeight: 700, marginBottom: 10, letterSpacing: "0.05em", textTransform: "uppercase" }}>Pick an icon</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["🏠","✈️","💻","🚗","💍","🛡️","📱","🎓"].map(i => <div key={i} onClick={() => setIcon(i)} style={{ fontSize: 22, cursor: "pointer", background: icon === i ? C.accentLight : C.bg, border: `1.5px solid ${icon === i ? C.accent : C.border}`, borderRadius: 10, padding: "6px 10px", transition: "all 0.15s" }}>{i}</div>)}
          </div>
        </div>
        <FloInput label="Goal name" value={name} onChange={setName} placeholder="Emergency fund, dream vacation..." />
        <FloInput label="Target amount" value={target} onChange={setTarget} placeholder="50,000" type="number" prefix="₹" />
        <FloInput label="Deadline (optional)" value={deadline} onChange={setDeadline} type="date" />
        <Btn onClick={() => { if (name && target) { const cols = [{color:"#1A6B45",light:"#E8F5EE"},{color:"#2563EB",light:"#EFF6FF"},{color:"#D97706",light:"#FEF3C7"}]; const col = cols[Math.floor(Math.random()*cols.length)]; onAdd({ id: Date.now(), name, target: Number(target), saved: 0, icon, ...col, deadline }); onClose(); }}} style={{ width: "100%", opacity: name && target ? 1 : 0.4 }}>Create Goal</Btn>
      </div>
    </div>
  );
};

// ─── Dashboard ────────────────────────────────────────────────────────
const Dashboard = ({ user, expenses, goals }) => {
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = user.income - totalSpent;
  const savingsRate = Math.max(0, Math.round((remaining / user.income) * 100));
  const topCats = CATEGORIES.map(c => ({ ...c, spent: expenses.filter(e => e.category === c.name).reduce((s, e) => s + e.amount, 0) })).sort((a, b) => b.spent - a.spent).slice(0, 3).filter(c => c.spent > 0);

  return (
    <div style={{ paddingBottom: 32 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.accent} 0%, #0F4D31 100%)`, padding: "28px 20px 44px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Good morning, {user.name} 👋</div>
        <div style={{ color: "#fff", fontSize: 28, fontWeight: 900, letterSpacing: "-0.03em", marginBottom: 20 }}>March 2024</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { label: "Income", value: `₹${user.income.toLocaleString()}`, sub: "this month" },
            { label: "Spent", value: `₹${totalSpent.toLocaleString()}`, sub: `${Math.round((totalSpent/user.income)*100)}% of income` },
            { label: "Remaining", value: `₹${remaining.toLocaleString()}`, sub: "available" },
            { label: "Savings Rate", value: `${savingsRate}%`, sub: savingsRate > 20 ? "on track 🎉" : "needs work" },
          ].map(item => (
            <div key={item.label} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 16, padding: "14px 16px", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
              <div style={{ color: "#fff", fontSize: 20, fontWeight: 900, letterSpacing: "-0.02em" }}>{item.value}</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 11, marginTop: 2 }}>{item.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 16px 0", display: "flex", flexDirection: "column", gap: 14, marginTop: -4 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ color: C.text, fontWeight: 800, fontSize: 16 }}>Budget Health</div>
            <Pill color={savingsRate > 20 ? C.accent : C.warn} bg={savingsRate > 20 ? C.accentLight : C.warnLight}>{savingsRate > 20 ? "✓ Healthy" : "⚠ Watch out"}</Pill>
          </div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ color: C.textSoft, fontSize: 13 }}>Monthly spend</span>
              <span style={{ color: C.textMed, fontSize: 13, fontWeight: 700 }}>₹{totalSpent.toLocaleString()} / ₹{user.income.toLocaleString()}</span>
            </div>
            <ProgressBar pct={(totalSpent / user.income) * 100} color={totalSpent > user.income * 0.8 ? C.warn : C.blue} height={10} />
          </div>
          <div style={{ background: remaining > 0 ? C.accentLight : C.warnLight, borderRadius: 10, padding: "10px 12px", marginTop: 10 }}>
            <span style={{ color: remaining > 0 ? C.accent : C.warn, fontSize: 13, fontWeight: 600 }}>
              {remaining > 0 ? `✅ ₹${remaining.toLocaleString()} left for the rest of the month` : `⚠️ Overspent by ₹${Math.abs(remaining).toLocaleString()}`}
            </span>
          </div>
        </Card>

        {topCats.length > 0 && (
          <Card>
            <div style={{ color: C.text, fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Top Spending</div>
            {topCats.map(cat => (
              <div key={cat.name} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: cat.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{cat.icon}</div>
                    <span style={{ color: C.textMed, fontSize: 14, fontWeight: 600 }}>{cat.name}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ color: C.text, fontSize: 14, fontWeight: 800 }}>₹{cat.spent.toLocaleString()}</span>
                    {cat.spent > cat.budget && <Pill color={C.warn} bg={C.warnLight}>Over</Pill>}
                  </div>
                </div>
                <ProgressBar pct={(cat.spent / cat.budget) * 100} color={cat.color} height={6} />
                <div style={{ color: C.textMuted, fontSize: 11, marginTop: 4 }}>Budget: ₹{cat.budget.toLocaleString()}</div>
              </div>
            ))}
          </Card>
        )}

        <Card>
          <div style={{ color: C.text, fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Goals Snapshot</div>
          {goals.slice(0, 2).map((g, i) => (
            <div key={g.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: i < 1 ? 14 : 0, paddingBottom: i < 1 ? 14 : 0, borderBottom: i < 1 ? `1px solid ${C.borderLight}` : "none" }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: g.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{g.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ color: C.textMed, fontSize: 14, fontWeight: 700 }}>{g.name}</span>
                  <span style={{ color: g.color, fontSize: 14, fontWeight: 800 }}>{Math.round((g.saved / g.target) * 100)}%</span>
                </div>
                <ProgressBar pct={(g.saved / g.target) * 100} color={g.color} height={6} />
                <div style={{ color: C.textMuted, fontSize: 11, marginTop: 4 }}>₹{g.saved.toLocaleString()} of ₹{g.target.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </Card>

        <div style={{ background: "linear-gradient(135deg, #E8F5EE 0%, #EFF6FF 100%)", borderRadius: 20, padding: 20, border: `1px solid ${C.accentMid}` }}>
          <div style={{ color: C.accent, fontSize: 12, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>💡 Smart Insight</div>
          <div style={{ color: C.textMed, fontSize: 15, fontWeight: 600, lineHeight: 1.6 }}>
            You've spent ₹{expenses.filter(e => e.category === "Food").reduce((s, e) => s + e.amount, 0).toLocaleString()} on food this month. Skipping 3 deliveries = ₹900 saved — closer to your {goals[0]?.name}!
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Expenses ─────────────────────────────────────────────────────────
const Expenses = ({ expenses, onAdd }) => {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("All");
  const grouped = expenses.reduce((acc, e) => { if (filter !== "All" && e.category !== filter) return acc; if (!acc[e.date]) acc[e.date] = []; acc[e.date].push(e); return acc; }, {});

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "20px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <div style={{ color: C.text, fontSize: 22, fontWeight: 900, letterSpacing: "-0.03em" }}>Expenses</div>
          <div style={{ color: C.textSoft, fontSize: 13, marginTop: 2 }}>₹{expenses.reduce((s, e) => s + e.amount, 0).toLocaleString()} this month</div>
        </div>
        <Btn onClick={() => setShowModal(true)} style={{ padding: "10px 18px", fontSize: 13 }}>+ Add</Btn>
      </div>
      <div style={{ overflowX: "auto", padding: "0 16px 16px", display: "flex", gap: 8, scrollbarWidth: "none" }}>
        {["All", ...CATEGORIES.map(c => c.name)].map(cat => (
          <div key={cat} onClick={() => setFilter(cat)} style={{ background: filter === cat ? C.accent : C.surface, color: filter === cat ? "#fff" : C.textSoft, border: `1.5px solid ${filter === cat ? C.accent : C.border}`, borderRadius: 99, padding: "7px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", transition: "all 0.15s", flexShrink: 0, boxShadow: filter === cat ? "0 2px 8px rgba(26,107,69,0.2)" : C.shadow }}>{cat}</div>
        ))}
      </div>
      <div style={{ padding: "0 16px" }}>
        {Object.entries(grouped).sort(([a], [b]) => b.localeCompare(a)).map(([date, items]) => (
          <div key={date} style={{ marginBottom: 20 }}>
            <div style={{ color: C.textMuted, fontSize: 11, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
              {new Date(date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })}
            </div>
            <div style={{ background: C.surface, borderRadius: 18, overflow: "hidden", boxShadow: C.shadow, border: `1px solid ${C.border}` }}>
              {items.map((e, i) => {
                const cat = CATEGORIES.find(c => c.name === e.category);
                return (
                  <div key={e.id} style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, borderBottom: i < items.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: cat?.light || C.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{e.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: C.text, fontWeight: 600, fontSize: 14 }}>{e.desc}</div>
                      <div style={{ color: C.textMuted, fontSize: 12, marginTop: 1 }}>{e.category}</div>
                    </div>
                    <div style={{ color: C.warn, fontWeight: 800, fontSize: 15 }}>-₹{e.amount.toLocaleString()}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {showModal && <AddExpenseModal onAdd={e => { onAdd(e); setShowModal(false); }} onClose={() => setShowModal(false)} />}
    </div>
  );
};

// ─── Budget ───────────────────────────────────────────────────────────
const Budget = ({ expenses, income }) => {
  const totalBudget = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  return (
    <div style={{ padding: "20px 16px 100px" }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: C.text, fontSize: 22, fontWeight: 900, letterSpacing: "-0.03em" }}>Budget</div>
        <div style={{ color: C.textSoft, fontSize: 13, marginTop: 2 }}>50/30/20 split active</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
        {[{label:"Budgeted",value:`₹${totalBudget.toLocaleString()}`,color:C.blue,bg:C.blueLight},{label:"Spent",value:`₹${totalSpent.toLocaleString()}`,color:C.warn,bg:C.warnLight},{label:"Left",value:`₹${(totalBudget-totalSpent).toLocaleString()}`,color:C.accent,bg:C.accentLight}].map(item => (
          <div key={item.label} style={{ background: item.bg, borderRadius: 16, padding: "14px 12px", textAlign: "center", border: `1px solid ${C.border}` }}>
            <div style={{ color: item.color, fontSize: 17, fontWeight: 900 }}>{item.value}</div>
            <div style={{ color: C.textMuted, fontSize: 11, marginTop: 3, fontWeight: 600 }}>{item.label}</div>
          </div>
        ))}
      </div>
      {CATEGORIES.map(cat => {
        const spent = expenses.filter(e => e.category === cat.name).reduce((s, e) => s + e.amount, 0);
        const pct = Math.round((spent / cat.budget) * 100);
        const over = spent > cat.budget;
        return (
          <Card key={cat.name} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 42, height: 42, borderRadius: 13, background: cat.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{cat.icon}</div>
                <div>
                  <div style={{ color: C.text, fontWeight: 700, fontSize: 15 }}>{cat.name}</div>
                  <div style={{ color: C.textMuted, fontSize: 12 }}>₹{cat.budget.toLocaleString()} budget</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: over ? C.warn : C.text, fontWeight: 900, fontSize: 16 }}>₹{spent.toLocaleString()}</div>
                {over ? <Pill color={C.warn} bg={C.warnLight}>+₹{(spent-cat.budget).toLocaleString()} over</Pill> : <div style={{ color: C.textMuted, fontSize: 12 }}>{pct}% used</div>}
              </div>
            </div>
            <ProgressBar pct={pct} color={cat.color} height={8} />
            {pct > 80 && !over && <div style={{ color: C.gold, fontSize: 12, marginTop: 8, fontWeight: 600 }}>⚠️ {100-pct}% remaining — slow down</div>}
          </Card>
        );
      })}
    </div>
  );
};

// ─── Goals ────────────────────────────────────────────────────────────
const Goals = ({ goals, onAdd, onContribute }) => {
  const [showModal, setShowModal] = useState(false);
  const [contributing, setContributing] = useState(null);
  const [contribAmount, setContribAmount] = useState("");
  return (
    <div style={{ padding: "20px 16px 100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ color: C.text, fontSize: 22, fontWeight: 900, letterSpacing: "-0.03em" }}>Goals</div>
          <div style={{ color: C.textSoft, fontSize: 13, marginTop: 2 }}>{goals.length} active goals</div>
        </div>
        <Btn onClick={() => setShowModal(true)} style={{ padding: "10px 18px", fontSize: 13 }}>+ Goal</Btn>
      </div>
      {goals.map(g => {
        const pct = Math.round((g.saved / g.target) * 100);
        const rem = g.target - g.saved;
        const mLeft = g.deadline ? Math.max(1, Math.ceil((new Date(g.deadline) - new Date()) / (1000*60*60*24*30))) : null;
        const mNeeded = mLeft ? Math.ceil(rem / mLeft) : null;
        return (
          <Card key={g.id} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, background: g.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{g.icon}</div>
                <div>
                  <div style={{ color: C.text, fontWeight: 800, fontSize: 16 }}>{g.name}</div>
                  {g.deadline && <div style={{ color: C.textMuted, fontSize: 12, marginTop: 2 }}>Due {new Date(g.deadline).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</div>}
                </div>
              </div>
              <div style={{ background: g.light, borderRadius: 12, padding: "6px 12px", textAlign: "center" }}>
                <div style={{ color: g.color, fontSize: 22, fontWeight: 900, lineHeight: 1 }}>{pct}%</div>
                <div style={{ color: C.textMuted, fontSize: 10, fontWeight: 600 }}>done</div>
              </div>
            </div>
            <div style={{ background: C.bg, borderRadius: 99, height: 12, overflow: "hidden", marginBottom: 12 }}>
              <div style={{ width: `${pct}%`, height: "100%", borderRadius: 99, background: `linear-gradient(90deg, ${g.color}99, ${g.color})`, transition: "width 0.9s cubic-bezier(.22,1,.36,1)" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div><div style={{ color: g.color, fontSize: 17, fontWeight: 900 }}>₹{g.saved.toLocaleString()}</div><div style={{ color: C.textMuted, fontSize: 11 }}>saved</div></div>
              <div style={{ textAlign: "right" }}><div style={{ color: C.textMed, fontSize: 17, fontWeight: 900 }}>₹{g.target.toLocaleString()}</div><div style={{ color: C.textMuted, fontSize: 11 }}>target</div></div>
            </div>
            {mNeeded && <div style={{ background: g.light, borderRadius: 12, padding: "10px 14px", marginBottom: 14 }}><span style={{ color: g.color, fontSize: 13, fontWeight: 700 }}>Save ₹{mNeeded.toLocaleString()}/month to hit this by {new Date(g.deadline).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span></div>}
            {contributing === g.id ? (
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ flex: 1, position: "relative" }}>
                  <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.textMuted, fontWeight: 600 }}>₹</span>
                  <input value={contribAmount} onChange={e => setContribAmount(e.target.value)} placeholder="Amount" type="number" autoFocus
                    style={{ width: "100%", background: C.bg, border: `1.5px solid ${C.accent}`, borderRadius: 12, padding: "11px 12px 11px 30px", color: C.text, fontSize: 15, fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", boxSizing: "border-box" }} />
                </div>
                <Btn onClick={() => { if (contribAmount) { onContribute(g.id, Number(contribAmount)); setContributing(null); setContribAmount(""); }}} style={{ padding: "11px 16px", fontSize: 13 }}>Add</Btn>
                <Btn variant="outline" onClick={() => setContributing(null)} style={{ padding: "11px 14px", fontSize: 13 }}>✕</Btn>
              </div>
            ) : (
              <Btn variant="light" onClick={() => setContributing(g.id)} style={{ width: "100%", fontSize: 14 }}>+ Add Money</Btn>
            )}
          </Card>
        );
      })}
      {goals.length === 0 && <div style={{ textAlign: "center", padding: "60px 20px", background: C.surface, borderRadius: 24, boxShadow: C.shadow }}><div style={{ fontSize: 48, marginBottom: 12 }}>🎯</div><div style={{ color: C.text, fontWeight: 800, fontSize: 18, marginBottom: 6 }}>No goals yet</div><div style={{ color: C.textSoft, fontSize: 14, marginBottom: 20 }}>Set your first savings goal</div><Btn onClick={() => setShowModal(true)}>Create my first goal</Btn></div>}
      {showModal && <AddGoalModal onAdd={g => { onAdd(g); setShowModal(false); }} onClose={() => setShowModal(false)} />}
    </div>
  );
};

// ─── Insights ─────────────────────────────────────────────────────────
const Insights = ({ expenses, income, goals }) => {
  const totalSpent = expenses.reduce((s, e) => s + e.amount, 0);
  const savingsRate = Math.max(0, Math.round(((income - totalSpent) / income) * 100));
  const score = Math.min(98, 40 + savingsRate + (totalSpent < income ? 20 : 0));
  const byCategory = CATEGORIES.map(c => ({ ...c, spent: expenses.filter(e => e.category === c.name).reduce((s, e) => s + e.amount, 0) })).filter(c => c.spent > 0).sort((a, b) => b.spent - a.spent);
  return (
    <div style={{ padding: "20px 16px 100px" }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: C.text, fontSize: 22, fontWeight: 900, letterSpacing: "-0.03em" }}>Insights</div>
        <div style={{ color: C.textSoft, fontSize: 13, marginTop: 2 }}>Your financial picture</div>
      </div>
      <div style={{ background: `linear-gradient(135deg, ${C.accent}, #0F4D31)`, borderRadius: 24, padding: "28px 24px", marginBottom: 16, textAlign: "center", position: "relative", overflow: "hidden", boxShadow: "0 8px 24px rgba(26,107,69,0.25)" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Financial Health Score</div>
        <div style={{ color: "#fff", fontSize: 80, fontWeight: 900, lineHeight: 1, marginBottom: 6 }}>{score}</div>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 15, fontWeight: 600 }}>{score >= 70 ? "Great shape! Keep it up 💪" : score >= 50 ? "Getting there 🎯" : "Room to improve"}</div>
      </div>
      <Card style={{ marginBottom: 16 }}>
        <div style={{ color: C.text, fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Where money went</div>
        {byCategory.map(cat => (
          <div key={cat.name} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: cat.light, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>{cat.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ color: C.textMed, fontSize: 13, fontWeight: 600 }}>{cat.name}</span>
                <span style={{ color: C.text, fontSize: 13, fontWeight: 800 }}>₹{cat.spent.toLocaleString()} <span style={{ color: C.textMuted, fontWeight: 400 }}>({Math.round((cat.spent/totalSpent)*100)}%)</span></span>
              </div>
              <div style={{ background: C.bg, borderRadius: 99, height: 6, overflow: "hidden" }}>
                <div style={{ width: `${Math.round((cat.spent/totalSpent)*100)}%`, height: "100%", borderRadius: 99, background: cat.color }} />
              </div>
            </div>
          </div>
        ))}
      </Card>
      <div style={{ color: C.textMuted, fontSize: 11, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Smart Nudges</div>
      {[
        { icon: "🍔", text: `₹${byCategory.find(c => c.name==="Food")?.spent?.toLocaleString()||0} on food this month. Cook 3 meals at home to save ~₹600.`, color: C.warn, bg: C.warnLight },
        { icon: "📱", text: "Audit your subscriptions — most people waste ₹500–1,000/month on unused services.", color: C.blue, bg: C.blueLight },
        { icon: "🎯", text: `At ${savingsRate}% savings rate, your Emergency Fund takes ${Math.ceil((50000-18500)/Math.max(1,income*savingsRate/100))} more months.`, color: C.accent, bg: C.accentLight },
      ].map((nudge, i) => (
        <div key={i} style={{ background: nudge.bg, border: `1px solid ${nudge.color}30`, borderRadius: 16, padding: "14px 16px", marginBottom: 10, display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>{nudge.icon}</span>
          <div style={{ color: C.textMed, fontSize: 14, lineHeight: 1.55, fontWeight: 500 }}>{nudge.text}</div>
        </div>
      ))}
      <Card style={{ marginTop: 6 }}>
        <div style={{ color: C.text, fontWeight: 800, fontSize: 16, marginBottom: 14 }}>vs Last Month</div>
        {[{label:"Food",current:byCategory.find(c=>c.name==="Food")?.spent||0,prev:4200},{label:"Transport",current:byCategory.find(c=>c.name==="Transport")?.spent||0,prev:2100},{label:"Shopping",current:byCategory.find(c=>c.name==="Shopping")?.spent||0,prev:3200}].map((item, i, arr) => {
          const diff = item.current - item.prev; const up = diff > 0;
          return (
            <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: i < arr.length-1 ? `1px solid ${C.borderLight}` : "none" }}>
              <span style={{ color: C.textSoft, fontSize: 14, fontWeight: 600 }}>{item.label}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: C.textMuted, fontSize: 13 }}>₹{item.prev.toLocaleString()}</span>
                <span style={{ color: C.border }}>→</span>
                <span style={{ color: C.text, fontSize: 14, fontWeight: 800 }}>₹{item.current.toLocaleString()}</span>
                <Pill color={up ? C.warn : C.accent} bg={up ? C.warnLight : C.accentLight}>{up?"▲":"▼"} {Math.abs(Math.round((diff/item.prev)*100))}%</Pill>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

// ─── Nav + App Shell ──────────────────────────────────────────────────
const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, cursor: "pointer", flex: 1, padding: "8px 0" }}>
    <div style={{ width: 40, height: 40, borderRadius: 14, background: active ? C.accentLight : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, transition: "all 0.2s", transform: active ? "scale(1.1)" : "scale(1)" }}>{icon}</div>
    <div style={{ color: active ? C.accent : C.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.03em", textTransform: "uppercase" }}>{label}</div>
  </div>
);

export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState({ name: "Vivek", income: 65000 });
  const [screen, setScreen] = useState("dashboard");
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [goals, setGoals] = useState(INITIAL_GOALS);

  if (!onboarded) return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{background:#F7F5F0;font-family:'Plus Jakarta Sans',sans-serif}::-webkit-scrollbar{display:none}@keyframes slideUp{from{transform:translateY(80px);opacity:0}to{transform:translateY(0);opacity:1}}input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}input::placeholder{color:#C0BAB5}`}</style>
      <Onboarding onComplete={data => { setUser(data); setOnboarded(true); }} />
    </>
  );

  const screens = {
    dashboard: <Dashboard user={user} expenses={expenses} goals={goals} />,
    expenses: <Expenses expenses={expenses} onAdd={e => setExpenses(p => [e, ...p])} />,
    budget: <Budget expenses={expenses} income={user.income} />,
    goals: <Goals goals={goals} onAdd={g => setGoals(p => [...p, g])} onContribute={(id, amt) => setGoals(p => p.map(g => g.id === id ? { ...g, saved: Math.min(g.target, g.saved + amt) } : g))} />,
    insights: <Insights expenses={expenses} income={user.income} goals={goals} />,
  };

  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{background:#F7F5F0;font-family:'Plus Jakarta Sans',sans-serif;display:flex;justify-content:center;min-height:100vh}::-webkit-scrollbar{display:none}@keyframes slideUp{from{transform:translateY(80px);opacity:0}to{transform:translateY(0);opacity:1}}input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}input::placeholder{color:#C0BAB5}`}</style>
      <div style={{ background: C.bg, minHeight: "100vh", width: "100%", maxWidth: 430, fontFamily: "'Plus Jakarta Sans', sans-serif", position: "relative", boxShadow: "0 0 60px rgba(0,0,0,0.08)" }}>
        <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(247,245,240,0.92)", backdropFilter: "blur(16px)", borderBottom: `1px solid ${C.border}`, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🌿</div>
            <div style={{ color: C.accent, fontWeight: 900, fontSize: 19, letterSpacing: "-0.03em" }}>flo</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ background: C.accentLight, borderRadius: 99, padding: "5px 12px", border: `1px solid ${C.accentMid}` }}>
              <span style={{ color: C.accent, fontSize: 12, fontWeight: 700 }}>March 2024</span>
            </div>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, #0F4D31)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 14, boxShadow: "0 2px 8px rgba(26,107,69,0.3)" }}>{user.name[0]}</div>
          </div>
        </div>
        <div style={{ paddingBottom: 90 }}>{screens[screen]}</div>
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderTop: `1px solid ${C.border}`, padding: "6px 8px 20px", display: "flex", zIndex: 50, boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
          {[{id:"dashboard",icon:"🏠",label:"Home"},{id:"expenses",icon:"💸",label:"Expenses"},{id:"budget",icon:"📊",label:"Budget"},{id:"goals",icon:"🎯",label:"Goals"},{id:"insights",icon:"💡",label:"Insights"}].map(nav => <NavItem key={nav.id} {...nav} active={screen === nav.id} onClick={() => setScreen(nav.id)} />)}
        </div>
      </div>
    </>
  );
}