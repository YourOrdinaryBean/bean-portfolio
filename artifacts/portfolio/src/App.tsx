import { useEffect, useRef, useState } from "react";
import { FaYoutube, FaTiktok, FaDiscord } from "react-icons/fa";
import { ChevronRight } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

/* ── Floating particles canvas ──────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.8 + 0.3,
      speed: Math.random() * 0.35 + 0.08,
      opacity: Math.random() * 0.35 + 0.05,
      drift: (Math.random() - 0.5) * 0.25,
      hue: Math.random() > 0.6 ? "74,222,128" : "96,165,250", // green or blue
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.opacity})`;
        ctx.fill();
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < -5) p.x = canvas.width + 5;
        if (p.x > canvas.width + 5) p.x = -5;
      }
      animId = requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      position: "fixed",
      top: 0, left: 0,
      width: "100%", height: "100%",
      pointerEvents: "none",
      zIndex: 0,
    }} />
  );
}

/* ── Typewriter text ────────────────────────────────────── */
function Typewriter({ text, delay = 600, speed = 38 }: { text: string; delay?: number; speed?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const start = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(start);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const iv = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(iv);
      }
    }, speed);
    return () => clearInterval(iv);
  }, [started, text, speed]);

  return (
    <span>
      {displayed}
      {!done && <span className="cursor-blink">|</span>}
    </span>
  );
}

