import { useState } from "react";

// ============================================================
// DESIGN SYSTEM
// ============================================================
const DS = {
  colors: {
    sage: "#7C9A7E",
    sageLight: "#A8C5AA",
    sageDark: "#4A6B4C",
    clay: "#C4855A",
    clayLight: "#E8A882",
    sand: "#F5ECD7",
    sandDark: "#E8D9BC",
    charcoal: "#2C2C2C",
    warm: "#F9F4ED",
    white: "#FEFEFE",
    gold: "#C9A84C",
    error: "#C0392B",
    success: "#27AE60",
    adminPurple: "#6C3483",
    adminLight: "#D7BDE2",
  },
  fonts: {
    display: "'Playfair Display', Georgia, serif",
    body: "'Lato', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
};

// ============================================================
// GLOBAL STYLES
// ============================================================
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${DS.colors.warm}; font-family: ${DS.fonts.body}; }

    :root {
      --sage: ${DS.colors.sage};
      --clay: ${DS.colors.clay};
      --sand: ${DS.colors.sand};
      --charcoal: ${DS.colors.charcoal};
      --gold: ${DS.colors.gold};
      --warm: ${DS.colors.warm};
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    @keyframes slideIn {
      from { transform: translateX(-100%); } to { transform: translateX(0); }
    }
    @keyframes pulse {
      0%,100% { opacity:1; } 50% { opacity:0.5; }
    }
    @keyframes spin {
      from { transform: rotate(0deg); } to { transform: rotate(360deg); }
    }
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    @keyframes breathe {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }

    .screen { animation: fadeIn 0.3s ease; }
    .card-hover { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); cursor: pointer; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.15); }
    .btn-press { transition: all 0.15s; }
    .btn-press:active { transform: scale(0.97); }
    .floating-lotus { animation: float 4s ease-in-out infinite; }
    .breathe-circle { animation: breathe 4s ease-in-out infinite; }

    input, textarea, select {
      font-family: ${DS.fonts.body};
      outline: none;
      border: 1.5px solid ${DS.colors.sandDark};
      border-radius: 12px;
      padding: 12px 16px;
      font-size: 14px;
      background: white;
      color: ${DS.colors.charcoal};
      transition: border-color 0.2s;
      width: 100%;
    }
    input:focus, textarea:focus, select:focus {
      border-color: ${DS.colors.sage};
      box-shadow: 0 0 0 3px rgba(124,154,126,0.15);
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${DS.colors.sageLight}; border-radius: 2px; }
  `}</style>
);

// ============================================================
// MOCK DATA
// ============================================================
const MOCK_CLASSES = [
  { id: 1, title: "Morning Sun Salutation", instructor: "Siti Nurhaliza", duration: "45 min", level: "Beginner", price: 0, thumbnail: "🌅", category: "Hatha", enrolled: 234, rating: 4.9 },
  { id: 2, title: "Deep Yin & Restore", instructor: "Ahmad bin Hassan", duration: "60 min", level: "All Levels", price: 15, thumbnail: "🌙", category: "Yin", enrolled: 189, rating: 4.8 },
  { id: 3, title: "Power Vinyasa Flow", instructor: "Maya Chandran", duration: "50 min", level: "Intermediate", price: 20, thumbnail: "⚡", category: "Vinyasa", enrolled: 312, rating: 4.7 },
  { id: 4, title: "Pranayama & Meditation", instructor: "Guru Rajan", duration: "30 min", level: "Beginner", price: 0, thumbnail: "🧘", category: "Meditation", enrolled: 567, rating: 5.0 },
  { id: 5, title: "Chakra Balancing Flow", instructor: "Dewi Lestari", duration: "75 min", level: "Advanced", price: 30, thumbnail: "✨", category: "Kundalini", enrolled: 98, rating: 4.9 },
];

const MOCK_PRODUCTS = [
  { id: 1, name: "Mandala Yoga Mat", price: 129, category: "Mats", emoji: "🧘", rating: 4.8, stock: 45, desc: "Non-slip cork surface with sacred geometry mandala print" },
  { id: 2, name: "Sandalwood Mala Beads", price: 45, category: "Malas", emoji: "📿", rating: 4.9, stock: 23, desc: "108 authentic sandalwood beads with Om charm" },
  { id: 3, name: "Nag Champa Incense", price: 15, category: "Incense", emoji: "🕯️", rating: 4.7, stock: 120, desc: "Original Satya Sai Baba Nag Champa, 250g" },
  { id: 4, name: "Bhagavad Gita (Deluxe)", price: 28, category: "Books", emoji: "📖", rating: 5.0, stock: 67, desc: "Commentary by Swami Prabhupada, hardcover" },
  { id: 5, name: "Brass Singing Bowl", price: 95, category: "Accessories", emoji: "🔔", rating: 4.8, stock: 15, desc: "Handcrafted 7-metal Tibetan singing bowl with mallet" },
  { id: 6, name: "Organic Ashwagandha", price: 38, category: "Wellness", emoji: "🌿", rating: 4.6, stock: 89, desc: "Pure root powder, adaptogen for stress & vitality" },
];

const MOCK_ORDERS = [
  { id: "ORD001", user: "Nurul Aina", date: "2025-02-20", total: 174, status: "Delivered", items: 2 },
  { id: "ORD002", user: "Hafiz Rahman", date: "2025-02-22", total: 45, status: "Shipped", items: 1 },
  { id: "ORD003", user: "Lee Mei Ling", date: "2025-02-24", total: 63, status: "Processing", items: 3 },
];

const MOCK_USERS = [
  { id: 1, name: "Nurul Aina", email: "nurul@example.com", kyc: "Verified", joined: "Jan 2025", role: "User" },
  { id: 2, name: "Hafiz Rahman", email: "hafiz@example.com", kyc: "Pending", joined: "Feb 2025", role: "User" },
  { id: 3, name: "Lee Mei Ling", email: "meiling@example.com", kyc: "Rejected", joined: "Feb 2025", role: "User" },
  { id: 4, name: "Admin User", email: "admin@yogaapp.my", kyc: "N/A", joined: "Dec 2024", role: "Admin" },
];

// ============================================================
// COMPONENTS
// ============================================================

const Badge = ({ children, color = DS.colors.sage, small }) => (
  <span style={{
    background: color + "22",
    color: color,
    border: `1px solid ${color}44`,
    borderRadius: 20,
    padding: small ? "2px 8px" : "4px 12px",
    fontSize: small ? 10 : 11,
    fontWeight: 700,
    letterSpacing: "0.5px",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  }}>{children}</span>
);

const Btn = ({ children, onClick, variant = "primary", size = "md", fullWidth, disabled, style = {} }) => {
  const styles = {
    primary: { bg: DS.colors.sage, color: "white", border: "none" },
    secondary: { bg: "transparent", color: DS.colors.sage, border: `1.5px solid ${DS.colors.sage}` },
    danger: { bg: DS.colors.error, color: "white", border: "none" },
    gold: { bg: DS.colors.gold, color: "white", border: "none" },
    clay: { bg: DS.colors.clay, color: "white", border: "none" },
    admin: { bg: DS.colors.adminPurple, color: "white", border: "none" },
    ghost: { bg: "transparent", color: DS.colors.charcoal, border: `1.5px solid ${DS.colors.sandDark}` },
  };
  const s = styles[variant];
  const pad = size === "sm" ? "8px 16px" : size === "lg" ? "16px 32px" : "12px 24px";
  const fs = size === "sm" ? 12 : size === "lg" ? 16 : 14;
  return (
    <button className="btn-press" onClick={onClick} disabled={disabled} style={{
      background: disabled ? "#ccc" : s.bg,
      color: disabled ? "#999" : s.color,
      border: s.border,
      borderRadius: 12,
      padding: pad,
      fontSize: fs,
      fontWeight: 700,
      fontFamily: DS.fonts.body,
      cursor: disabled ? "not-allowed" : "pointer",
      width: fullWidth ? "100%" : "auto",
      letterSpacing: "0.3px",
      ...style,
    }}>{children}</button>
  );
};

const Input = ({ label, type = "text", value, onChange, placeholder, icon }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", marginBottom: 6, fontSize: 12, fontWeight: 700, color: DS.colors.sageDark, textTransform: "uppercase", letterSpacing: "0.8px" }}>{label}</label>}
    <div style={{ position: "relative" }}>
      {icon && <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>{icon}</span>}
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} style={{ paddingLeft: icon ? 40 : 16 }} />
    </div>
  </div>
);

const Card = ({ children, style = {}, onClick, hover = true }) => (
  <div className={hover ? "card-hover" : ""} onClick={onClick} style={{
    background: "white",
    borderRadius: 16,
    padding: 16,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    border: `1px solid ${DS.colors.sandDark}`,
    ...style,
  }}>{children}</div>
);

const Avatar = ({ name, size = 40, color = DS.colors.sage }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: color + "33", color: color,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: size * 0.4, fontWeight: 700, flexShrink: 0,
    border: `2px solid ${color}55`,
  }}>{name?.charAt(0)?.toUpperCase()}</div>
);

const StarRating = ({ rating }) => (
  <span style={{ color: DS.colors.gold, fontSize: 12 }}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))} <span style={{ color: DS.colors.charcoal, opacity: 0.6 }}>{rating}</span>
  </span>
);

const ProgressBar = ({ value, color = DS.colors.sage, label }) => (
  <div style={{ marginBottom: 8 }}>
    {label && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
      <span style={{ fontSize: 12, color: DS.colors.charcoal, opacity: 0.7 }}>{label}</span>
      <span style={{ fontSize: 12, fontWeight: 700, color }}>{value}%</span>
    </div>}
    <div style={{ height: 6, background: DS.colors.sandDark, borderRadius: 3, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: 3, transition: "width 1s ease" }} />
    </div>
  </div>
);

const Tabs = ({ tabs, active, onChange }) => (
  <div style={{ display: "flex", background: DS.colors.sand, borderRadius: 12, padding: 4, gap: 2 }}>
    {tabs.map(t => (
      <button key={t} onClick={() => onChange(t)} style={{
        flex: 1, padding: "8px 12px", borderRadius: 10, border: "none",
        background: active === t ? "white" : "transparent",
        color: active === t ? DS.colors.sageDark : DS.colors.charcoal,
        fontWeight: active === t ? 700 : 400,
        fontSize: 13, cursor: "pointer", fontFamily: DS.fonts.body,
        transition: "all 0.2s",
        boxShadow: active === t ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
      }}>{t}</button>
    ))}
  </div>
);

// ============================================================
// PHONE WRAPPER
// ============================================================
const PhoneWrapper = ({ children, isAdmin }) => (
  <div style={{
    width: 390, minHeight: 844,
    background: isAdmin ? DS.colors.warm : DS.colors.warm,
    borderRadius: 44,
    overflow: "hidden",
    boxShadow: "0 40px 120px rgba(0,0,0,0.35), 0 0 0 12px #1a1a1a, 0 0 0 14px #333",
    position: "relative",
    display: "flex", flexDirection: "column",
  }}>
    {/* Notch */}
    <div style={{ height: 44, background: isAdmin ? "#1a0f2e" : DS.colors.sageDark, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <div style={{ width: 120, height: 30, background: "#111", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#222", border: "1px solid #444" }} />
        <div style={{ width: 60, height: 6, borderRadius: 3, background: "#222" }} />
      </div>
    </div>
    <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>{children}</div>
    {/* Home Bar */}
    <div style={{ height: 34, background: "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <div style={{ width: 120, height: 5, borderRadius: 3, background: "#ddd" }} />
    </div>
  </div>
);

// ============================================================
// BOTTOM NAV
// ============================================================
const BottomNav = ({ active, onNavigate, isAdmin }) => {
  const userNav = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "classes", icon: "🧘", label: "Classes" },
    { id: "shop", icon: "🛍️", label: "Shop" },
    { id: "progress", icon: "📈", label: "Progress" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];
  const adminNav = [
    { id: "admin-dashboard", icon: "📊", label: "Dashboard" },
    { id: "admin-users", icon: "👥", label: "Users" },
    { id: "admin-products", icon: "📦", label: "Products" },
    { id: "admin-orders", icon: "🛒", label: "Orders" },
    { id: "admin-kyc", icon: "🔐", label: "KYC" },
  ];
  const nav = isAdmin ? adminNav : userNav;
  return (
    <div style={{
      display: "flex", background: isAdmin ? "#1a0f2e" : "white",
      borderTop: `1px solid ${isAdmin ? "#3d1f6b" : DS.colors.sandDark}`,
      padding: "6px 0 2px",
    }}>
      {nav.map(n => (
        <button key={n.id} onClick={() => onNavigate(n.id)} style={{
          flex: 1, background: "none", border: "none", cursor: "pointer",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
          padding: "6px 4px",
        }}>
          <span style={{ fontSize: 20, filter: active === n.id ? "none" : "grayscale(50%) opacity(0.6)" }}>{n.icon}</span>
          <span style={{
            fontSize: 9, fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase",
            color: active === n.id ? (isAdmin ? DS.colors.adminLight : DS.colors.sage) : (isAdmin ? "#666" : DS.colors.charcoal + "88"),
          }}>{n.label}</span>
          {active === n.id && <div style={{ width: 20, height: 3, borderRadius: 2, background: isAdmin ? DS.colors.adminPurple : DS.colors.sage }} />}
        </button>
      ))}
    </div>
  );
};

// ============================================================
// SCREENS
// ============================================================

// AUTH SCREEN
const SplashScreen = ({ onLogin, onRegister }) => (
  <div style={{ minHeight: 760, background: `linear-gradient(160deg, ${DS.colors.sageDark} 0%, ${DS.colors.sage} 60%, ${DS.colors.sageLight} 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
    <div style={{ position: "absolute", bottom: 40, left: -40, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
    <div className="floating-lotus" style={{ fontSize: 80, marginBottom: 16 }}>🌸</div>
    <h1 style={{ fontFamily: DS.fonts.display, fontSize: 38, color: "white", textAlign: "center", marginBottom: 8, lineHeight: 1.2 }}>Praana</h1>
    <p style={{ color: "rgba(255,255,255,0.8)", textAlign: "center", fontSize: 15, marginBottom: 48, lineHeight: 1.6 }}>Your sacred space for yoga,{"\n"}wellness & spiritual growth</p>
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
      <Btn variant="gold" size="lg" fullWidth onClick={onLogin}>Begin Your Journey</Btn>
      <Btn variant="secondary" size="lg" fullWidth onClick={onRegister} style={{ color: "white", borderColor: "rgba(255,255,255,0.6)" }}>Create Account</Btn>
    </div>
    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginTop: 32, textAlign: "center" }}>By continuing, you agree to our Terms & Privacy Policy</p>
  </div>
);

