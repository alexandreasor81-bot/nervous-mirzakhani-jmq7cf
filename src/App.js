import { useState, useEffect, useRef } from "react";

// ============================================================
// ENTRENÓS — Emotional Intelligence & Family Wellness App
// Full interactive prototype with all screens
// ============================================================

const COLORS = {
  obsidian: "#0D0D12",
  midnight: "#13131C",
  surface: "#1A1A28",
  elevated: "#222235",
  border: "#2E2E48",
  accent: "#C8A97E",
  accentSoft: "#D4BC96",
  accentDeep: "#A88A5C",
  rose: "#E8927C",
  sage: "#7EB5A6",
  lavender: "#9B8EC4",
  text: "#F0EDE8",
  textMuted: "#8A8799",
  textSoft: "#C4C0D4",
  success: "#6DB88A",
  warning: "#E8C17C",
  gradient1: "#1A1228",
  gradient2: "#12201A",
};

const FONTS = {
  display: "'Playfair Display', 'Georgia', serif",
  body: "'DM Sans', 'Helvetica Neue', sans-serif",
  mono: "'DM Mono', monospace",
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    background: ${COLORS.obsidian};
    font-family: ${FONTS.body};
    color: ${COLORS.text};
    min-height: 100vh;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${COLORS.midnight}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 2px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 0.6; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.04); }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
  }
  @keyframes breathe {
    0%, 100% { transform: scale(1); opacity: 0.8; }
    50% { transform: scale(1.15); opacity: 1; }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(30px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes ripple {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(4); opacity: 0; }
  }

  .fade-up { animation: fadeUp 0.6s ease forwards; }
  .fade-in { animation: fadeIn 0.4s ease forwards; }
  .slide-in { animation: slideIn 0.5s ease forwards; }
  
  .stagger-1 { animation-delay: 0.1s; opacity: 0; }
  .stagger-2 { animation-delay: 0.2s; opacity: 0; }
  .stagger-3 { animation-delay: 0.3s; opacity: 0; }
  .stagger-4 { animation-delay: 0.4s; opacity: 0; }
  .stagger-5 { animation-delay: 0.5s; opacity: 0; }

  .hover-lift {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    cursor: pointer;
  }
  .hover-lift:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(200, 169, 126, 0.15);
  }
  .hover-glow:hover {
    box-shadow: 0 0 20px rgba(200, 169, 126, 0.25);
  }
`;

// ============================================================
// SHARED COMPONENTS
// ============================================================

const Grain = () => (
  <div
    style={{
      position: "fixed",
      inset: 0,
      pointerEvents: "none",
      zIndex: 1000,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
      opacity: 0.4,
    }}
  />
);

const Logo = ({ size = 28, showText = true }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.rose})`,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 0 20px rgba(200,169,126,0.3)`,
        fontSize: size * 0.45,
        flexShrink: 0,
      }}
    >
      🌿
    </div>
    {showText && (
      <span
        style={{
          fontFamily: FONTS.display,
          fontWeight: 600,
          fontSize: size * 0.85,
          letterSpacing: "-0.02em",
          background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentSoft})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        EntrNós
      </span>
    )}
  </div>
);

const Button = ({
  children,
  variant = "primary",
  onClick,
  style = {},
  icon,
  disabled,
  size = "md",
}) => {
  const [pressed, setPressed] = useState(false);
  const sizes = {
    sm: { padding: "8px 16px", fontSize: 13 },
    md: { padding: "14px 24px", fontSize: 15 },
    lg: { padding: "18px 32px", fontSize: 16 },
  };
  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDeep})`,
      color: COLORS.obsidian,
      fontWeight: 600,
      boxShadow: pressed ? "none" : `0 4px 24px rgba(200,169,126,0.35)`,
    },
    secondary: {
      background: COLORS.elevated,
      color: COLORS.text,
      border: `1px solid ${COLORS.border}`,
      fontWeight: 500,
    },
    ghost: {
      background: "transparent",
      color: COLORS.accent,
      border: `1px solid ${COLORS.accent}30`,
    },
    danger: {
      background: `rgba(232,146,124,0.15)`,
      color: COLORS.rose,
      border: `1px solid ${COLORS.rose}40`,
    },
    sage: {
      background: `rgba(126,181,166,0.15)`,
      color: COLORS.sage,
      border: `1px solid ${COLORS.sage}40`,
    },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{
        ...sizes[size],
        borderRadius: 14,
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: FONTS.body,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        transition: "all 0.2s ease",
        transform: pressed ? "scale(0.97)" : "scale(1)",
        opacity: disabled ? 0.5 : 1,
        ...variants[variant],
        ...style,
      }}
    >
      {icon && <span style={{ fontSize: sizes[size].fontSize }}>{icon}</span>}
      {children}
    </button>
  );
};

const Card = ({
  children,
  style = {},
  glass = false,
  onClick,
  hover = false,
}) => (
  <div
    onClick={onClick}
    style={{
      background: glass ? "rgba(34,34,53,0.6)" : COLORS.elevated,
      backdropFilter: glass ? "blur(20px)" : "none",
      border: `1px solid ${COLORS.border}`,
      borderRadius: 20,
      padding: 20,
      transition: "all 0.2s ease",
      cursor: onClick ? "pointer" : "default",
      ...(hover ? { ":hover": { borderColor: COLORS.accent } } : {}),
      ...style,
    }}
  >
    {children}
  </div>
);

const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  icon,
}) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <label
        style={{
          fontSize: 13,
          color: COLORS.textMuted,
          fontWeight: 500,
          display: "block",
          marginBottom: 6,
          letterSpacing: "0.03em",
        }}
      >
        {label}
      </label>
    )}
    <div style={{ position: "relative" }}>
      {icon && (
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 16,
            color: COLORS.textMuted,
          }}
        >
          {icon}
        </span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          background: COLORS.surface,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 12,
          padding: icon ? "13px 14px 13px 42px" : "13px 16px",
          color: COLORS.text,
          fontFamily: FONTS.body,
          fontSize: 15,
          outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = COLORS.accent)}
        onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
      />
    </div>
  </div>
);

const Tag = ({ children, color = COLORS.accent }) => (
  <span
    style={{
      background: `${color}20`,
      color,
      border: `1px solid ${color}40`,
      borderRadius: 20,
      padding: "3px 10px",
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: "0.05em",
      textTransform: "uppercase",
    }}
  >
    {children}
  </span>
);

const Avatar = ({ name, size = 40, src }) => {
  const initials =
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";
  const hue = name ? (name.charCodeAt(0) * 17) % 360 : 200;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: src ? "transparent" : `hsl(${hue},40%,35%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.36,
        fontWeight: 600,
        color: "white",
        border: `2px solid ${COLORS.border}`,
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      {src ? (
        <img
          src={src}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          alt={name}
        />
      ) : (
        initials
      )}
    </div>
  );
};

const ProgressBar = ({ value, max = 100, color = COLORS.accent, label }) => (
  <div>
    {label && (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <span style={{ fontSize: 12, color: COLORS.textMuted }}>{label}</span>
        <span style={{ fontSize: 12, color: COLORS.accent, fontWeight: 600 }}>
          {Math.round((value / max) * 100)}%
        </span>
      </div>
    )}
    <div
      style={{
        height: 6,
        background: COLORS.surface,
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${(value / max) * 100}%`,
          borderRadius: 3,
          background: `linear-gradient(90deg, ${color}, ${color}99)`,
          transition: "width 1s ease",
        }}
      />
    </div>
  </div>
);

// ============================================================
// SCREENS
// ============================================================

