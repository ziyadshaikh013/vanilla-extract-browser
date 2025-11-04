import { generateCss } from "./lib/generateCss.js";
import { writeFileSync } from "fs";
import type { ComplexStyleRule } from "@vanilla-extract/css";

const defineStyle = (style: ComplexStyleRule) => style;
const defineTheme = <Tokens extends Record<string, unknown>>(tokens: Tokens) => tokens;

const styles = {
  heroSection: defineStyle({
    position: "relative",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 0.8fr)",
    alignItems: "center",
    gap: "3rem",
    padding: "clamp(3rem, 8vw, 6rem)",
    borderRadius: "32px",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
    color: "#f8fafc",
    overflow: "hidden",
    boxShadow: "0 35px 65px rgba(15, 23, 42, 0.35)",
    selectors: {
      "&::before": {
        content: '""',
        position: "absolute",
        inset: "-20%",
        background:
          "radial-gradient(circle at top right, rgba(59, 130, 246, 0.35), transparent 55%)",
        pointerEvents: "none" as const,
      },
      "&::after": {
        content: '""',
        position: "absolute",
        width: "480px",
        height: "480px",
        borderRadius: "50%",
        right: "-120px",
        bottom: "-180px",
        background:
          "radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent 70%)",
        filter: "blur(0.5px)",
      },
    },
    "@media": {
      "screen and (max-width: 960px)": {
        gridTemplateColumns: "1fr",
        textAlign: "center",
      },
      "screen and (max-width: 640px)": {
        padding: "2.5rem",
        borderRadius: "24px",
      },
    },
  }),
  heroContent: defineStyle({
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "1.75rem",
  }),
  heroEyebrow: defineStyle({
    letterSpacing: "0.35em",
    textTransform: "uppercase",
    fontSize: "0.85rem",
    fontWeight: 600,
    color: "rgba(148, 163, 184, 0.85)",
    selectors: {
      "&::after": {
        content: '""',
        display: "inline-block",
        width: "46px",
        height: "1px",
        marginInlineStart: "0.75rem",
        backgroundColor: "rgba(148, 163, 184, 0.55)",
        transform: "translateY(-0.25rem)",
      },
    },
  }),
  heroHeading: defineStyle({
    fontSize: "clamp(3rem, 6vw, 4.5rem)",
    fontWeight: 700,
    letterSpacing: "-0.04em",
    lineHeight: 1.05,
    color: "#e2e8f0",
    "@media": {
      "screen and (max-width: 640px)": {
        fontSize: "2.65rem",
        lineHeight: 1.1,
      },
    },
  }),
  heroSubheading: defineStyle({
    maxWidth: "48ch",
    fontSize: "1.1rem",
    lineHeight: 1.7,
    color: "rgba(203, 213, 225, 0.85)",
  }),
  heroBadge: defineStyle({
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.4rem 0.8rem",
    borderRadius: "999px",
    backgroundColor: "rgba(15, 118, 110, 0.18)",
    color: "#99f6e4",
    fontSize: "0.85rem",
    fontWeight: 500,
  }),
  heroCtaGroup: defineStyle({
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    alignItems: "center",
    "@media": {
      "screen and (max-width: 640px)": {
        justifyContent: "center",
      },
    },
  }),
  heroCtaPrimary: defineStyle({
    border: "none",
    padding: "0.9rem 1.9rem",
    borderRadius: "999px",
    backgroundImage: "linear-gradient(120deg, #38bdf8, #22d3ee)",
    color: "#0f172a",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 200ms ease, box-shadow 200ms ease",
    selectors: {
      "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: "0 18px 30px rgba(14, 165, 233, 0.4)",
      },
      "&:focus-visible": {
        outline: "2px solid rgba(94, 234, 212, 0.6)",
        outlineOffset: "3px",
      },
    },
  }),
  heroCtaSecondary: defineStyle({
    border: "1px solid rgba(148, 163, 184, 0.35)",
    padding: "0.9rem 1.75rem",
    borderRadius: "999px",
    backgroundColor: "rgba(148, 163, 184, 0.08)",
    color: "#e2e8f0",
    fontSize: "1rem",
    fontWeight: 500,
    cursor: "pointer",
    transition: "border 160ms ease, background 160ms ease",
    selectors: {
      "&:hover": {
        borderColor: "rgba(148, 163, 184, 0.6)",
        backgroundColor: "rgba(148, 163, 184, 0.2)",
      },
    },
  }),
  heroStats: defineStyle({
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "1.25rem",
    marginTop: "2.5rem",
    paddingTop: "2.5rem",
    borderTop: "1px solid rgba(148, 163, 184, 0.25)",
  }),
  heroStatItem: defineStyle({
    display: "grid",
    gap: "0.35rem",
  }),
  heroIllustration: defineStyle({
    position: "relative",
    zIndex: 1,
    width: "min(540px, 90%)",
    justifySelf: "center",
    "@media": {
      "screen and (max-width: 960px)": {
        marginTop: "2.5rem",
      },
    },
  }),
  heroCard: defineStyle({
    position: "absolute",
    right: "-40px",
    bottom: "60px",
    display: "grid",
    gap: "0.75rem",
    padding: "1.4rem",
    width: "220px",
    borderRadius: "18px",
    backgroundColor: "rgba(15, 23, 42, 0.92)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 20px 35px rgba(2, 6, 23, 0.45)",
    color: "#cbd5f5",
    "@supports": {
      "(backdrop-filter: blur(10px))": {
        backdropFilter: "blur(18px)",
      },
    },
  }),
} satisfies Record<string, ComplexStyleRule>;