const LoginScreen = ({ onSuccess, onBack }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");
    if (!email || !password) { setError("Please fill all fields"); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (email === "admin@yogaapp.my" && password === "admin123") onSuccess("admin");
      else onSuccess("user");
    }, 1500);
  };

  return (
    <div className="screen" style={{ padding: 24, minHeight: 760, background: DS.colors.warm }}>
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, marginBottom: 16 }}>←</button>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🧘</div>
        <h2 style={{ fontFamily: DS.fonts.display, fontSize: 28, color: DS.colors.sageDark }}>Welcome Back</h2>
        <p style={{ color: DS.colors.charcoal, opacity: 0.6, fontSize: 14 }}>Sign in to continue your practice</p>
      </div>
      <div style={{ background: DS.colors.sand, borderRadius: 12, padding: "10px 16px", marginBottom: 24, fontSize: 12, color: DS.colors.sageDark }}>
        💡 <strong>Demo:</strong> admin@yogaapp.my / admin123 (admin) or any email/pass (user)
      </div>
      {error && <div style={{ background: "#ffeaea", border: "1px solid #ffaaaa", borderRadius: 10, padding: 12, marginBottom: 16, color: DS.colors.error, fontSize: 13 }}>⚠️ {error}</div>}
      <Input label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" icon="📧" />
      <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" icon="🔒" />
      <div style={{ textAlign: "right", marginBottom: 24 }}>
        <span style={{ fontSize: 13, color: DS.colors.sage, cursor: "pointer", fontWeight: 700 }}>Forgot Password?</span>
      </div>
      <Btn variant="primary" size="lg" fullWidth onClick={handleLogin} disabled={loading}>
        {loading ? "Authenticating..." : "Sign In Securely"}
      </Btn>
      <div style={{ position: "relative", margin: "24px 0", textAlign: "center" }}>
        <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: DS.colors.sandDark }} />
        <span style={{ background: DS.colors.warm, padding: "0 12px", fontSize: 12, color: DS.colors.charcoal, opacity: 0.5, position: "relative" }}>or continue with</span>
      </div>
      <button onClick={() => onSuccess("user")} style={{
        width: "100%", padding: "12px", borderRadius: 12, border: `1.5px solid ${DS.colors.sandDark}`,
        background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
        fontSize: 14, fontWeight: 700, color: DS.colors.charcoal,
      }}>
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width={20} height={20} alt="Google" />
        Continue with Google
      </button>
    </div>
  );
};

