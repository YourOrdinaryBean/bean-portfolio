import { FaYoutube, FaTiktok, FaDiscord } from "react-icons/fa";
import { ChevronRight } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

function Tag({ label }: { label: string }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 14px",
      borderRadius: "999px",
      border: "1px solid rgba(255,255,255,0.15)",
      fontSize: "13px",
      color: "rgba(255,255,255,0.6)",
      background: "transparent",
    }}>
      {label}
    </span>
  );
}

interface SocialRowProps {
  href: string;
  icon: React.ReactNode;
  iconBg: string;
  platform: string;
  handle: string;
}

function SocialRow({ href, icon, iconBg, platform, handle }: SocialRowProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "16px 20px",
        borderRadius: "12px",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        textDecoration: "none",
        transition: "background 0.2s, border-color 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.09)";
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.2)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)";
        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.1)";
      }}
    >
      <div style={{
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: iconBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        fontSize: "20px",
        color: "#fff",
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ color: "#fff", fontWeight: 600, fontSize: "15px", lineHeight: 1.3 }}>{platform}</div>
        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "13px", marginTop: "2px" }}>{handle}</div>
      </div>
      <ChevronRight size={18} color="rgba(255,255,255,0.3)" />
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
      padding: "60px 20px 40px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    }}>
      <div style={{ width: "100%", maxWidth: "440px", display: "flex", flexDirection: "column", alignItems: "center", gap: "0" }}>

        {/* Profile picture */}
        <img
          src={`${BASE}pfp.png`}
          alt="Bean"
          style={{
            width: "110px",
            height: "110px",
            borderRadius: "24px",
            objectFit: "cover",
            marginBottom: "18px",
          }}
        />

        {/* Name */}
        <h1 style={{
          color: "#fff",
          fontWeight: 700,
          fontSize: "26px",
          margin: "0 0 6px",
          letterSpacing: "-0.3px",
        }}>
          Bean
        </h1>

        {/* Subtitle */}
        <p style={{
          color: "rgba(255,255,255,0.4)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          margin: "0 0 20px",
          textAlign: "center",
        }}>
          Minecraft Content Creator &amp; Web Developer
        </p>

        {/* Bio */}
        <p style={{
          color: "rgba(255,255,255,0.55)",
          fontSize: "14px",
          lineHeight: 1.6,
          textAlign: "center",
          margin: "0 0 22px",
          maxWidth: "360px",
        }}>
          I make videos around survival Minecraft and cool redstone &amp; command block contraptions. I also build websites and write code.
        </p>

        {/* Tags */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          justifyContent: "center",
          marginBottom: "32px",
        }}>
          <Tag label="Minecraft Survival" />
          <Tag label="Redstone" />
          <Tag label="Command Blocks" />
          <Tag label="Web Dev" />
        </div>

        {/* Divider */}
        <div style={{
          width: "100%",
          height: "1px",
          background: "rgba(255,255,255,0.1)",
          marginBottom: "20px",
        }} />

        {/* Social rows */}
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
          <SocialRow
            href="https://www.youtube.com/@YourOrdinaryBean"
            icon={<FaYoutube />}
            iconBg="#FF0000"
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
            platform="Discord Server"
            handle="Bean & Co."
          />
        </div>

        {/* Discord handle line */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          color: "rgba(255,255,255,0.5)",
          fontSize: "14px",
          marginBottom: "40px",
        }}>
          <FaDiscord color="#5865F2" size={16} />
          <span>Discord: <strong style={{ color: "rgba(255,255,255,0.75)" }}>@YourOrdinaryBean</strong></span>
        </div>

        {/* Footer */}
        <p style={{
          color: "rgba(255,255,255,0.2)",
          fontSize: "13px",
          margin: 0,
        }}>
          Website made by Bean
        </p>
      </div>
    </div>
  );
}