// — ONBOARDING —
const OnboardingScreen = ({ onNext }) => {
  const [step, setStep] = useState(0);
  const slides = [
    {
      icon: "🌿",
      title: "Bem-vindo ao EntrNós",
      subtitle:
        "Um espaço seguro para famílias se entenderem, crescerem juntas e se reconectarem com amor.",
      color: COLORS.sage,
    },
    {
      icon: "💬",
      title: "Comunicação que transforma",
      subtitle:
        "Nossa IA terapêutica analisa conflitos com empatia e ajuda você a encontrar palavras que curam.",
      color: COLORS.lavender,
    },
    {
      icon: "❤️",
      title: "Um lar emocional digital",
      subtitle:
        "Diário emocional, check-ins do casal, radar de conexão — tudo em um único espaço íntimo.",
      color: COLORS.rose,
    },
    {
      icon: "🔒",
      title: "Privacidade e segurança",
      subtitle:
        "Seus dados são protegidos com criptografia. Apenas você e quem você convida tem acesso.",
      color: COLORS.accent,
    },
  ];

  const slide = slides[step];
  const isLast = step === slides.length - 1;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.obsidian,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background ambient */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${slide.color}08 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          transition: "background 0.8s ease",
        }}
      />

      <div
        style={{
          textAlign: "center",
          maxWidth: 380,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontSize: 80,
            marginBottom: 32,
            animation: "float 3s ease-in-out infinite",
            display: "inline-block",
          }}
        >
          {slide.icon}
        </div>

        <h1
          key={step}
          className="fade-up"
          style={{
            fontFamily: FONTS.display,
            fontSize: 30,
            fontWeight: 600,
            lineHeight: 1.25,
            marginBottom: 16,
            color: COLORS.text,
            letterSpacing: "-0.02em",
          }}
        >
          {slide.title}
        </h1>

        <p
          key={`s${step}`}
          className="fade-up stagger-2"
          style={{
            fontSize: 16,
            color: COLORS.textSoft,
            lineHeight: 1.7,
            marginBottom: 48,
          }}
        >
          {slide.subtitle}
        </p>

        {/* Dots */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 8,
            marginBottom: 40,
          }}
        >
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setStep(i)}
              style={{
                width: i === step ? 24 : 8,
                height: 8,
                borderRadius: 4,
                background: i === step ? slide.color : COLORS.border,
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        {isLast ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Button size="lg" onClick={onNext} style={{ width: "100%" }}>
              Começar gratuitamente
            </Button>
            <p style={{ fontSize: 12, color: COLORS.textMuted }}>
              30 dias grátis · Sem cartão necessário
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <button
              onClick={() => onNext()}
              style={{
                background: "none",
                border: "none",
                color: COLORS.textMuted,
                cursor: "pointer",
                fontFamily: FONTS.body,
                fontSize: 14,
              }}
            >
              Pular
            </button>
            <Button onClick={() => setStep((s) => s + 1)} icon="→">
              Próximo
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

// — AUTH —
const AuthScreen = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.obsidian,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 300,
          background: `linear-gradient(180deg, ${COLORS.gradient1} 0%, transparent 100%)`,
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: 400,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Logo size={36} />
          <p style={{ marginTop: 12, color: COLORS.textMuted, fontSize: 14 }}>
            {mode === "login"
              ? "Bem-vindo de volta"
              : "Crie sua conta gratuita"}
          </p>
        </div>

        <Card style={{ padding: 28 }}>
          {/* Social logins */}
          <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
            <Button
              variant="secondary"
              style={{ flex: 1, fontSize: 13 }}
              icon="🔵"
            >
              Google
            </Button>
            <Button
              variant="secondary"
              style={{ flex: 1, fontSize: 13 }}
              icon="🍎"
            >
              Apple
            </Button>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 24,
            }}
          >
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
            <span style={{ fontSize: 12, color: COLORS.textMuted }}>ou</span>
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
          </div>

          {mode === "register" && (
            <Input
              label="Nome completo"
              placeholder="Seu nome"
              value={name}
              onChange={setName}
              icon="👤"
            />
          )}
          <Input
            label="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChange={setEmail}
            type="email"
            icon="✉️"
          />
          <Input
            label="Senha"
            placeholder="••••••••"
            value={password}
            onChange={setPassword}
            type="password"
            icon="🔐"
          />

          {mode === "login" && (
            <div
              style={{ textAlign: "right", marginBottom: 16, marginTop: -8 }}
            >
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: COLORS.accent,
                  cursor: "pointer",
                  fontSize: 13,
                  fontFamily: FONTS.body,
                }}
              >
                Esqueci a senha
              </button>
            </div>
          )}

          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={loading}
            style={{ width: "100%", marginTop: 8 }}
          >
            {loading ? (
              <span
                style={{
                  animation: "spin 1s linear infinite",
                  display: "inline-block",
                }}
              >
                ⟳
              </span>
            ) : mode === "login" ? (
              "Entrar"
            ) : (
              "Criar conta"
            )}
          </Button>
        </Card>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <span style={{ color: COLORS.textMuted, fontSize: 14 }}>
            {mode === "login" ? "Não tem conta? " : "Já tem conta? "}
          </span>
          <button
            onClick={() =>
              setMode((m) => (m === "login" ? "register" : "login"))
            }
            style={{
              background: "none",
              border: "none",
              color: COLORS.accent,
              cursor: "pointer",
              fontFamily: FONTS.body,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {mode === "login" ? "Criar gratuitamente" : "Entrar"}
          </button>
        </div>

        {mode === "register" && (
          <p
            style={{
              textAlign: "center",
              marginTop: 16,
              fontSize: 11,
              color: COLORS.textMuted,
              lineHeight: 1.5,
            }}
          >
            Ao criar uma conta, você concorda com nossos
            <br />
            <span style={{ color: COLORS.accent }}>Termos de Uso</span> e{" "}
            <span style={{ color: COLORS.accent }}>
              Política de Privacidade
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

// — HOME —
const HomeScreen = ({ user, onNavigate }) => {
  const [greeting] = useState(() => {
    const h = new Date().getHours();
    if (h < 12) return "Bom dia";
    if (h < 18) return "Boa tarde";
    return "Boa noite";
  });

  const emotionCards = [
    { emoji: "😔", label: "Triste", color: "#6B7DB3" },
    { emoji: "😰", label: "Ansioso", color: "#9B8EC4" },
    { emoji: "😌", label: "Calmo", color: "#7EB5A6" },
    { emoji: "😊", label: "Feliz", color: "#C8A97E" },
    { emoji: "😤", label: "Frustrado", color: "#E8927C" },
    { emoji: "🥰", label: "Conectado", color: "#E8A0B4" },
  ];

  const quickActions = [
    { icon: "💬", label: "Chat IA", screen: "chat", color: COLORS.lavender },
    { icon: "📝", label: "Diário", screen: "diary", color: COLORS.sage },
    { icon: "🕊️", label: "Mediação", screen: "mediation", color: COLORS.rose },
    { icon: "📊", label: "Check-in", screen: "checkin", color: COLORS.accent },
  ];

  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [aiSuggestion, setAiSuggestion] = useState(null);

  const suggestions = {
    Triste:
      "Sua tristeza merece espaço. Que tal registrar o que você está sentindo agora no diário?",
    Ansioso:
      "Respira fundo. Três respirações lentas podem ajudar. Quer conversar sobre o que está te preocupando?",
    Calmo:
      "Que momento especial para uma conversa sincera com alguém que você ama 💚",
    Feliz:
      "Alegria compartilhada é alegria dobrada! Mande uma mensagem para alguém especial agora.",
    Frustrado:
      "Entendo que está difícil. Nossa IA de mediação pode ajudar a processar esse sentimento.",
    Conectado:
      "Que lindo! Que tal registrar esse momento especial no diário para lembrar depois?",
  };

  return (
    <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
      {/* Header */}
      <div
        className="fade-up"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 28,
        }}
      >
        <div>
          <p style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 4 }}>
            {greeting} ✨
          </p>
          <h1
            style={{
              fontFamily: FONTS.display,
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            {user.name.split(" ")[0]}
          </h1>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: COLORS.elevated,
                border: `1px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: 18,
              }}
              onClick={() => onNavigate("notifications")}
            >
              🔔
            </div>
            <div
              style={{
                position: "absolute",
                top: -4,
                right: -4,
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: COLORS.rose,
                border: `2px solid ${COLORS.obsidian}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 8,
                color: "white",
                fontWeight: 700,
              }}
            >
              3
            </div>
          </div>
          <div
            onClick={() => onNavigate("profile")}
            style={{ cursor: "pointer" }}
          >
            <Avatar name={user.name} size={40} />
          </div>
        </div>
      </div>

      {/* Connection Status */}
      <div className="fade-up stagger-1">
        <Card
          glass
          style={{
            marginBottom: 20,
            background: `linear-gradient(135deg, ${COLORS.elevated}, ${COLORS.surface})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 12,
                  color: COLORS.textMuted,
                  marginBottom: 4,
                }}
              >
                Conexão com
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex" }}>
                  <Avatar name="Ana Lima" size={32} />
                  <Avatar
                    name={user.name}
                    size={32}
                    style={{ marginLeft: -10 }}
                  />
                </div>
                <span style={{ fontWeight: 600, fontSize: 15 }}>Ana Lima</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 11, color: COLORS.textMuted }}>
                Conexão hoje
              </p>
              <p
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  fontFamily: FONTS.display,
                  color: COLORS.sage,
                }}
              >
                78%
              </p>
            </div>
          </div>
          <ProgressBar value={78} color={COLORS.sage} />
          <p style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 8 }}>
            💡 Vocês não conversaram hoje. Que tal enviar uma mensagem
            carinhosa?
          </p>
        </Card>
      </div>

      {/* Como você está hoje? */}
      <div className="fade-up stagger-2" style={{ marginBottom: 24 }}>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 600,
            marginBottom: 14,
            color: COLORS.textSoft,
          }}
        >
          Como você está agora?
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 10,
          }}
        >
          {emotionCards.map(({ emoji, label, color }) => (
            <div
              key={label}
              onClick={() => {
                setSelectedEmotion(label);
                setAiSuggestion(suggestions[label]);
              }}
              style={{
                background:
                  selectedEmotion === label ? `${color}25` : COLORS.elevated,
                border: `1px solid ${
                  selectedEmotion === label ? color : COLORS.border
                }`,
                borderRadius: 14,
                padding: "12px 8px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <div style={{ fontSize: 26, marginBottom: 4 }}>{emoji}</div>
              <p
                style={{
                  fontSize: 12,
                  color: selectedEmotion === label ? color : COLORS.textMuted,
                  fontWeight: selectedEmotion === label ? 600 : 400,
                }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
        {aiSuggestion && (
          <Card
            style={{
              marginTop: 12,
              background: `${COLORS.lavender}12`,
              borderColor: `${COLORS.lavender}30`,
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ fontSize: 20 }}>🤖</span>
              <p
                style={{
                  fontSize: 13,
                  color: COLORS.textSoft,
                  lineHeight: 1.6,
                }}
              >
                {aiSuggestion}
              </p>
            </div>
          </Card>
        )}
      </div>

      {/* Quick Actions */}
      <div className="fade-up stagger-3" style={{ marginBottom: 24 }}>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 600,
            marginBottom: 14,
            color: COLORS.textSoft,
          }}
        >
          Acesso rápido
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 10,
          }}
        >
          {quickActions.map(({ icon, label, screen, color }) => (
            <div
              key={screen}
              onClick={() => onNavigate(screen)}
              className="hover-lift"
              style={{
                background: `${color}12`,
                border: `1px solid ${color}30`,
                borderRadius: 16,
                padding: "16px 8px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
              <p style={{ fontSize: 11, color, fontWeight: 600 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Radar Card */}
      <div className="fade-up stagger-4" style={{ marginBottom: 24 }}>
        <Card
          onClick={() => onNavigate("radar")}
          style={{
            background: `linear-gradient(135deg, ${COLORS.elevated}, ${COLORS.surface})`,
            cursor: "pointer",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <Tag color={COLORS.warning}>⚠️ Alerta</Tag>
              <h3
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  marginTop: 8,
                  marginBottom: 4,
                }}
              >
                Radar Emocional
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: COLORS.textMuted,
                  lineHeight: 1.5,
                }}
              >
                Vocês tiveram pouca conexão emocional esta semana.
              </p>
            </div>
            <div style={{ fontSize: 40, marginLeft: 16 }}>📡</div>
          </div>
        </Card>
      </div>

      {/* Devocional */}
      <div className="fade-up stagger-5">
        <Card
          style={{
            background: `linear-gradient(135deg, rgba(200,169,126,0.08), rgba(200,169,126,0.03))`,
            borderColor: `${COLORS.accent}30`,
          }}
        >
          <Tag color={COLORS.accent}>Devocional do Dia</Tag>
          <p
            style={{
              fontFamily: FONTS.display,
              fontSize: 16,
              color: COLORS.text,
              lineHeight: 1.6,
              marginTop: 12,
              fontStyle: "italic",
            }}
          >
            "O amor é paciente, o amor é bondoso... tudo sofre, tudo crê, tudo
            espera, tudo suporta."
          </p>
          <p
            style={{
              fontSize: 12,
              color: COLORS.accent,
              marginTop: 8,
              fontWeight: 600,
            }}
          >
            — 1 Coríntios 13:4-7
          </p>
        </Card>
      </div>
    </div>
  );
};

// — AI CHAT —
const ChatScreen = ({ user }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "Olá, " +
        user.name.split(" ")[0] +
        " 💚 Sou sua assistente emocional. Estou aqui para ouvir, refletir e ajudar você a se comunicar com mais clareza e amor. Como você está se sentindo hoje?",
      time: "agora",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const aiResponses = [
    "Entendo o que você está sentindo. Essa é uma emoção válida e importante. Vamos explorar juntos o que está por trás disso — o que você acha que desencadeou esse sentimento?",
    "Obrigada por compartilhar isso comigo. Percebo que você está passando por um momento delicado. Na Terapia Cognitivo-Comportamental, chamamos isso de uma 'crença nuclear' que precisa ser revisada. Você consegue identificar um pensamento automático que acompanha esse sentimento?",
    "Isso me toca muito. Parece que há uma necessidade emocional não atendida aqui — talvez de ser visto, de ser ouvido ou de conexão. Você já tentou expressar essa necessidade diretamente para a pessoa envolvida?",
    "Às vezes, quando estamos no meio do conflito, é difícil enxergar a perspectiva do outro. Vamos tentar um exercício de empatia: se você fosse a outra pessoa nessa situação, como se sentiria?",
    "Você está fazendo algo muito corajoso ao trazer isso à tona. O simples ato de nomear o sentimento já é um passo enorme. Como seu corpo está respondendo a isso agora?",
  ];

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = {
      id: Date.now(),
      role: "user",
      content: input,
      time: "agora",
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));

    const aiMsg = {
      id: Date.now() + 1,
      role: "assistant",
      content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
      time: "agora",
    };
    setMessages((m) => [...m, aiMsg]);
    setTyping(false);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        paddingBottom: 80,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "20px 20px 16px",
          background: COLORS.midnight,
          borderBottom: `1px solid ${COLORS.border}`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: `linear-gradient(135deg, ${COLORS.lavender}30, ${COLORS.sage}30)`,
            border: `1px solid ${COLORS.lavender}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
          }}
        >
          🌿
        </div>
        <div>
          <p style={{ fontWeight: 600, fontSize: 16 }}>Assistente EntrNós</p>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: COLORS.success,
                animation: "pulse 2s infinite",
              }}
            />
            <p style={{ fontSize: 12, color: COLORS.sage }}>
              Online · Baseada em TCC e CNV
            </p>
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <div
            style={{
              width: 36,
              height: 36,
              background: COLORS.elevated,
              borderRadius: 10,
              border: `1px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            📋
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div
        style={{
          padding: "10px 20px",
          background: `${COLORS.lavender}10`,
          borderBottom: `1px solid ${COLORS.lavender}20`,
        }}
      >
        <p
          style={{ fontSize: 11, color: COLORS.lavender, textAlign: "center" }}
        >
          🛡️ Este espaço não substitui acompanhamento profissional. Em crises,
          procure um psicólogo.
        </p>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px" }}>
        {messages.map((msg, i) => (
          <div
            key={msg.id}
            className="fade-up"
            style={{
              display: "flex",
              flexDirection: msg.role === "user" ? "row-reverse" : "row",
              gap: 10,
              marginBottom: 20,
              animationDelay: `${i * 0.05}s`,
            }}
          >
            {msg.role === "assistant" && (
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  background: `${COLORS.lavender}20`,
                  border: `1px solid ${COLORS.lavender}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  flexShrink: 0,
                  alignSelf: "flex-end",
                }}
              >
                🌿
              </div>
            )}
            <div
              style={{
                maxWidth: "75%",
                background:
                  msg.role === "user"
                    ? `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDeep})`
                    : COLORS.elevated,
                color: msg.role === "user" ? COLORS.obsidian : COLORS.text,
                borderRadius:
                  msg.role === "user"
                    ? "18px 18px 4px 18px"
                    : "18px 18px 18px 4px",
                padding: "12px 16px",
                border:
                  msg.role === "assistant"
                    ? `1px solid ${COLORS.border}`
                    : "none",
              }}
            >
              <p style={{ fontSize: 14, lineHeight: 1.65 }}>{msg.content}</p>
              <p
                style={{
                  fontSize: 10,
                  opacity: 0.6,
                  marginTop: 6,
                  textAlign: msg.role === "user" ? "right" : "left",
                }}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}

        {typing && (
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                background: `${COLORS.lavender}20`,
                border: `1px solid ${COLORS.lavender}30`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              🌿
            </div>
            <div
              style={{
                background: COLORS.elevated,
                border: `1px solid ${COLORS.border}`,
                borderRadius: "18px 18px 18px 4px",
                padding: "14px 18px",
                display: "flex",
                gap: 4,
                alignItems: "center",
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: COLORS.lavender,
                    animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div
        style={{
          padding: "12px 16px 16px",
          background: COLORS.midnight,
          borderTop: `1px solid ${COLORS.border}`,
          display: "flex",
          gap: 10,
          alignItems: "flex-end",
        }}
      >
        <div style={{ flex: 1, position: "relative" }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="O que está no seu coração agora..."
            rows={1}
            style={{
              width: "100%",
              background: COLORS.elevated,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 16,
              padding: "12px 16px",
              color: COLORS.text,
              fontFamily: FONTS.body,
              fontSize: 14,
              resize: "none",
              outline: "none",
              lineHeight: 1.5,
              maxHeight: 120,
            }}
            onFocus={(e) => (e.target.style.borderColor = COLORS.lavender)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          />
        </div>
        <button
          onClick={sendMessage}
          style={{
            width: 46,
            height: 46,
            borderRadius: 14,
            border: "none",
            cursor: "pointer",
            background: input.trim()
              ? `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDeep})`
              : COLORS.elevated,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            transition: "all 0.2s ease",
            flexShrink: 0,
          }}
        >
          →
        </button>
      </div>
    </div>
  );
};

// — MEDIATION —
const MediationScreen = () => {
  const [step, setStep] = useState("intro");
  const [userASide, setUserASide] = useState("");
  const [userBSide, setUserBSide] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const mediationResults = [
    {
      summary: "Há uma necessidade de reconhecimento mútuo.",
      sideA: {
        emotion: "Sentimento de abandono emocional",
        need: "Presença e atenção do parceiro",
        suggestion:
          '"Quando você não responde, eu me sinto invisível. Preciso saber que sou importante para você."',
      },
      sideB: {
        emotion: "Sobrecarga e exaustão emocional",
        need: "Espaço para recarregar as energias",
        suggestion:
          '"Preciso de um tempo para me recuperar. Não é sobre você — é sobre minha capacidade de estar presente."',
      },
      path: "Conversem sobre os horários de conexão: quando cada um está disponível emocionalmente. Criar rituais pequenos e previsíveis pode ajudar ambos a se sentirem seguros.",
    },
  ];

  const analyze = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2500));
    setResult(mediationResults[0]);
    setStep("result");
    setLoading(false);
  };

  if (step === "intro")
    return (
      <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
        <div className="fade-up" style={{ marginBottom: 28 }}>
          <Tag color={COLORS.rose}>Mediação IA</Tag>
          <h1
            style={{
              fontFamily: FONTS.display,
              fontSize: 26,
              fontWeight: 600,
              marginTop: 10,
              marginBottom: 8,
              letterSpacing: "-0.02em",
            }}
          >
            Resolução de Conflitos
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.6 }}>
            Cada lado conta sua versão. Nossa IA analisa com empatia e encontra
            o caminho da reconciliação.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginBottom: 24,
          }}
        >
          {[
            { icon: "🧠", title: "Análise imparcial", desc: "Sem julgamentos" },
            { icon: "💚", title: "Foco na cura", desc: "Não na culpa" },
            { icon: "🗣️", title: "Comunicação", desc: "Não Violenta" },
            { icon: "🔒", title: "Privado", desc: "100% seguro" },
          ].map(({ icon, title, desc }) => (
            <Card key={title} style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
              <p style={{ fontWeight: 600, fontSize: 13 }}>{title}</p>
              <p style={{ fontSize: 12, color: COLORS.textMuted }}>{desc}</p>
            </Card>
          ))}
        </div>

        <Button
          size="lg"
          onClick={() => setStep("sides")}
          style={{ width: "100%" }}
          icon="🕊️"
        >
          Iniciar Mediação
        </Button>
      </div>
    );

  if (step === "sides")
    return (
      <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
        <div className="fade-up" style={{ marginBottom: 28 }}>
          <h1
            style={{
              fontFamily: FONTS.display,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: 8,
            }}
          >
            Cada lado tem sua voz
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.6 }}>
            Escreva como você se sentiu. Sem julgamentos, apenas honestidade.
          </p>
        </div>

        <Card style={{ marginBottom: 16, borderColor: `${COLORS.sage}40` }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <Avatar name="Você" size={32} />
            <p style={{ fontWeight: 600, color: COLORS.sage }}>Seu lado</p>
          </div>
          <textarea
            value={userASide}
            onChange={(e) => setUserASide(e.target.value)}
            placeholder="O que aconteceu do seu ponto de vista? Como você se sentiu? O que você precisava e não teve?..."
            style={{
              width: "100%",
              background: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 12,
              padding: 14,
              color: COLORS.text,
              fontFamily: FONTS.body,
              fontSize: 14,
              resize: "none",
              outline: "none",
              lineHeight: 1.6,
              minHeight: 100,
            }}
            onFocus={(e) => (e.target.style.borderColor = COLORS.sage)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          />
        </Card>

        <Card style={{ marginBottom: 24, borderColor: `${COLORS.rose}40` }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <Avatar name="Ana Lima" size={32} />
            <p style={{ fontWeight: 600, color: COLORS.rose }}>
              Perspectiva do outro
            </p>
          </div>
          <textarea
            value={userBSide}
            onChange={(e) => setUserBSide(e.target.value)}
            placeholder="Como você acha que a outra pessoa se sentiu? O que ela precisava? Tente escrever do ponto de vista dela..."
            style={{
              width: "100%",
              background: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 12,
              padding: 14,
              color: COLORS.text,
              fontFamily: FONTS.body,
              fontSize: 14,
              resize: "none",
              outline: "none",
              lineHeight: 1.6,
              minHeight: 100,
            }}
            onFocus={(e) => (e.target.style.borderColor = COLORS.rose)}
            onBlur={(e) => (e.target.style.borderColor = COLORS.border)}
          />
        </Card>

        <Button
          size="lg"
          onClick={analyze}
          disabled={loading || !userASide.trim()}
          style={{ width: "100%" }}
          icon={loading ? "⟳" : "🧠"}
        >
          {loading ? "Analisando com empatia..." : "Analisar conflito"}
        </Button>
      </div>
    );

  if (step === "result" && result)
    return (
      <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
        <div className="fade-up" style={{ marginBottom: 24 }}>
          <Tag color={COLORS.success}>✓ Análise concluída</Tag>
          <h1
            style={{
              fontFamily: FONTS.display,
              fontSize: 24,
              fontWeight: 600,
              marginTop: 10,
              letterSpacing: "-0.02em",
            }}
          >
            Perspectiva da IA
          </h1>
        </div>

        <Card
          style={{
            marginBottom: 16,
            background: `${COLORS.lavender}10`,
            borderColor: `${COLORS.lavender}30`,
          }}
        >
          <p style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 6 }}>
            Resumo
          </p>
          <p style={{ fontSize: 15, color: COLORS.text, lineHeight: 1.6 }}>
            {result.summary}
          </p>
        </Card>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginBottom: 16,
          }}
        >
          {[
            { label: "Seu lado", data: result.sideA, color: COLORS.sage },
            { label: "Lado deles", data: result.sideB, color: COLORS.rose },
          ].map(({ label, data, color }) => (
            <Card key={label} style={{ borderColor: `${color}30` }}>
              <p
                style={{
                  fontWeight: 600,
                  color,
                  fontSize: 13,
                  marginBottom: 10,
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontSize: 11,
                  color: COLORS.textMuted,
                  marginBottom: 4,
                }}
              >
                Sentimento
              </p>
              <p style={{ fontSize: 12, marginBottom: 8, lineHeight: 1.5 }}>
                {data.emotion}
              </p>
              <p
                style={{
                  fontSize: 11,
                  color: COLORS.textMuted,
                  marginBottom: 4,
                }}
              >
                Necessidade
              </p>
              <p style={{ fontSize: 12, lineHeight: 1.5 }}>{data.need}</p>
            </Card>
          ))}
        </div>

        <Card
          style={{
            marginBottom: 16,
            background: `${COLORS.sage}08`,
            borderColor: `${COLORS.sage}30`,
          }}
        >
          <p style={{ fontWeight: 600, color: COLORS.sage, marginBottom: 8 }}>
            💚 Caminho da reconciliação
          </p>
          <p style={{ fontSize: 13, color: COLORS.textSoft, lineHeight: 1.7 }}>
            {result.path}
          </p>
        </Card>

        <Card
          style={{
            marginBottom: 24,
            background: `${COLORS.accent}08`,
            borderColor: `${COLORS.accent}30`,
          }}
        >
          <p
            style={{ fontWeight: 600, color: COLORS.accent, marginBottom: 12 }}
          >
            💬 Sugestões de fala
          </p>
          <p style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>
            Para você dizer:
          </p>
          <p
            style={{
              fontSize: 13,
              fontStyle: "italic",
              color: COLORS.textSoft,
              lineHeight: 1.7,
              borderLeft: `2px solid ${COLORS.sage}`,
              paddingLeft: 12,
              marginBottom: 12,
            }}
          >
            {result.sideA.suggestion}
          </p>
          <p style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>
            Para sugerir a eles:
          </p>
          <p
            style={{
              fontSize: 13,
              fontStyle: "italic",
              color: COLORS.textSoft,
              lineHeight: 1.7,
              borderLeft: `2px solid ${COLORS.rose}`,
              paddingLeft: 12,
            }}
          >
            {result.sideB.suggestion}
          </p>
        </Card>

        <Button
          variant="secondary"
          onClick={() => {
            setStep("intro");
            setUserASide("");
            setUserBSide("");
            setResult(null);
          }}
          style={{ width: "100%" }}
        >
          Nova mediação
        </Button>
      </div>
    );

  return null;
};