const RegisterScreen = ({ onSuccess, onBack }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", password: "", dob: "", phone: "" });
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="screen" style={{ padding: 24, minHeight: 760, background: DS.colors.warm }}>
      <button onClick={step === 1 ? onBack : () => setStep(1)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, marginBottom: 16 }}>←</button>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {[1, 2].map(s => <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: s <= step ? DS.colors.sage : DS.colors.sandDark }} />)}
        </div>
        <h2 style={{ fontFamily: DS.fonts.display, fontSize: 26, color: DS.colors.sageDark }}>{step === 1 ? "Create Account" : "KYC Verification"}</h2>
        <p style={{ color: DS.colors.charcoal, opacity: 0.6, fontSize: 13 }}>{step === 1 ? "Step 1 of 2 — Account Details" : "Step 2 of 2 — Identity Verification"}</p>
      </div>
      {step === 1 ? (
        <>
          <Input label="Full Name" value={form.name} onChange={e => setF("name", e.target.value)} placeholder="As per MyKad" icon="👤" />
          <Input label="Email Address" type="email" value={form.email} onChange={e => setF("email", e.target.value)} placeholder="you@example.com" icon="📧" />
          <Input label="Phone Number" type="tel" value={form.phone} onChange={e => setF("phone", e.target.value)} placeholder="+60 12-345 6789" icon="📱" />
          <Input label="Password" type="password" value={form.password} onChange={e => setF("password", e.target.value)} placeholder="Min. 8 characters" icon="🔒" />
          <div style={{ background: DS.colors.sand, borderRadius: 10, padding: 12, marginBottom: 24, fontSize: 12, color: DS.colors.sageDark }}>
            🔐 Password is hashed with bcrypt (salt rounds: 12) before storage. Never stored in plain text.
          </div>
          <Btn variant="primary" size="lg" fullWidth onClick={() => setStep(2)}>Continue to KYC →</Btn>
        </>
      ) : (
        <>
          <div style={{ background: "#fff8e1", borderRadius: 12, padding: 14, marginBottom: 20, fontSize: 13 }}>
            🔒 KYC documents are encrypted with AES-256 before storage. Only admins with proper clearance can view them.
          </div>
          <Input label="Date of Birth" type="date" value={form.dob} onChange={e => setF("dob", e.target.value)} />
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 12, fontWeight: 700, color: DS.colors.sageDark, textTransform: "uppercase", letterSpacing: "0.8px" }}>Address</label>
            <textarea placeholder="Full residential address..." style={{ borderRadius: 12, padding: "12px 16px", width: "100%", border: `1.5px solid ${DS.colors.sandDark}`, minHeight: 80, resize: "none", fontFamily: DS.fonts.body, fontSize: 14 }} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", marginBottom: 6, fontSize: 12, fontWeight: 700, color: DS.colors.sageDark, textTransform: "uppercase", letterSpacing: "0.8px" }}>Government ID Upload</label>
            <div style={{
              border: `2px dashed ${DS.colors.sageLight}`, borderRadius: 14, padding: 24,
              textAlign: "center", background: DS.colors.sand + "88", cursor: "pointer",
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>📄</div>
              <p style={{ fontSize: 13, fontWeight: 700, color: DS.colors.sageDark }}>Tap to upload MyKad / Passport</p>
              <p style={{ fontSize: 11, color: DS.colors.charcoal, opacity: 0.5, marginTop: 4 }}>JPG, PNG or PDF • Max 5MB</p>
            </div>
          </div>
          <Btn variant="primary" size="lg" fullWidth onClick={() => onSuccess("user")}>Submit & Create Account</Btn>
        </>
      )}
    </div>
  );
};

