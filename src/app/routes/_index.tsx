import { useState } from "react";
import { generateCss } from "../../lib/generateCss";
import type { ComplexStyleRule } from "@vanilla-extract/css";

export default function Index() {
  const [cssOutput, setCssOutput] = useState("");
  const [styleOutput, setStyleOutput] = useState("");
  const [themeOutput, setThemeOutput] = useState("");

  const handleGenerateCss = async () => {
    try {
      const result = await generateCss({
        style: {
          testButton: {
            padding: "1rem 2rem",
            backgroundColor: "#3b82f6",
            color: "white",
            borderRadius: "0.5rem",
            border: "none",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600",
            transition: "all 0.2s ease",
            selectors: {
              "&:hover": {
                backgroundColor: "#2563eb",
                transform: "translateY(-1px)",
              },
            },
          } satisfies ComplexStyleRule,
        },
        theme: {
          testTheme: {
            colors: {
              primary: "#3b82f6",
              secondary: "#64748b",
              background: "#f8fafc",
            },
            spacing: {
              sm: "0.5rem",
              md: "1rem",
              lg: "2rem",
            },
          },
        },
      });

      setCssOutput(result.css);
      setStyleOutput(JSON.stringify(result.style, null, 2));
      setThemeOutput(JSON.stringify(result.theme, null, 2));
    } catch (error) {
      console.error("Error generating CSS:", error);
      setCssOutput("Error generating CSS. Check console for details.");
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>Vanilla Extract CSS Generator</h1>
      <p>Test the generateCss function in the browser</p>
      
      <button
        onClick={handleGenerateCss}
        style={{
          padding: "1rem 2rem",
          backgroundColor: "#3b82f6",
          color: "white",
          borderRadius: "0.5rem",
          border: "none",
          cursor: "pointer",
          fontSize: "1rem",
          fontWeight: "600",
          marginBottom: "2rem",
        }}
      >
        Generate CSS
      </button>

      {cssOutput && (
        <div style={{ display: "grid", gap: "2rem" }}>
          <div>
            <h2>Generated CSS</h2>
            <pre
              style={{
                background: "#1e293b",
                color: "#e2e8f0",
                padding: "1rem",
                borderRadius: "0.5rem",
                overflow: "auto",
                maxHeight: "400px",
              }}
            >
              {cssOutput}
            </pre>
          </div>

          {styleOutput && (
            <div>
              <h2>Style Class Names</h2>
              <pre
                style={{
                  background: "#1e293b",
                  color: "#e2e8f0",
                  padding: "1rem",
                  borderRadius: "0.5rem",
                  overflow: "auto",
                  maxHeight: "200px",
                }}
              >
                {styleOutput}
              </pre>
            </div>
          )}

          {themeOutput && (
            <div>
              <h2>Theme Variables</h2>
              <pre
                style={{
                  background: "#1e293b",
                  color: "#e2e8f0",
                  padding: "1rem",
                  borderRadius: "0.5rem",
                  overflow: "auto",
                  maxHeight: "200px",
                }}
              >
                {themeOutput}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}