const themes = {
  midnight: defineTheme({
    color: {
      background: "#0f172a",
      surface: "rgba(15, 23, 42, 0.8)",
      accent: "#38bdf8",
      accentSoft: "rgba(56, 189, 248, 0.2)",
      textPrimary: "#f8fafc",
      textSecondary: "#cbd5f5",
    },
    spacing: {
      xs: "0.5rem",
      sm: "0.75rem",
      md: "1rem",
      lg: "2rem",
      xl: "3rem",
    },
    shadows: {
      surface: "0 35px 65px rgba(15, 23, 42, 0.35)",
      accent: "0 18px 30px rgba(14, 165, 233, 0.4)",
    },
    typography: {
      heading: "700 clamp(3rem, 6vw, 4.5rem) / 1.05 'General Sans', sans-serif",
      body: "400 1.1rem / 1.7 'General Sans', sans-serif",
      eyebrow: "600 0.85rem / 1.4 'General Sans', sans-serif",
    },
  }),
  sunrise: defineTheme({
    color: {
      background: "#faf5ff",
      surface: "rgba(250, 245, 255, 0.92)",
      accent: "#f59e0b",
      accentSoft: "rgba(245, 158, 11, 0.15)",
      textPrimary: "#312e81",
      textSecondary: "#4338ca",
    },
    spacing: {
      xs: "0.5rem",
      sm: "0.85rem",
      md: "1.15rem",
      lg: "2.25rem",
      xl: "3.25rem",
    },
    shadows: {
      surface: "0 28px 54px rgba(148, 126, 205, 0.25)",
      accent: "0 14px 22px rgba(245, 158, 11, 0.35)",
    },
    typography: {
      heading: "700 clamp(3rem, 6vw, 4.25rem) / 1.1 'Poppins', sans-serif",
      body: "400 1.05rem / 1.65 'Poppins', sans-serif",
      eyebrow: "600 0.8rem / 1.4 'Poppins', sans-serif",
    },
  }),
} satisfies Record<string, Record<string, unknown>>;

generateCss({
  style: styles,
  theme: themes,
}).then(({ style: classNames, theme: themeMap, css }: { style: any, theme: any, css: string }) => {
  if (css) {
    writeFileSync("styles.css", css);
  }

  console.log("Hero test class map", classNames);
  console.log("Hero theme map", themeMap);
});