// HOME SCREEN
const HomeScreen = ({ user, onNavigate }) => {
  const streakDays = 12;
  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${DS.colors.sageDark}, ${DS.colors.sage})`, padding: "20px 20px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13 }}>Selamat Datang 🙏</p>
            <h2 style={{ fontFamily: DS.fonts.display, fontSize: 24, color: "white" }}>{user?.name || "Seeker"}</h2>
          </div>
          <div style={{ position: "relative", cursor: "pointer" }}>
            <Avatar name={user?.name || "S"} size={46} color="white" />
            <div style={{ position: "absolute", top: -2, right: -2, width: 14, height: 14, background: DS.colors.gold, borderRadius: "50%", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7 }}>🔔</div>
          </div>
        </div>
        {/* Streak Card */}
        <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", borderRadius: 16, padding: "14px 18px", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 36 }}>🔥</div>
          <div style={{ flex: 1 }}>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Current streak</p>
            <p style={{ color: "white", fontWeight: 700, fontSize: 22 }}>{streakDays} Days</p>
          </div>
          <Btn variant="gold" size="sm" onClick={() => onNavigate("classes")}>Practice Now</Btn>
        </div>
      </div>

      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Quick Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {[
            { label: "Classes Done", value: "47", icon: "🧘" },
            { label: "Hours Practiced", value: "38h", icon: "⏱️" },
            { label: "Achievements", value: "12", icon: "🏆" },
          ].map(s => (
            <Card key={s.label} style={{ textAlign: "center", padding: 12 }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 18, color: DS.colors.sageDark }}>{s.value}</div>
              <div style={{ fontSize: 10, color: DS.colors.charcoal, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</div>
            </Card>
          ))}
        </div>

        {/* Today's Classes */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h3 style={{ fontFamily: DS.fonts.display, fontSize: 18, color: DS.colors.charcoal }}>Today's Classes</h3>
            <span onClick={() => onNavigate("classes")} style={{ fontSize: 13, color: DS.colors.sage, cursor: "pointer", fontWeight: 700 }}>See all →</span>
          </div>
          <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
            {MOCK_CLASSES.slice(0, 3).map(c => (
              <div key={c.id} className="card-hover" style={{
                minWidth: 160, background: "white", borderRadius: 14, padding: 14,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)", flexShrink: 0,
                border: `1px solid ${DS.colors.sandDark}`,
              }}>
                <div style={{ fontSize: 36, marginBottom: 8, textAlign: "center" }}>{c.thumbnail}</div>
                <p style={{ fontWeight: 700, fontSize: 13, color: DS.colors.charcoal, marginBottom: 4, lineHeight: 1.3 }}>{c.title}</p>
                <p style={{ fontSize: 11, color: DS.colors.charcoal, opacity: 0.6, marginBottom: 8 }}>{c.duration} • {c.level}</p>
                {c.price === 0 ? <Badge color={DS.colors.sage} small>Free</Badge> : <Badge color={DS.colors.clay} small>RM{c.price}</Badge>}
              </div>
            ))}
          </div>
        </div>

        {/* Featured Product */}
        <Card style={{ background: `linear-gradient(120deg, ${DS.colors.clay}22, ${DS.colors.sand})`, border: `1px solid ${DS.colors.clay}33` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 48 }}>🧘</div>
            <div style={{ flex: 1 }}>
              <Badge color={DS.colors.clay} small>New Arrival</Badge>
              <p style={{ fontWeight: 700, fontSize: 15, color: DS.colors.charcoal, marginTop: 6 }}>Mandala Yoga Mat</p>
              <p style={{ fontSize: 12, color: DS.colors.charcoal, opacity: 0.7, marginBottom: 8 }}>Sacred geometry print • Non-slip</p>
              <Btn variant="clay" size="sm" onClick={() => onNavigate("shop")}>Shop RM129</Btn>
            </div>
          </div>
        </Card>

        {/* Instructor Spotlight */}
        <div>
          <h3 style={{ fontFamily: DS.fonts.display, fontSize: 18, color: DS.colors.charcoal, marginBottom: 12 }}>Top Instructors</h3>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
            {["Siti Nurhaliza", "Ahmad Hassan", "Maya Chandran", "Guru Rajan"].map((name, i) => (
              <div key={i} className="card-hover" style={{ textAlign: "center", minWidth: 76, cursor: "pointer" }}>
                <Avatar name={name} size={56} color={[DS.colors.sage, DS.colors.clay, DS.colors.gold, DS.colors.adminPurple][i]} />
                <p style={{ fontSize: 10, marginTop: 6, fontWeight: 700, color: DS.colors.charcoal, lineHeight: 1.3 }}>{name.split(" ")[0]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// CLASSES SCREEN
const ClassesScreen = ({ onNavigate }) => {
  const [tab, setTab] = useState("All");
  const [selected, setSelected] = useState(null);
  const cats = ["All", "Free", "Hatha", "Vinyasa", "Yin", "Meditation"];
  const filtered = tab === "All" ? MOCK_CLASSES : tab === "Free" ? MOCK_CLASSES.filter(c => c.price === 0) : MOCK_CLASSES.filter(c => c.category === tab);

  if (selected) return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <div style={{ background: `linear-gradient(135deg, ${DS.colors.sageDark}, ${DS.colors.sage})`, padding: "20px", paddingBottom: 40 }}>
        <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "white", fontSize: 22, cursor: "pointer", marginBottom: 12 }}>←</button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>{selected.thumbnail}</div>
          <h2 style={{ fontFamily: DS.fonts.display, fontSize: 22, color: "white", marginBottom: 6 }}>{selected.title}</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>{selected.instructor}</p>
        </div>
      </div>
      <div style={{ padding: 20, marginTop: -20, background: DS.colors.warm, borderRadius: "20px 20px 0 0" }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <Badge>{selected.level}</Badge>
          <Badge color={DS.colors.clay}>{selected.duration}</Badge>
          <Badge color={DS.colors.gold}>{selected.category}</Badge>
          {selected.price === 0 ? <Badge color={DS.colors.success}>Free</Badge> : <Badge color={DS.colors.clay}>RM{selected.price}</Badge>}
        </div>
        <StarRating rating={selected.rating} />
        <p style={{ fontSize: 14, color: DS.colors.charcoal, opacity: 0.7, margin: "12px 0 20px", lineHeight: 1.7 }}>
          An immersive {selected.duration} session focusing on {selected.category} techniques. {selected.enrolled} students have completed this class. Suitable for {selected.level.toLowerCase()} practitioners.
        </p>

        {/* Secure Video Streaming UI */}
        <div style={{ background: DS.colors.charcoal, borderRadius: 14, aspectRatio: "16/9", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${DS.colors.sageDark}88, ${DS.colors.charcoal})` }} />
          <div style={{ position: "relative", textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px", fontSize: 24, cursor: "pointer" }}>▶</div>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Tap to stream securely</p>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>HLS encrypted • DRM protected</p>
          </div>
        </div>

        <Btn variant="primary" size="lg" fullWidth>{selected.price === 0 ? "Start Free Class" : `Unlock for RM${selected.price}`}</Btn>
        {selected.price > 0 && <div style={{ textAlign: "center", marginTop: 10, fontSize: 12, color: DS.colors.charcoal, opacity: 0.5 }}>Secure payment via iPay88 • FPX / Cards / e-Wallets</div>}
      </div>
    </div>
  );

  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <div style={{ background: DS.colors.sageDark, padding: "20px 16px 16px" }}>
        <h2 style={{ fontFamily: DS.fonts.display, fontSize: 22, color: "white", marginBottom: 12 }}>Yoga Classes</h2>
        <div style={{ position: "relative" }}>
          <input placeholder="Search classes..." style={{ paddingLeft: 36, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", color: "white", backdropFilter: "blur(10px)" }} />
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>🔍</span>
        </div>
      </div>
      <div style={{ padding: "16px", overflowX: "auto", display: "flex", gap: 8, paddingBottom: 8 }}>
        {cats.map(c => <button key={c} onClick={() => setTab(c)} style={{ whiteSpace: "nowrap", padding: "8px 16px", borderRadius: 20, border: "none", background: tab === c ? DS.colors.sage : DS.colors.sand, color: tab === c ? "white" : DS.colors.charcoal, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: DS.fonts.body }}>{c}</button>)}
      </div>
      <div style={{ padding: "0 16px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map(c => (
          <Card key={c.id} onClick={() => setSelected(c)} style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 72, height: 72, borderRadius: 12, background: `${DS.colors.sage}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0 }}>{c.thumbnail}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <p style={{ fontWeight: 700, fontSize: 14, color: DS.colors.charcoal, marginBottom: 4 }}>{c.title}</p>
                {c.price === 0 ? <Badge color={DS.colors.success} small>Free</Badge> : <Badge color={DS.colors.clay} small>RM{c.price}</Badge>}
              </div>
              <p style={{ fontSize: 12, color: DS.colors.charcoal, opacity: 0.6, marginBottom: 6 }}>{c.instructor} • {c.duration}</p>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <StarRating rating={c.rating} />
                <span style={{ fontSize: 11, color: DS.colors.charcoal, opacity: 0.5 }}>({c.enrolled})</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// SHOP SCREEN
const ShopScreen = ({ cart, setCart }) => {
  const [view, setView] = useState("grid");
  const [selected, setSelected] = useState(null);

  const addToCart = (product) => {
    setCart(c => {
      const exists = c.find(i => i.id === product.id);
      return exists ? c.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...c, { ...product, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((a, b) => a + b.qty, 0);

  if (selected) return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <div style={{ padding: 20 }}>
        <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer" }}>←</button>
      </div>
      <div style={{ textAlign: "center", padding: "0 20px 20px" }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>{selected.emoji}</div>
        <h2 style={{ fontFamily: DS.fonts.display, fontSize: 24, color: DS.colors.charcoal, marginBottom: 6 }}>{selected.name}</h2>
        <Badge color={DS.colors.sage} small>{selected.category}</Badge>
        <div style={{ margin: "12px 0" }}><StarRating rating={selected.rating} /></div>
        <p style={{ fontSize: 14, color: DS.colors.charcoal, opacity: 0.7, lineHeight: 1.7 }}>{selected.desc}</p>
        <p style={{ fontSize: 28, fontWeight: 700, color: DS.colors.sageDark, margin: "16px 0 8px", fontFamily: DS.fonts.display }}>RM{selected.price}</p>
        <p style={{ fontSize: 12, color: selected.stock < 20 ? DS.colors.clay : DS.colors.success, marginBottom: 24 }}>
          {selected.stock < 20 ? `⚠️ Only ${selected.stock} left!` : `✓ In stock (${selected.stock} available)`}
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <Btn variant="secondary" size="lg" style={{ flex: 1 }} onClick={() => addToCart(selected)}>Add to Cart 🛒</Btn>
          <Btn variant="primary" size="lg" style={{ flex: 1 }} onClick={() => addToCart(selected)}>Buy Now</Btn>
        </div>
        <div style={{ marginTop: 16, fontSize: 12, color: DS.colors.charcoal, opacity: 0.5 }}>🔒 Secure checkout • Free shipping above RM50</div>
      </div>
    </div>
  );

  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <div style={{ background: DS.colors.clay, padding: "20px 16px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ fontFamily: DS.fonts.display, fontSize: 22, color: "white" }}>Sacred Shop</h2>
          <div style={{ position: "relative", cursor: "pointer" }}>
            <span style={{ fontSize: 26 }}>🛒</span>
            {cartCount > 0 && <div style={{ position: "absolute", top: -4, right: -4, width: 18, height: 18, background: DS.colors.gold, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "white" }}>{cartCount}</div>}
          </div>
        </div>
      </div>
      <div style={{ padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {MOCK_PRODUCTS.map(p => (
          <Card key={p.id} onClick={() => setSelected(p)} style={{ padding: 14 }}>
            <div style={{ fontSize: 44, textAlign: "center", marginBottom: 10 }}>{p.emoji}</div>
            <p style={{ fontWeight: 700, fontSize: 13, color: DS.colors.charcoal, marginBottom: 4, lineHeight: 1.3 }}>{p.name}</p>
            <div style={{ marginBottom: 8 }}><StarRating rating={p.rating} /></div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: DS.colors.sageDark }}>RM{p.price}</span>
              <button onClick={e => { e.stopPropagation(); addToCart(p); }} style={{ width: 30, height: 30, borderRadius: "50%", background: DS.colors.sage, border: "none", color: "white", cursor: "pointer", fontSize: 16 }}>+</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// CART & CHECKOUT
const CartScreen = ({ cart, setCart, onBack }) => {
  const [step, setStep] = useState("cart"); // cart | address | payment | success
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (step === "success") return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", padding: 32, textAlign: "center" }}>
      <div style={{ fontSize: 80, marginBottom: 16 }}>✅</div>
      <h2 style={{ fontFamily: DS.fonts.display, fontSize: 28, color: DS.colors.sageDark, marginBottom: 12 }}>Order Placed!</h2>
      <p style={{ fontSize: 15, color: DS.colors.charcoal, opacity: 0.7, lineHeight: 1.7, marginBottom: 8 }}>Payment verified successfully via iPay88 webhook. Order #ORD{Math.floor(Math.random() * 9000 + 1000)} has been confirmed.</p>
      <Badge color={DS.colors.success}>Transaction Logged & Encrypted</Badge>
      <div style={{ marginTop: 32 }}>
        <Btn variant="primary" onClick={() => { setCart([]); setStep("cart"); onBack(); }}>Continue Shopping</Btn>
      </div>
    </div>
  );

  if (step === "payment") return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680, padding: 20 }}>
      <button onClick={() => setStep("address")} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", marginBottom: 16 }}>←</button>
      <h2 style={{ fontFamily: DS.fonts.display, fontSize: 24, marginBottom: 20 }}>Secure Payment</h2>
      <div style={{ background: "#f0faf0", border: `1px solid ${DS.colors.success}`, borderRadius: 12, padding: 14, marginBottom: 20, fontSize: 13 }}>
        🔒 256-bit SSL encryption • PCI DSS compliant • Powered by iPay88
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {[
          { label: "FPX Online Banking", icon: "🏦" },
          { label: "Credit / Debit Card", icon: "💳" },
          { label: "Touch'n'Go eWallet", icon: "📱" },
          { label: "GrabPay / Boost", icon: "👛" },
        ].map((m, i) => (
          <label key={i} style={{ display: "flex", alignItems: "center", gap: 14, background: "white", border: `1.5px solid ${i === 0 ? DS.colors.sage : DS.colors.sandDark}`, borderRadius: 12, padding: "14px 16px", cursor: "pointer" }}>
            <input type="radio" name="payment" defaultChecked={i === 0} style={{ width: "auto", accentColor: DS.colors.sage }} />
            <span style={{ fontSize: 22 }}>{m.icon}</span>
            <span style={{ fontWeight: 700, fontSize: 14 }}>{m.label}</span>
          </label>
        ))}
      </div>
      <div style={{ background: DS.colors.sand, borderRadius: 12, padding: 16, marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>Subtotal</span>
          <span style={{ fontSize: 13 }}>RM{total}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>Shipping</span>
          <span style={{ fontSize: 13, color: DS.colors.success }}>Free</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${DS.colors.sandDark}`, paddingTop: 10, marginTop: 6 }}>
          <span style={{ fontWeight: 700 }}>Total</span>
          <span style={{ fontWeight: 700, fontSize: 18, color: DS.colors.sageDark }}>RM{total}</span>
        </div>
      </div>
      <Btn variant="primary" size="lg" fullWidth onClick={() => setStep("success")}>Pay RM{total} Securely</Btn>
    </div>
  );

  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680, padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer" }}>←</button>
        <h2 style={{ fontFamily: DS.fonts.display, fontSize: 22 }}>Your Cart ({cart.length})</h2>
      </div>
      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: 60 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
          <p style={{ color: DS.colors.charcoal, opacity: 0.5 }}>Your cart is empty</p>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <Card key={item.id} style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 12 }} hover={false}>
              <div style={{ fontSize: 44 }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</p>
                <p style={{ color: DS.colors.sageDark, fontWeight: 700 }}>RM{item.price}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button onClick={() => setCart(c => c.map(i => i.id === item.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i))} style={{ width: 28, height: 28, borderRadius: "50%", background: DS.colors.sand, border: "none", cursor: "pointer", fontWeight: 700 }}>-</button>
                <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                <button onClick={() => setCart(c => c.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i))} style={{ width: 28, height: 28, borderRadius: "50%", background: DS.colors.sage, border: "none", cursor: "pointer", color: "white", fontWeight: 700 }}>+</button>
                <button onClick={() => setCart(c => c.filter(i => i.id !== item.id))} style={{ width: 28, height: 28, borderRadius: "50%", background: "#ffeaea", border: "none", cursor: "pointer" }}>🗑️</button>
              </div>
            </Card>
          ))}
          <div style={{ marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <span style={{ fontWeight: 700, fontSize: 18 }}>Total:</span>
              <span style={{ fontWeight: 700, fontSize: 22, color: DS.colors.sageDark, fontFamily: DS.fonts.display }}>RM{total}</span>
            </div>
            <Btn variant="primary" size="lg" fullWidth onClick={() => setStep("payment")}>Proceed to Checkout →</Btn>
          </div>
        </>
      )}
    </div>
  );
};