// — DIARY —
const DiaryScreen = () => {
  const [entries, setEntries] = useState([
    {
      id: 1,
      date: "Hoje",
      emotion: "😌",
      intensity: 7,
      text: "Me senti mais calmo depois da conversa com Ana. Ainda há tensão, mas percebo uma abertura.",
      tags: ["casal", "esperança"],
      insight:
        "Padrão detectado: você se sente melhor após comunicação direta.",
    },
    {
      id: 2,
      date: "Ontem",
      emotion: "😤",
      intensity: 8,
      text: "Discussão sobre responsabilidades domésticas. Senti que não fui ouvido.",
      tags: ["conflito", "comunicação"],
      insight:
        "Gatilho recorrente: divisão de tarefas. Pode valer explorar com a IA.",
    },
  ]);
  const [writing, setWriting] = useState(false);
  const [newEntry, setNewEntry] = useState({
    text: "",
    emotion: "😌",
    intensity: 5,
  });

  const emotions = ["😔", "😰", "😌", "😊", "😤", "🥰", "😢", "🤔"];

  return (
    <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
      <div
        className="fade-up"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 28,
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: FONTS.display,
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: 4,
            }}
          >
            Diário Emocional
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: 13 }}>
            Seus sentimentos, seu espaço seguro
          </p>
        </div>
        <Button size="sm" onClick={() => setWriting(true)} icon="✏️">
          Novo
        </Button>
      </div>

      {writing && (
        <Card
          className="slide-in"
          style={{ marginBottom: 20, borderColor: `${COLORS.lavender}40` }}
        >
          <h3 style={{ fontWeight: 600, marginBottom: 16 }}>
            Como você está se sentindo?
          </h3>
          <div
            style={{
              display: "flex",
              gap: 8,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            {emotions.map((e) => (
              <button
                key={e}
                onClick={() => setNewEntry((n) => ({ ...n, emotion: e }))}
                style={{
                  fontSize: 22,
                  background:
                    newEntry.emotion === e
                      ? `${COLORS.lavender}30`
                      : "transparent",
                  border:
                    newEntry.emotion === e
                      ? `1px solid ${COLORS.lavender}`
                      : `1px solid ${COLORS.border}`,
                  borderRadius: 10,
                  padding: "6px 10px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {e}
              </button>
            ))}
          </div>
          <div style={{ marginBottom: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: 13, color: COLORS.textMuted }}>
                Intensidade
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: COLORS.lavender,
                  fontWeight: 600,
                }}
              >
                {newEntry.intensity}/10
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={newEntry.intensity}
              onChange={(e) =>
                setNewEntry((n) => ({ ...n, intensity: +e.target.value }))
              }
              style={{ width: "100%", accentColor: COLORS.lavender }}
            />
          </div>
          <textarea
            value={newEntry.text}
            onChange={(e) =>
              setNewEntry((n) => ({ ...n, text: e.target.value }))
            }
            placeholder="O que está na sua mente e no seu coração agora?..."
            style={{
              width: "100%",
              background: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 12,
              padding: 14,
              color: COLORS.text,
              fontFamily: FONTS.body,
              fontSize: 14,
              resize: "none",
              outline: "none",
              lineHeight: 1.6,
              minHeight: 80,
              marginBottom: 12,
            }}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <Button
              size="sm"
              onClick={() => {
                if (newEntry.text.trim()) {
                  setEntries((prev) => [
                    {
                      id: Date.now(),
                      date: "Agora",
                      ...newEntry,
                      tags: ["pessoal"],
                      insight: "A IA está analisando padrões...",
                    },
                    ...prev,
                  ]);
                  setNewEntry({ text: "", emotion: "😌", intensity: 5 });
                  setWriting(false);
                }
              }}
            >
              Salvar entrada
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setWriting(false)}
            >
              Cancelar
            </Button>
          </div>
        </Card>
      )}

      {/* Streak */}
      <Card
        style={{
          marginBottom: 20,
          background: `linear-gradient(135deg, ${COLORS.accent}12, ${COLORS.rose}08)`,
          borderColor: `${COLORS.accent}30`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[
            { num: "7", label: "Dias seguidos" },
            { num: "23", label: "Entradas" },
            { num: "3", label: "Insights" },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <p
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  fontFamily: FONTS.display,
                  color: COLORS.accent,
                }}
              >
                {num}
              </p>
              <p style={{ fontSize: 11, color: COLORS.textMuted }}>{label}</p>
            </div>
          ))}
        </div>
      </Card>

      {entries.map((entry, i) => (
        <Card
          key={entry.id}
          className="fade-up"
          style={{ marginBottom: 14, animationDelay: `${i * 0.1}s` }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 24 }}>{entry.emotion}</span>
              <div>
                <p style={{ fontWeight: 600, fontSize: 14 }}>{entry.date}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <div
                      key={n}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 1,
                        background:
                          n <= entry.intensity
                            ? COLORS.lavender
                            : COLORS.border,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>
              Intensidade: {entry.intensity}/10
            </span>
          </div>
          <p
            style={{
              fontSize: 14,
              color: COLORS.textSoft,
              lineHeight: 1.6,
              marginBottom: 10,
            }}
          >
            {entry.text}
          </p>
          <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
            {entry.tags.map((tag) => (
              <Tag key={tag} color={COLORS.lavender}>
                {tag}
              </Tag>
            ))}
          </div>
          <div
            style={{
              background: `${COLORS.lavender}10`,
              border: `1px solid ${COLORS.lavender}25`,
              borderRadius: 10,
              padding: 10,
            }}
          >
            <p style={{ fontSize: 12, color: COLORS.lavender }}>
              🤖 {entry.insight}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
};

// — CHECK-IN —
const CheckInScreen = () => {
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({
    connection: 6,
    stress: 4,
    communication: 7,
    love: 8,
  });

  const metrics = [
    {
      key: "connection",
      label: "Conexão emocional",
      icon: "🔗",
      color: COLORS.sage,
    },
    {
      key: "stress",
      label: "Nível de estresse",
      icon: "😰",
      color: COLORS.rose,
      inverted: true,
    },
    {
      key: "communication",
      label: "Qualidade da comunicação",
      icon: "💬",
      color: COLORS.lavender,
    },
    { key: "love", label: "Amor expresso", icon: "❤️", color: COLORS.accent },
  ];

  const weekData = [
    { day: "Seg", connection: 7, stress: 5, communication: 6 },
    { day: "Ter", connection: 5, stress: 8, communication: 4 },
    { day: "Qua", connection: 6, stress: 6, communication: 7 },
    { day: "Qui", connection: 8, stress: 3, communication: 8 },
    { day: "Sex", connection: 6, stress: 4, communication: 7 },
    { day: "Sáb", connection: 9, stress: 2, communication: 9 },
    {
      day: "Dom",
      connection: values.connection,
      stress: values.stress,
      communication: values.communication,
    },
  ];

  return (
    <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontFamily: FONTS.display,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            marginBottom: 4,
          }}
        >
          Check-in do Dia
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 13 }}>
          Avalie como está o relacionamento hoje
        </p>
      </div>

      {!submitted ? (
        <>
          {metrics.map(({ key, label, icon, color }) => (
            <Card key={key} className="fade-up" style={{ marginBottom: 14 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <span style={{ fontWeight: 500, fontSize: 14 }}>{label}</span>
                </div>
                <span
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    fontFamily: FONTS.display,
                    color,
                  }}
                >
                  {values[key]}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={values[key]}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [key]: +e.target.value }))
                }
                style={{ width: "100%", accentColor: color }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 6,
                }}
              >
                <span style={{ fontSize: 11, color: COLORS.textMuted }}>
                  Baixo
                </span>
                <span style={{ fontSize: 11, color: COLORS.textMuted }}>
                  Alto
                </span>
              </div>
            </Card>
          ))}
          <Button
            size="lg"
            onClick={() => setSubmitted(true)}
            style={{ width: "100%" }}
            icon="✓"
          >
            Registrar check-in
          </Button>
        </>
      ) : (
        <>
          <Card
            className="fade-up"
            style={{
              background: `${COLORS.success}12`,
              borderColor: `${COLORS.success}30`,
              marginBottom: 20,
              textAlign: "center",
              padding: 28,
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
            <p style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>
              Check-in registrado!
            </p>
            <p style={{ fontSize: 13, color: COLORS.textMuted }}>
              Ótimo hábito! Consistência transforma relacionamentos.
            </p>
          </Card>

          {/* Mini chart */}
          <Card style={{ marginBottom: 20 }}>
            <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>
              📈 Esta semana
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 6,
                height: 80,
              }}
            >
              {weekData.map(({ day, connection }, i) => (
                <div
                  key={day}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: `${connection * 7}px`,
                      background: i === 6 ? COLORS.sage : `${COLORS.sage}50`,
                      borderRadius: "4px 4px 0 0",
                      transition: "height 0.5s ease",
                    }}
                  />
                  <span style={{ fontSize: 9, color: COLORS.textMuted }}>
                    {day}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: COLORS.sage,
                  marginTop: 3,
                }}
              />
              <span style={{ fontSize: 11, color: COLORS.textMuted }}>
                Conexão emocional
              </span>
            </div>
          </Card>

          <Button
            variant="secondary"
            onClick={() => setSubmitted(false)}
            style={{ width: "100%" }}
          >
            Ver detalhes completos
          </Button>
        </>
      )}
    </div>
  );
};