/* ── One-direction gradient scroll via JS ───────────────── */
function useGradientScroll(ref: React.RefObject<HTMLElement>, speed = 28) {
  useEffect(() => {
    let pos = 0;
    let last = 0;
    let animId: number;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      pos -= speed * dt; // move left → gradient appears to flow right

      if (ref.current) {
        const tileW = ref.current.offsetWidth * 2; // background-size: 200%
        if (pos < -tileW * 20) pos += tileW; // prevent float drift, stays seamless
        ref.current.style.backgroundPositionX = `${pos}px`;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [ref, speed]);
}

/* ── Tag pill ───────────────────────────────────────────── */
function Tag({ label }: { label: string }) {
  return <span className="tag-pill">{label}</span>;
}

/* ── Social row with 3-D tilt on hover ─────────────────── */
interface SocialRowProps {
  href: string;
  icon: React.ReactNode;
  iconBg: string;
  iconGlow?: string;
  platform: string;
  handle: string;
}

function SocialRow({ href, icon, iconBg, iconGlow, platform, handle }: SocialRowProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x: rx, y: ry });
  };

  const onLeave = () => { setTilt({ x: 0, y: 0 }); setHovered(false); };
  const onEnter = () => setHovered(true);

  const ease = tilt.x === 0 && tilt.y === 0 ? "0.45s ease" : "0.08s ease";

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="social-row"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onMouseEnter={onEnter}
      style={{
        transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${hovered ? "translateX(4px)" : ""}`,
        transition: `transform ${ease}, background 0.2s, border-color 0.2s, box-shadow 0.2s`,
      }}
    >
      <div style={{
        width: "42px",
        height: "42px",
        borderRadius: "11px",
        background: iconBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontSize: "20px",
        color: "#fff",
        boxShadow: hovered && iconGlow ? `0 0 18px ${iconGlow}` : "none",
        transition: "box-shadow 0.25s",
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ color: "#fff", fontWeight: 600, fontSize: "15px", lineHeight: 1.3 }}>{platform}</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", marginTop: "2px" }}>{handle}</div>
      </div>
      <ChevronRight
        size={17}
        style={{
          flexShrink: 0,
          color: hovered ? "rgba(74,222,128,0.7)" : "rgba(255,255,255,0.22)",
          transition: "color 0.2s, transform 0.2s",
          transform: hovered ? "translateX(3px)" : "none",
        }}
      />
    </a>
  );
}

/* ── Main page ──────────────────────────────────────────── */
export default function App() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  useGradientScroll(nameRef);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "64px 20px 48px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      position: "relative",
    }}>

      <ParticleCanvas />

      {/* Faint top ambient */}
      <div style={{
        position: "fixed",
        top: 0, left: "50%",
        transform: "translateX(-50%)",
        width: "700px", height: "260px",
        background: "radial-gradient(ellipse at top, rgba(74,222,128,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      <div style={{
        width: "100%",
        maxWidth: "440px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
      }}>

        {/* Profile picture with spinning rainbow border */}
        <div className="fade-in-1 pfp-outer" style={{ marginBottom: "20px" }}>
          <div className="pfp-spin-bg" />
          <img
            src={`${BASE}pfp.png`}
            alt="Bean"
            className="pfp-img"
          />
        </div>

        {/* Name with animated gradient */}
        <h1 ref={nameRef} className="fade-in-2 name-gradient" style={{
          fontWeight: 800,
          fontSize: "30px",
          margin: "0 0 8px",
          letterSpacing: "-0.5px",
        }}>
          Bean
        </h1>

        {/* Status dot + typewriter subtitle */}
        <div className="fade-in-2" style={{
          display: "flex",
          alignItems: "center",
          gap: "7px",
          marginBottom: "20px",
        }}>
          <span className="status-dot" />
          <p style={{
            color: "rgba(255,255,255,0.35)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1.6px",
            textTransform: "uppercase",
            margin: 0,
          }}>
            <Typewriter text="Minecraft Content Creator & Web Developer" delay={400} speed={36} />
          </p>
        </div>

        {/* Bio */}
        <p className="fade-in-3" style={{
          color: "rgba(255,255,255,0.48)",
          fontSize: "14px",
          lineHeight: 1.7,
          textAlign: "center",
          margin: "0 0 26px",
          maxWidth: "360px",
        }}>
          I make videos around survival Minecraft and cool redstone &amp; command block contraptions. I also build websites and write code.
        </p>

        {/* Tags */}
        <div className="fade-in-3" style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          justifyContent: "center",
          marginBottom: "38px",
        }}>
          <Tag label="Minecraft Survival" />
          <Tag label="Redstone" />
          <Tag label="Command Blocks" />
          <Tag label="Web Dev" />
          <Tag label="Programmer" />
        </div>

        {/* Divider */}
        <div className="fade-in-4" style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}>
          <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.18)", letterSpacing: "1px", textTransform: "uppercase" }}>Socials</span>
          <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
        </div>

        {/* Social rows */}
        <div className="fade-in-4" style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
          <SocialRow
            href="https://www.youtube.com/@YourOrdinaryBean"
            icon={<FaYoutube />}
            iconBg="#FF0000"
            iconGlow="rgba(255,0,0,0.5)"
            platform="YouTube"
            handle="@YourOrdinaryBean"
          />
          <SocialRow
            href="https://www.tiktok.com/@yourordinarybean"
            icon={<FaTiktok />}
            iconBg="#111"
            platform="TikTok"
            handle="@yourordinarybean"
          />
          <SocialRow
            href="https://discord.gg/yuqeZK7xSu"
            icon={<FaDiscord />}
            iconBg="#5865F2"
            iconGlow="rgba(88,101,242,0.5)"
            platform="Discord Server"
            handle="Bean & Co."
          />
        </div>

        {/* Discord handle */}
        <div className="fade-in-5" style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          color: "rgba(255,255,255,0.38)",
          fontSize: "13px",
          marginBottom: "48px",
          padding: "10px 18px",
          borderRadius: "8px",
          background: "rgba(88,101,242,0.08)",
          border: "1px solid rgba(88,101,242,0.2)",
        }}>
          <FaDiscord color="#5865F2" size={15} />
          <span>Discord: <strong style={{ color: "rgba(255,255,255,0.65)", fontWeight: 500 }}>@YourOrdinaryBean</strong></span>
        </div>

        {/* Footer */}
        <p className="fade-in-6" style={{
          color: "rgba(255,255,255,0.13)",
          fontSize: "12px",
          letterSpacing: "0.3px",
        }}>
          Website made by Bean
        </p>

      </div>
    </div>
  );
}