// PROGRESS SCREEN
const ProgressScreen = () => (
  <div className="screen" style={{ background: DS.colors.warm, minHeight: 680, padding: 20 }}>
    <h2 style={{ fontFamily: DS.fonts.display, fontSize: 24, color: DS.colors.charcoal, marginBottom: 20 }}>Your Progress</h2>
    <Card style={{ background: `linear-gradient(120deg, ${DS.colors.sageDark}, ${DS.colors.sage})`, marginBottom: 16 }} hover={false}>
      <div style={{ textAlign: "center" }}>
        <div className="breathe-circle" style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 36 }}>🧘</div>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, marginBottom: 4 }}>LEVEL</p>
        <p style={{ fontFamily: DS.fonts.display, fontSize: 28, color: "white" }}>Intermediate</p>
        <div style={{ margin: "12px 0", height: 6, background: "rgba(255,255,255,0.2)", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", width: "64%", background: DS.colors.gold, borderRadius: 3 }} />
        </div>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>640 / 1000 XP to Advanced</p>
      </div>
    </Card>
    <Card hover={false} style={{ marginBottom: 16 }}>
      <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Practice Stats</h3>
      <ProgressBar value={78} color={DS.colors.sage} label="Flexibility" />
      <ProgressBar value={65} color={DS.colors.clay} label="Strength" />
      <ProgressBar value={90} color={DS.colors.gold} label="Balance" />
      <ProgressBar value={55} color={DS.colors.adminPurple} label="Pranayama" />
    </Card>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
      {[
        { label: "🔥 Streak", value: "12 days" },
        { label: "⏱️ This Week", value: "4.5 hrs" },
        { label: "📅 This Month", value: "18 classes" },
        { label: "🏆 Badges", value: "7 earned" },
      ].map(s => (
        <Card key={s.label} style={{ textAlign: "center", padding: 14 }} hover={false}>
          <p style={{ fontSize: 13, color: DS.colors.charcoal, opacity: 0.6, marginBottom: 4 }}>{s.label}</p>
          <p style={{ fontWeight: 700, fontSize: 18, color: DS.colors.sageDark }}>{s.value}</p>
        </Card>
      ))}
    </div>
  </div>
);

// PROFILE SCREEN
const ProfileScreen = ({ user, onLogout }) => (
  <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
    <div style={{ background: `linear-gradient(135deg, ${DS.colors.sageDark}, ${DS.colors.sage})`, padding: "32px 20px 60px", textAlign: "center" }}>
      <Avatar name={user?.name || "U"} size={80} color="white" />
      <h2 style={{ fontFamily: DS.fonts.display, fontSize: 22, color: "white", marginTop: 12 }}>{user?.name || "Yoga Seeker"}</h2>
      <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>{user?.email || "user@example.com"}</p>
      <div style={{ marginTop: 12 }}><Badge color={DS.colors.gold}>Intermediate Yogi</Badge></div>
    </div>
    <div style={{ padding: "0 16px 16px", marginTop: -20 }}>
      <Card hover={false} style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ fontWeight: 700 }}>KYC Status</h3>
          <Badge color={DS.colors.gold}>Pending Verification</Badge>
        </div>
        <p style={{ fontSize: 13, color: DS.colors.charcoal, opacity: 0.7, lineHeight: 1.6 }}>Your MyKad document is under admin review. Verified users get access to premium classes at a discount.</p>
      </Card>
      {[
        { icon: "📦", label: "Order History", sub: "3 orders placed" },
        { icon: "❤️", label: "Saved Classes", sub: "8 classes saved" },
        { icon: "💳", label: "Payment Methods", sub: "2 cards saved" },
        { icon: "🔔", label: "Notifications", sub: "All enabled" },
        { icon: "🔒", label: "Privacy & Security", sub: "2FA enabled" },
        { icon: "⚙️", label: "Settings", sub: "" },
      ].map(item => (
        <div key={item.label} className="card-hover" style={{
          display: "flex", alignItems: "center", gap: 14, padding: "14px 16px",
          background: "white", borderRadius: 12, marginBottom: 8,
          border: `1px solid ${DS.colors.sandDark}`,
        }}>
          <span style={{ fontSize: 22 }}>{item.icon}</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: 14 }}>{item.label}</p>
            {item.sub && <p style={{ fontSize: 12, color: DS.colors.charcoal, opacity: 0.5 }}>{item.sub}</p>}
          </div>
          <span style={{ color: DS.colors.charcoal, opacity: 0.3 }}>›</span>
        </div>
      ))}
      <div style={{ marginTop: 16 }}>
        <Btn variant="danger" fullWidth onClick={onLogout}>Sign Out</Btn>
      </div>
    </div>
  </div>
);