// — RADAR —
const RadarScreen = () => {
  const alerts = [
    {
      icon: "💬",
      title: "Comunicação baixa",
      desc: "Apenas 2 conversas significativas nos últimos 7 dias.",
      level: "warning",
      color: COLORS.warning,
    },
    {
      icon: "😴",
      title: "Afastamento emocional",
      desc: "Nenhum check-in conjunto nos últimos 3 dias.",
      level: "alert",
      color: COLORS.rose,
    },
    {
      icon: "📈",
      title: "Melhora detectada",
      desc: "A qualidade da comunicação subiu 15% esta semana.",
      level: "good",
      color: COLORS.success,
    },
  ];

  const patterns = [
    { label: "Conflitos", value: 3, max: 10, color: COLORS.rose },
    { label: "Conexão", value: 6, max: 10, color: COLORS.sage },
    { label: "Comunicação", value: 7, max: 10, color: COLORS.lavender },
    { label: "Intimidade", value: 5, max: 10, color: COLORS.accent },
    { label: "Estresse", value: 4, max: 10, color: COLORS.warning },
  ];

  return (
    <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontFamily: FONTS.display,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            marginBottom: 4,
          }}
        >
          Radar Emocional
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 13 }}>
          Padrões detectados pela IA no seu relacionamento
        </p>
      </div>

      {/* Score */}
      <Card
        className="fade-up stagger-1"
        style={{
          marginBottom: 20,
          background: `linear-gradient(135deg, ${COLORS.elevated}, ${COLORS.surface})`,
          textAlign: "center",
          padding: 28,
        }}
      >
        <p style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 8 }}>
          Score de Saúde do Relacionamento
        </p>
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: "50%",
            margin: "0 auto 12px",
            background: `conic-gradient(${COLORS.sage} 0% 63%, ${COLORS.border} 63% 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 30px ${COLORS.sage}30`,
          }}
        >
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: "50%",
              background: COLORS.elevated,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                fontFamily: FONTS.display,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.sage,
              }}
            >
              63
            </p>
          </div>
        </div>
        <p style={{ fontSize: 13, color: COLORS.textSoft }}>
          Há espaço para crescer juntos 💚
        </p>
      </Card>

      {/* Patterns */}
      <Card className="fade-up stagger-2" style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>
          Dimensões do relacionamento
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {patterns.map(({ label, value, max, color }) => (
            <div key={label}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 13, color: COLORS.textSoft }}>
                  {label}
                </span>
                <span style={{ fontSize: 13, color, fontWeight: 600 }}>
                  {value}/{max}
                </span>
              </div>
              <ProgressBar value={value} max={max} color={color} />
            </div>
          ))}
        </div>
      </Card>

      {/* Alerts */}
      <div className="fade-up stagger-3">
        <p
          style={{
            fontWeight: 600,
            fontSize: 14,
            marginBottom: 14,
            color: COLORS.textSoft,
          }}
        >
          Alertas e observações
        </p>
        {alerts.map(({ icon, title, desc, color }) => (
          <Card
            key={title}
            style={{
              marginBottom: 12,
              borderColor: `${color}30`,
              background: `${color}06`,
            }}
          >
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ fontSize: 22 }}>{icon}</span>
              <div>
                <p
                  style={{
                    fontWeight: 600,
                    fontSize: 14,
                    color,
                    marginBottom: 4,
                  }}
                >
                  {title}
                </p>
                <p
                  style={{
                    fontSize: 13,
                    color: COLORS.textMuted,
                    lineHeight: 1.5,
                  }}
                >
                  {desc}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// — SUBSCRIPTION —
const SubscriptionScreen = ({ onClose }) => {
  const [selected, setSelected] = useState("mensal");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const features = [
    "IA terapêutica ilimitada",
    "Mediação de conflitos",
    "Núcleo familiar completo",
    "Diário emocional com insights",
    "Radar emocional semanal",
    "Check-in de casal",
    "Devocional familiar",
    "Notificações inteligentes",
    "Histórico completo",
  ];

  if (success)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: COLORS.obsidian,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 32,
          textAlign: "center",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 72,
              marginBottom: 20,
              animation: "float 3s ease-in-out infinite",
            }}
          >
            🎉
          </div>
          <h1
            style={{
              fontFamily: FONTS.display,
              fontSize: 28,
              fontWeight: 600,
              marginBottom: 12,
            }}
          >
            Bem-vindo ao Premium!
          </h1>
          <p
            style={{
              color: COLORS.textMuted,
              fontSize: 15,
              lineHeight: 1.6,
              marginBottom: 28,
            }}
          >
            Seu acesso completo ao EntrNós foi ativado.
            <br />
            Que essa jornada transforme seu lar.
          </p>
          <Button size="lg" onClick={onClose} style={{ width: "100%" }}>
            Começar agora
          </Button>
        </div>
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.obsidian,
        padding: "32px 20px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -100,
          left: -100,
          right: -100,
          height: 400,
          background: `radial-gradient(ellipse, ${COLORS.accent}12 0%, transparent 70%)`,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          className="fade-up"
          style={{ textAlign: "center", marginBottom: 32 }}
        >
          <Tag color={COLORS.accent}>✨ EntrNós Premium</Tag>
          <h1
            style={{
              fontFamily: FONTS.display,
              fontSize: 28,
              fontWeight: 600,
              marginTop: 12,
              marginBottom: 8,
              letterSpacing: "-0.02em",
            }}
          >
            Invista no seu lar
          </h1>
          <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.6 }}>
            Menos que um café por semana para transformar
            <br />
            seus relacionamentos mais importantes.
          </p>
        </div>

        {/* Plans */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginBottom: 24,
          }}
        >
          {[
            {
              id: "mensal",
              label: "Mensal",
              price: "R$49,90",
              period: "/mês",
              badge: null,
            },
            {
              id: "anual",
              label: "Anual",
              price: "R$29,90",
              period: "/mês",
              badge: "40% off",
            },
          ].map(({ id, label, price, period, badge }) => (
            <div
              key={id}
              onClick={() => setSelected(id)}
              style={{
                background:
                  selected === id ? `${COLORS.accent}12` : COLORS.elevated,
                border: `2px solid ${
                  selected === id ? COLORS.accent : COLORS.border
                }`,
                borderRadius: 18,
                padding: 18,
                cursor: "pointer",
                transition: "all 0.2s ease",
                textAlign: "center",
                position: "relative",
              }}
            >
              {badge && (
                <div
                  style={{
                    position: "absolute",
                    top: -10,
                    right: 12,
                    background: COLORS.rose,
                    borderRadius: 10,
                    padding: "2px 8px",
                    fontSize: 11,
                    fontWeight: 700,
                    color: COLORS.obsidian,
                  }}
                >
                  {badge}
                </div>
              )}
              <p
                style={{
                  fontWeight: 600,
                  fontSize: 13,
                  color: COLORS.textMuted,
                  marginBottom: 6,
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 22,
                  fontWeight: 700,
                  color: selected === id ? COLORS.accent : COLORS.text,
                }}
              >
                {price}
              </p>
              <p style={{ fontSize: 11, color: COLORS.textMuted }}>
                {period} · por família
              </p>
            </div>
          ))}
        </div>

        {/* Features */}
        <Card className="fade-up stagger-2" style={{ marginBottom: 24 }}>
          <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>
            Tudo incluído no Premium
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {features.map((f) => (
              <div
                key={f}
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: `${COLORS.success}20`,
                    border: `1px solid ${COLORS.success}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    color: COLORS.success,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </div>
                <span style={{ fontSize: 14, color: COLORS.textSoft }}>
                  {f}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Button
          size="lg"
          onClick={() => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              setSuccess(true);
            }, 2000);
          }}
          disabled={loading}
          style={{ width: "100%", marginBottom: 12 }}
          icon={loading ? "⟳" : "💳"}
        >
          {loading
            ? "Processando..."
            : selected === "mensal"
            ? "Assinar por R$49,90/mês"
            : "Assinar por R$358,80/ano"}
        </Button>

        <p
          style={{
            textAlign: "center",
            fontSize: 12,
            color: COLORS.textMuted,
            lineHeight: 1.6,
          }}
        >
          Cancele quando quiser · Sem multa · Dados protegidos
          <br />
          <span style={{ color: COLORS.accent }}>
            Garantia de 7 dias ou seu dinheiro de volta
          </span>
        </p>
      </div>
    </div>
  );
};

// — FAMILY NUCLEUS —
const FamilyScreen = () => {
  const [showInvite, setShowInvite] = useState(false);
  const members = [
    {
      name: "Carlos Silva",
      role: "Você",
      emoji: "👤",
      status: "online",
      joined: "Criador",
    },
    {
      name: "Ana Lima",
      role: "Parceiro(a)",
      emoji: "💑",
      status: "online",
      joined: "há 2 dias",
    },
    {
      name: "Pedro Silva",
      role: "Filho",
      emoji: "👦",
      status: "offline",
      joined: "há 5 dias",
    },
  ];

  return (
    <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontFamily: FONTS.display,
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            marginBottom: 4,
          }}
        >
          Núcleo Familiar
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 13 }}>
          Família Silva · 3 membros
        </p>
      </div>

      <Card
        className="fade-up stagger-1"
        style={{
          marginBottom: 20,
          background: `linear-gradient(135deg, ${COLORS.elevated}, ${COLORS.surface})`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[
            { n: "3", l: "Membros" },
            { n: "14", l: "Dias juntos" },
            { n: "87%", l: "Engajamento" },
          ].map(({ n, l }) => (
            <div key={l} style={{ textAlign: "center" }}>
              <p
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.accent,
                }}
              >
                {n}
              </p>
              <p style={{ fontSize: 11, color: COLORS.textMuted }}>{l}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="fade-up stagger-2" style={{ marginBottom: 20 }}>
        {members.map((m, i) => (
          <Card
            key={m.name}
            style={{
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div style={{ position: "relative" }}>
              <Avatar name={m.name} size={48} />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background:
                    m.status === "online" ? COLORS.success : COLORS.border,
                  border: `2px solid ${COLORS.elevated}`,
                }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: 15 }}>{m.name}</p>
              <p style={{ fontSize: 12, color: COLORS.textMuted }}>
                {m.role} · {m.joined}
              </p>
            </div>
            <Tag
              color={m.status === "online" ? COLORS.success : COLORS.textMuted}
            >
              {m.status === "online" ? "Online" : "Offline"}
            </Tag>
          </Card>
        ))}
      </div>

      <Button
        variant="secondary"
        onClick={() => setShowInvite(!showInvite)}
        style={{ width: "100%", marginBottom: 12 }}
        icon="+"
      >
        Convidar membro
      </Button>

      {showInvite && (
        <Card
          className="slide-in"
          style={{ borderColor: `${COLORS.accent}40` }}
        >
          <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>
            Convidar para o núcleo
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginBottom: 12,
            }}
          >
            {[
              { icon: "🔗", label: "Link de convite" },
              { icon: "📱", label: "QR Code" },
              { icon: "📧", label: "Por e-mail" },
              { icon: "#️⃣", label: "Código" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                style={{
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 12,
                  padding: "12px 8px",
                  textAlign: "center",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
                <p style={{ fontSize: 12, color: COLORS.textMuted }}>{label}</p>
              </div>
            ))}
          </div>
          <div
            style={{
              background: COLORS.surface,
              border: `1px dashed ${COLORS.accent}`,
              borderRadius: 12,
              padding: 14,
              textAlign: "center",
            }}
          >
            <p
              style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 4 }}
            >
              Código do núcleo
            </p>
            <p
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.accent,
                letterSpacing: "0.15em",
              }}
            >
              ENS-4827
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};

// — PROFILE —
const ProfileScreen = ({ user, onNavigate }) => {
  return (
    <div style={{ padding: "24px 20px", paddingBottom: 100 }}>
      {/* Header */}
      <div
        className="fade-up"
        style={{ textAlign: "center", marginBottom: 28 }}
      >
        <div
          style={{
            position: "relative",
            display: "inline-block",
            marginBottom: 16,
          }}
        >
          <Avatar name={user.name} size={80} />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: COLORS.accent,
              border: `2px solid ${COLORS.obsidian}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            ✏️
          </div>
        </div>
        <h1
          style={{
            fontFamily: FONTS.display,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          {user.name}
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 13 }}>{user.email}</p>
        <div style={{ marginTop: 10 }}>
          <Tag color={COLORS.accent}>✨ Premium ativo</Tag>
        </div>
      </div>

      {/* Stats */}
      <Card className="fade-up stagger-1" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[
            { n: "23", l: "Dias ativos" },
            { n: "7", l: "Entradas" },
            { n: "12", l: "Check-ins" },
          ].map(({ n, l }) => (
            <div key={l} style={{ textAlign: "center" }}>
              <p
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.accent,
                }}
              >
                {n}
              </p>
              <p style={{ fontSize: 11, color: COLORS.textMuted }}>{l}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Menu */}
      {[
        { icon: "👨‍👩‍👧", label: "Núcleo Familiar", screen: "family", badge: "3" },
        { icon: "🔔", label: "Notificações", screen: "notifications" },
        {
          icon: "💳",
          label: "Assinatura Premium",
          screen: "subscription",
          badge: "Ativo",
        },
        { icon: "🔒", label: "Privacidade", screen: null },
        { icon: "🌙", label: "Tema escuro", screen: null, toggle: true },
        { icon: "❓", label: "Ajuda & Suporte", screen: null },
        { icon: "📤", label: "Sair", screen: "logout", danger: true },
      ].map(({ icon, label, screen, badge, toggle, danger }) => (
        <div
          key={label}
          className="fade-up hover-lift"
          onClick={() => screen && onNavigate(screen)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 0",
            borderBottom: `1px solid ${COLORS.border}50`,
            cursor: screen ? "pointer" : "default",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              background: danger ? `${COLORS.rose}15` : COLORS.elevated,
              border: `1px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            {icon}
          </div>
          <span
            style={{
              flex: 1,
              fontSize: 15,
              color: danger ? COLORS.rose : COLORS.text,
            }}
          >
            {label}
          </span>
          {badge && (
            <Tag color={badge === "Ativo" ? COLORS.success : COLORS.lavender}>
              {badge}
            </Tag>
          )}
          {toggle && (
            <div
              style={{
                width: 40,
                height: 22,
                borderRadius: 11,
                background: COLORS.accent,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: 2,
                  top: 2,
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "white",
                }}
              />
            </div>
          )}
          {!badge && !toggle && (
            <span style={{ color: COLORS.textMuted, fontSize: 16 }}>›</span>
          )}
        </div>
      ))}
    </div>
  );
};

// ============================================================
// BOTTOM NAVIGATION
// ============================================================
const BottomNav = ({ active, onNavigate }) => {
  const tabs = [
    { id: "home", icon: "🏠", label: "Início" },
    { id: "chat", icon: "💬", label: "IA Chat" },
    { id: "family", icon: "👨‍👩‍👧", label: "Família" },
    { id: "diary", icon: "📝", label: "Diário" },
    { id: "profile", icon: "👤", label: "Perfil" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: COLORS.midnight,
        borderTop: `1px solid ${COLORS.border}`,
        padding: "8px 0 16px",
        display: "flex",
        justifyContent: "space-around",
        backdropFilter: "blur(20px)",
        zIndex: 100,
        maxWidth: 420,
        margin: "0 auto",
      }}
    >
      {tabs.map(({ id, icon, label }) => (
        <button
          key={id}
          onClick={() => onNavigate(id)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            padding: "4px 12px",
            transition: "all 0.2s ease",
          }}
        >
          <div
            style={{
              fontSize: 22,
              transition: "transform 0.2s ease",
              transform: active === id ? "scale(1.15)" : "scale(1)",
              filter: active !== id ? "grayscale(60%) opacity(0.5)" : "none",
            }}
          >
            {icon}
          </div>
          <span
            style={{
              fontSize: 10,
              fontWeight: active === id ? 600 : 400,
              color: active === id ? COLORS.accent : COLORS.textMuted,
              transition: "color 0.2s ease",
            }}
          >
            {label}
          </span>
          {active === id && (
            <div
              style={{
                position: "absolute",
                bottom: 6,
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: COLORS.accent,
              }}
            />
          )}
        </button>
      ))}
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
const MOCK_USER = {
  name: "Carlos Silva",
  email: "carlos@email.com",
  premium: true,
};

export default function EntreNosApp() {
  const [appState, setAppState] = useState("onboarding"); // onboarding | auth | app
  const [screen, setScreen] = useState("home");
  const [user] = useState(MOCK_USER);

  const navigate = (s) => {
    if (s === "logout") {
      setAppState("auth");
      return;
    }
    setScreen(s);
  };

  if (appState === "onboarding")
    return (
      <>
        <style>{globalStyles}</style>
        <Grain />
        <OnboardingScreen onNext={() => setAppState("auth")} />
      </>
    );

  if (appState === "auth")
    return (
      <>
        <style>{globalStyles}</style>
        <Grain />
        <AuthScreen onLogin={() => setAppState("app")} />
      </>
    );

  // APP
  const screens = {
    home: <HomeScreen user={user} onNavigate={navigate} />,
    chat: <ChatScreen user={user} />,
    family: <FamilyScreen />,
    diary: <DiaryScreen />,
    checkin: <CheckInScreen />,
    radar: <RadarScreen />,
    mediation: <MediationScreen />,
    subscription: <SubscriptionScreen onClose={() => navigate("home")} />,
    profile: <ProfileScreen user={user} onNavigate={navigate} />,
  };

  const noNavScreens = ["subscription"];

  return (
    <>
      <style>{globalStyles}</style>
      <Grain />
      <div
        style={{
          maxWidth: 420,
          margin: "0 auto",
          minHeight: "100vh",
          background: COLORS.obsidian,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ minHeight: "100vh", overflowY: "auto" }}>
          {screens[screen] || screens.home}
        </div>
        {!noNavScreens.includes(screen) && (
          <BottomNav active={screen} onNavigate={navigate} />
        )}
      </div>
    </>
  );
}
