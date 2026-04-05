import { FaYoutube, FaTiktok, FaDiscord } from "react-icons/fa";
import { ChevronRight } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

function Tag({ label }: { label: string }) {
  return <span className="tag-pill">{label}</span>;
}

interface SocialRowProps {
  href: string;
  icon: React.ReactNode;
  iconBg: string;
  iconGlow?: string;
  platform: string;
  handle: string;
  delay?: string;
}

function SocialRow({ href, icon, iconBg, iconGlow, platform, handle, delay }: SocialRowProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="social-row"
      style={{ animationDelay: delay }}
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
        boxShadow: iconGlow ? `0 0 14px ${iconGlow}` : "none",
        transition: "box-shadow 0.2s",
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ color: "#fff", fontWeight: 600, fontSize: "15px", lineHeight: 1.3 }}>{platform}</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", marginTop: "2px" }}>{handle}</div>
      </div>
      <ChevronRight size={17} color="rgba(255,255,255,0.25)" style={{ flexShrink: 0 }} />
    </a>
  );
}

export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#000",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      padding: "64px 20px 48px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Subtle ambient glow behind content — not a bubble, just a distant light */}
      <div style={{
        position: "absolute",
        top: "0",
        left: "50%",
        transform: "translateX(-50%)",
        width: "600px",
        height: "300px",
        background: "radial-gradient(ellipse at top, rgba(74,222,128,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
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

        {/* Profile picture */}
        <div className="fade-in-1" style={{ marginBottom: "20px" }}>
          <img
            src={`${BASE}pfp.png`}
            alt="Bean"
            className="pfp-ring"
            style={{
              width: "112px",
              height: "112px",
              borderRadius: "24px",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>

        {/* Name */}
        <h1 className="fade-in-2" style={{
          color: "#fff",
          fontWeight: 700,
          fontSize: "28px",
          margin: "0 0 6px",
          letterSpacing: "-0.5px",
        }}>
          Bean
        </h1>

        {/* Status + subtitle */}
        <div className="fade-in-2" style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "18px",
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
            Minecraft Content Creator &amp; Web Developer
          </p>
        </div>

        {/* Bio */}
        <p className="fade-in-3" style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: "14px",
          lineHeight: 1.65,
          textAlign: "center",
          margin: "0 0 24px",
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
          marginBottom: "36px",
        }}>
          <Tag label="Minecraft Survival" />
          <Tag label="Redstone" />
          <Tag label="Command Blocks" />
          <Tag label="Web Dev" />
          <Tag label="Programmer" />
        </div>

        {/* Divider with label */}
        <div className="fade-in-4" style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}>
          <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "1px", textTransform: "uppercase" }}>Socials</span>
          <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
        </div>

        {/* Social rows */}
        <div className="fade-in-4" style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "28px",
        }}>
          <SocialRow
            href="https://www.youtube.com/@YourOrdinaryBean"
            icon={<FaYoutube />}
            iconBg="#FF0000"
            iconGlow="rgba(255,0,0,0.35)"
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
            iconGlow="rgba(88,101,242,0.35)"
            platform="Discord Server"
            handle="Bean & Co."
          />
        </div>

        {/* Discord handle */}
        <div className="fade-in-5" style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          color: "rgba(255,255,255,0.4)",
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
          color: "rgba(255,255,255,0.15)",
          fontSize: "12px",
          letterSpacing: "0.3px",
        }}>
          Website made by Bean
        </p>

      </div>
    </div>
  );
}