// ============================================================
// ADMIN SCREENS
// ============================================================

const AdminHeader = ({ title, subtitle }) => (
  <div style={{ background: "#1a0f2e", padding: "20px 16px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <h2 style={{ fontFamily: DS.fonts.display, fontSize: 22, color: "white" }}>{title}</h2>
        {subtitle && <p style={{ color: DS.colors.adminLight, fontSize: 12, opacity: 0.8 }}>{subtitle}</p>}
      </div>
      <div style={{ background: DS.colors.adminPurple, borderRadius: 10, padding: "6px 12px", fontSize: 12, color: "white", fontWeight: 700 }}>ADMIN</div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const stats = [
    { label: "Total Users", value: "1,247", icon: "👥", change: "+12%", color: DS.colors.adminPurple },
    { label: "Revenue Today", value: "RM2,485", icon: "💰", change: "+8%", color: DS.colors.success },
    { label: "Pending KYC", value: "34", icon: "🔐", change: "-3", color: DS.colors.clay },
    { label: "Active Classes", value: "28", icon: "🧘", change: "+2", color: DS.colors.sage },
  ];
  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <AdminHeader title="Admin Dashboard" subtitle="Praana Yoga Management System" />
      <div style={{ padding: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
          {stats.map(s => (
            <Card key={s.label} hover={false} style={{ borderLeft: `4px solid ${s.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 24 }}>{s.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: s.color, background: s.color + "22", padding: "2px 8px", borderRadius: 10 }}>{s.change}</span>
              </div>
              <p style={{ fontWeight: 700, fontSize: 22, color: DS.colors.charcoal, marginTop: 8, fontFamily: DS.fonts.display }}>{s.value}</p>
              <p style={{ fontSize: 11, color: DS.colors.charcoal, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</p>
            </Card>
          ))}
        </div>
        <Card hover={false} style={{ marginBottom: 16 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Revenue This Week</h3>
          <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 80 }}>
            {[40, 65, 45, 80, 70, 90, 75].map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", height: h * 0.8, background: `linear-gradient(to top, ${DS.colors.adminPurple}, ${DS.colors.adminLight})`, borderRadius: "4px 4px 0 0" }} />
                <span style={{ fontSize: 9, color: DS.colors.charcoal, opacity: 0.5 }}>{["M","T","W","T","F","S","S"][i]}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card hover={false}>
          <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Recent Orders</h3>
          {MOCK_ORDERS.map(o => (
            <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${DS.colors.sandDark}` }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: 13 }}>{o.id}</p>
                <p style={{ fontSize: 11, color: DS.colors.charcoal, opacity: 0.6 }}>{o.user} • {o.date}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: 700, fontSize: 13, color: DS.colors.sageDark }}>RM{o.total}</p>
                <Badge color={o.status === "Delivered" ? DS.colors.success : o.status === "Shipped" ? DS.colors.sage : DS.colors.gold} small>{o.status}</Badge>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

const AdminUsers = () => {
  const [kycFilter, setKycFilter] = useState("All");
  const filtered = kycFilter === "All" ? MOCK_USERS : MOCK_USERS.filter(u => u.kyc === kycFilter);
  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <AdminHeader title="User Management" subtitle={`${MOCK_USERS.length} total users`} />
      <div style={{ padding: 16 }}>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 16, paddingBottom: 4 }}>
          {["All", "Verified", "Pending", "Rejected"].map(f => (
            <button key={f} onClick={() => setKycFilter(f)} style={{
              whiteSpace: "nowrap", padding: "8px 16px", borderRadius: 20, border: "none",
              background: kycFilter === f ? DS.colors.adminPurple : DS.colors.sand,
              color: kycFilter === f ? "white" : DS.colors.charcoal,
              fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: DS.fonts.body,
            }}>{f}</button>
          ))}
        </div>
        {filtered.map(u => (
          <Card key={u.id} style={{ marginBottom: 10 }} hover={false}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Avatar name={u.name} size={44} color={u.role === "Admin" ? DS.colors.adminPurple : DS.colors.sage} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>{u.name}</p>
                  {u.role === "Admin" && <Badge color={DS.colors.adminPurple} small>Admin</Badge>}
                </div>
                <p style={{ fontSize: 12, color: DS.colors.charcoal, opacity: 0.6 }}>{u.email}</p>
              </div>
              <Badge
                color={u.kyc === "Verified" ? DS.colors.success : u.kyc === "Pending" ? DS.colors.gold : u.kyc === "N/A" ? DS.colors.adminPurple : DS.colors.error}
                small
              >{u.kyc}</Badge>
            </div>
            {u.kyc === "Pending" && (
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <Btn variant="primary" size="sm" style={{ flex: 1, background: DS.colors.success }}>✓ Approve KYC</Btn>
                <Btn variant="danger" size="sm" style={{ flex: 1 }}>✗ Reject</Btn>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

const AdminProducts = () => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [adding, setAdding] = useState(false);
  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <AdminHeader title="Product Management" subtitle={`${products.length} products`} />
      <div style={{ padding: 16 }}>
        <Btn variant="admin" fullWidth onClick={() => setAdding(!adding)} style={{ marginBottom: 16 }}>
          {adding ? "✕ Cancel" : "+ Add New Product"}
        </Btn>
        {adding && (
          <Card hover={false} style={{ marginBottom: 16, border: `2px solid ${DS.colors.adminPurple}` }}>
            <h3 style={{ fontWeight: 700, marginBottom: 14, color: DS.colors.adminPurple }}>New Product</h3>
            <Input label="Product Name" placeholder="e.g. Crystal Singing Bowl" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Input label="Price (RM)" type="number" placeholder="50" />
              <Input label="Stock" type="number" placeholder="50" />
            </div>
            <Input label="Category" placeholder="Accessories" />
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", marginBottom: 6, fontSize: 12, fontWeight: 700, color: DS.colors.sageDark, textTransform: "uppercase", letterSpacing: "0.8px" }}>Description</label>
              <textarea style={{ width: "100%", borderRadius: 12, padding: "12px 16px", border: `1.5px solid ${DS.colors.sandDark}`, resize: "none", minHeight: 60, fontFamily: DS.fonts.body, fontSize: 14 }} placeholder="Product description..." />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="admin" size="sm" style={{ flex: 1 }} onClick={() => setAdding(false)}>Save Product</Btn>
              <Btn variant="ghost" size="sm" onClick={() => setAdding(false)}>Cancel</Btn>
            </div>
          </Card>
        )}
        {products.map(p => (
          <Card key={p.id} style={{ marginBottom: 10, display: "flex", alignItems: "center", gap: 12 }} hover={false}>
            <div style={{ fontSize: 36 }}>{p.emoji}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 13 }}>{p.name}</p>
              <p style={{ fontSize: 12, color: DS.colors.charcoal, opacity: 0.6 }}>RM{p.price} • Stock: {p.stock}</p>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button style={{ background: DS.colors.sage + "22", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer" }}>✏️</button>
              <button onClick={() => setProducts(p2 => p2.filter(x => x.id !== p.id))} style={{ background: "#ffeaea", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer" }}>🗑️</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const AdminOrders = () => (
  <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
    <AdminHeader title="Orders & Payments" subtitle="Real-time transaction monitoring" />
    <div style={{ padding: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {[
          { label: "Today's Revenue", value: "RM640", color: DS.colors.success },
          { label: "Pending", value: "5", color: DS.colors.gold },
          { label: "Refunds", value: "RM40", color: DS.colors.error },
        ].map(s => (
          <Card key={s.label} hover={false} style={{ textAlign: "center", padding: 12 }}>
            <p style={{ fontWeight: 700, fontSize: 16, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 10, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</p>
          </Card>
        ))}
      </div>
      {MOCK_ORDERS.map(o => (
        <Card key={o.id} hover={false} style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <div>
              <p style={{ fontWeight: 700, fontSize: 14 }}>{o.id}</p>
              <p style={{ fontSize: 12, opacity: 0.6 }}>{o.user} • {o.date}</p>
            </div>
            <Badge
              color={o.status === "Delivered" ? DS.colors.success : o.status === "Shipped" ? DS.colors.sage : DS.colors.gold}
            >{o.status}</Badge>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, opacity: 0.7 }}>{o.items} item(s)</span>
            <span style={{ fontWeight: 700, fontSize: 16, color: DS.colors.sageDark }}>RM{o.total}</span>
          </div>
          {o.status !== "Delivered" && (
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <Btn variant="primary" size="sm">Update Status</Btn>
              <Btn variant="ghost" size="sm">Issue Refund</Btn>
            </div>
          )}
        </Card>
      ))}
    </div>
  </div>
);

const AdminKYC = () => {
  const pending = MOCK_USERS.filter(u => u.kyc === "Pending");
  return (
    <div className="screen" style={{ background: DS.colors.warm, minHeight: 680 }}>
      <AdminHeader title="KYC Verification" subtitle={`${pending.length} pending reviews`} />
      <div style={{ padding: 16 }}>
        <div style={{ background: "#fff8e1", border: `1px solid ${DS.colors.gold}`, borderRadius: 12, padding: 14, marginBottom: 16, fontSize: 13 }}>
          🔐 All documents are AES-256 encrypted. Access is logged and audited. PDPA compliant.
        </div>
        {MOCK_USERS.filter(u => u.kyc !== "N/A").map(u => (
          <Card key={u.id} hover={false} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
              <Avatar name={u.name} size={44} />
              <div>
                <p style={{ fontWeight: 700, fontSize: 14 }}>{u.name}</p>
                <p style={{ fontSize: 12, opacity: 0.6 }}>{u.email} • Joined {u.joined}</p>
              </div>
              <Badge
                color={u.kyc === "Verified" ? DS.colors.success : u.kyc === "Pending" ? DS.colors.gold : DS.colors.error}
              >{u.kyc}</Badge>
            </div>
            {u.kyc === "Pending" && (
              <>
                <div style={{ background: DS.colors.sand, borderRadius: 10, padding: 12, marginBottom: 10 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, marginBottom: 6, color: DS.colors.sageDark }}>Submitted Documents:</p>
                  <div style={{ display: "flex", gap: 8 }}>
                    <div style={{ flex: 1, background: "white", borderRadius: 8, padding: 8, textAlign: "center", fontSize: 11, opacity: 0.8 }}>📄 MyKad</div>
                    <div style={{ flex: 1, background: "white", borderRadius: 8, padding: 8, textAlign: "center", fontSize: 11, opacity: 0.8 }}>🏠 Address Proof</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn variant="primary" size="sm" style={{ flex: 1, background: DS.colors.success }}>✓ Approve</Btn>
                  <Btn variant="danger" size="sm" style={{ flex: 1 }}>✗ Reject</Btn>
                  <Btn variant="ghost" size="sm">View Docs</Btn>
                </div>
              </>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

// ============================================================
// ARCHITECTURE DOC PANEL
// ============================================================
const ArchPanel = ({ onClose }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
    <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: 20, padding: 28, maxWidth: 620, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 40px 80px rgba(0,0,0,0.4)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ fontFamily: DS.fonts.display, fontSize: 22, color: DS.colors.sageDark }}>🏗️ Architecture Overview (Malaysia)</h2>
        <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: DS.colors.charcoal }}>✕</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {[
          {
            title: "📱 Frontend — React Native",
            color: DS.colors.sage,
            items: ["React Native (Expo / bare workflow)", "React Navigation v6 (stack + tab)", "Zustand / Redux Toolkit (state)", "React Query (server state + caching)", "iPay88 React Native SDK", "react-native-video (HLS streaming)", "Expo SecureStore (token storage)", "React Hook Form + Zod (validation)"]
          },
          {
            title: "🔐 Auth & Security",
            color: DS.colors.adminPurple,
            items: ["JWT (access 15min + refresh 7d) via HTTP-only cookies", "bcrypt (rounds: 12) for password hashing", "Google OAuth 2.0 via Firebase Auth", "Role-based access: User / Admin (JWT claim)", "Admin detection: role in JWT → renders AdminLayout", "AES-256-GCM encryption for KYC documents", "Rate limiting: 5 attempts/15min on login", "HTTPS everywhere, Certificate Pinning"]
          },
          {
            title: "🗄️ Backend — Node.js / Express",
            color: DS.colors.clay,
            items: ["Node.js + Express (TypeScript)", "PostgreSQL (users, orders, products)", "MongoDB (yoga content, sessions)", "Redis (JWT blacklist, session cache)", "AWS S3 / DigitalOcean Spaces (KYC docs, images)", "Bull Queue (async KYC processing)", "Socket.io (live class notifications)", "REST + GraphQL (Apollo Server)"]
          },
          {
            title: "💳 Payment — iPay88 / Stripe",
            color: DS.colors.gold,
            items: ["iPay88 Order API → client-side checkout", "FPX, Touch'n'Go, GrabPay, Boost support", "Webhook signature verification (HMAC-SHA256)", "Transaction logs in PostgreSQL", "Refund API integration with audit trail", "PCI-DSS compliant: no card data on server"]
          },
          {
            title: "🎥 Video Streaming",
            color: DS.colors.sageDark,
            items: ["AWS CloudFront / Cloudflare CDN", "HLS (.m3u8) segmented streaming", "AES-128 HLS encryption per segment", "DRM: Widevine (Android) / FairPlay (iOS)", "Signed CDN URLs (15min expiry)", "react-native-video with DRM config"]
          },
          {
            title: "☁️ Infrastructure & DevOps",
            color: DS.colors.charcoal,
            items: ["AWS ECS Fargate / DigitalOcean Kubernetes", "RDS PostgreSQL Multi-AZ", "ElastiCache Redis cluster", "Cloudflare WAF (DDoS protection)", "GitHub Actions CI/CD pipeline", "Terraform IaC", "CloudWatch / Datadog monitoring", "Automated backups + point-in-time recovery"]
          },
          {
            title: "🇲🇾 Malaysia-Specific",
            color: DS.colors.adminPurple,
            items: ["PDPA (Personal Data Protection Act) compliance", "MyKad verification via MyEG API", "FPX bank integration (CIMB, Maybank, Public Bank)", "Bahasa Malaysia language support", "Malaysian Ringgit (RM) pricing", "Local CDN edge nodes (Kuala Lumpur, Penang)", "SMS OTP via local providers (Maxis API)"]
          },
        ].map(section => (
          <div key={section.title} style={{ border: `1px solid ${section.color}44`, borderRadius: 12, padding: 14 }}>
            <h3 style={{ fontWeight: 700, fontSize: 14, color: section.color, marginBottom: 8 }}>{section.title}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {section.items.map(item => (
                <span key={item} style={{ background: section.color + "15", color: DS.colors.charcoal, border: `1px solid ${section.color}33`, borderRadius: 8, padding: "3px 10px", fontSize: 11 }}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [authState, setAuthState] = useState("splash"); // splash | login | register | app
  const [role, setRole] = useState("user"); // user | admin
  const [screen, setScreen] = useState("home");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showArch, setShowArch] = useState(false);
  const [user] = useState({ name: "Nurul Aina", email: "nurul@example.com" });
  const adminUser = { name: "Admin", email: "admin@yogaapp.my" };

  const handleLogin = (r) => {
    setRole(r);
    setScreen(r === "admin" ? "admin-dashboard" : "home");
    setAuthState("app");
  };

  const isAdmin = role === "admin";

  const renderScreen = () => {
    if (showCart) return <CartScreen cart={cart} setCart={setCart} onBack={() => setShowCart(false)} />;
    switch (screen) {
      case "home": return <HomeScreen user={user} onNavigate={setScreen} />;
      case "classes": return <ClassesScreen onNavigate={setScreen} />;
      case "shop": return <ShopScreen cart={cart} setCart={setCart} />;
      case "progress": return <ProgressScreen />;
      case "profile": return <ProfileScreen user={user} onLogout={() => setAuthState("splash")} />;
      case "admin-dashboard": return <AdminDashboard />;
      case "admin-users": return <AdminUsers />;
      case "admin-products": return <AdminProducts />;
      case "admin-orders": return <AdminOrders />;
      case "admin-kyc": return <AdminKYC />;
      default: return <HomeScreen user={user} onNavigate={setScreen} />;
    }
  };

  return (
    <>
      <GlobalStyle />
      {showArch && <ArchPanel onClose={() => setShowArch(false)} />}
      <div style={{
        minHeight: "100vh", background: `radial-gradient(ellipse at 20% 50%, ${DS.colors.sageLight}44 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, ${DS.colors.clay}22 0%, transparent 50%), ${DS.colors.sandDark}`,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        flexDirection: "column", gap: 24,
      }}>
        {/* Title */}
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontFamily: DS.fonts.display, fontSize: 36, color: DS.colors.sageDark, marginBottom: 4 }}>Praana 🌸</h1>
          <p style={{ color: DS.colors.charcoal, opacity: 0.6, fontSize: 14 }}>Production-Ready Yoga App Architecture (Malaysia)</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
            {["React Native", "Node.js + PostgreSQL", "iPay88", "AWS CloudFront", "AES-256", "🇲🇾 PDPA"].map(t => <Badge key={t} color={DS.colors.sage} small>{t}</Badge>)}
          </div>
        </div>

        <div style={{ display: "flex", gap: 32, alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>
          {/* Phone */}
          <PhoneWrapper isAdmin={isAdmin}>
            {authState === "splash" && <SplashScreen onLogin={() => setAuthState("login")} onRegister={() => setAuthState("register")} />}
            {authState === "login" && <LoginScreen onSuccess={handleLogin} onBack={() => setAuthState("splash")} />}
            {authState === "register" && <RegisterScreen onSuccess={handleLogin} onBack={() => setAuthState("splash")} />}
            {authState === "app" && (
              <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <div style={{ flex: 1, overflowY: "auto" }}>{renderScreen()}</div>
                <BottomNav active={screen} onNavigate={s => { setShowCart(false); setScreen(s); }} isAdmin={isAdmin} />
              </div>
            )}
          </PhoneWrapper>

          {/* Side Panel */}
          <div style={{ maxWidth: 280, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "white", borderRadius: 16, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
              <h3 style={{ fontFamily: DS.fonts.display, fontSize: 16, color: DS.colors.sageDark, marginBottom: 12 }}>🎮 Interactive Demo</h3>
              <p style={{ fontSize: 13, color: DS.colors.charcoal, opacity: 0.7, marginBottom: 12, lineHeight: 1.6 }}>Click through all screens. Use the login below to switch between user and admin views.</p>
              <div style={{ background: DS.colors.sand, borderRadius: 10, padding: 10, marginBottom: 12, fontSize: 12 }}>
                <p><strong>👤 User:</strong> any@email.com / anypass</p>
                <p><strong>🛡️ Admin:</strong> admin@yogaapp.my / admin123</p>
              </div>
              {authState === "app" && (
                <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
                  <Btn variant={isAdmin ? "ghost" : "admin"} size="sm" fullWidth onClick={() => { setRole(isAdmin ? "user" : "admin"); setScreen(isAdmin ? "home" : "admin-dashboard"); }}>
                    Switch to {isAdmin ? "👤 User View" : "🛡️ Admin View"}
                  </Btn>
                  {!isAdmin && cart.length > 0 && (
                    <Btn variant="clay" size="sm" fullWidth onClick={() => setShowCart(true)}>
                      🛒 View Cart ({cart.reduce((a, b) => a + b.qty, 0)} items)
                    </Btn>
                  )}
                  <Btn variant="ghost" size="sm" fullWidth onClick={() => setAuthState("splash")}>Back to Login</Btn>
                </div>
              )}
            </div>
            <div style={{ background: "white", borderRadius: 16, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
              <h3 style={{ fontFamily: DS.fonts.display, fontSize: 16, color: DS.colors.sageDark, marginBottom: 10 }}>🏗️ Architecture</h3>
              <p style={{ fontSize: 12, color: DS.colors.charcoal, opacity: 0.7, lineHeight: 1.6, marginBottom: 12 }}>Full production stack with security, payments, streaming & admin panel tailored for Malaysia.</p>
              <Btn variant="primary" size="sm" fullWidth onClick={() => setShowArch(true)}>View Full Stack →</Btn>
            </div>
            <div style={{ background: "white", borderRadius: 16, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
              <h3 style={{ fontFamily: DS.fonts.display, fontSize: 16, color: DS.colors.sageDark, marginBottom: 10 }}>✅ Feature Coverage</h3>
              {[
                { label: "JWT Auth + OAuth", done: true },
                { label: "KYC with MyKad encryption", done: true },
                { label: "Yoga classes + video", done: true },
                { label: "E-commerce cart/shop", done: true },
                { label: "iPay88 / FPX checkout", done: true },
                { label: "Admin panel (same RN app)", done: true },
                { label: "Role-based layout switch", done: true },
                { label: "Progress tracking", done: true },
              ].map(f => (
                <div key={f.label} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, color: f.done ? DS.colors.success : DS.colors.charcoal }}>{f.done ? "✅" : "⬜"}</span>
                  <span style={{ fontSize: 12, color: DS.colors.charcoal }}>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
