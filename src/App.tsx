import { useState, useEffect } from "react";
import { generateCss } from "./lib/generateCss";

const defaultStyle = `{
  "card": {
    "padding": "1rem",
    "backgroundColor": "{theme.colors.background}",
    "borderRadius": "0.75rem",
    "border": "1px solid #e5e7eb",
    "boxShadow": "0 1px 3px rgba(0, 0, 0, 0.1)",
    "color": "#1f2937"
  },
  "button": {
    "padding": "0.5rem 1.5rem",
    "backgroundColor": "{theme.colors.primary}",
    "color": "#ffffff",
    "borderRadius": "0.5rem",
    "border": "none",
    "cursor": "pointer",
    "fontSize": "0.875rem",
    "fontWeight": "600",
    "transition": "all 0.2s ease",
    "selectors": {
      "&:hover": {
        "backgroundColor": "{theme.colors.primary-hover}",
        "transform": "translateY(-1px)",
        "boxShadow": "0 4px 12px rgba(0, 0, 0, 0.15)"
      }
    }
  },
  "title": {
    "fontSize": "1.25rem",
    "fontWeight": "700",
    "color": "#1f2937",
    "marginBottom": "1rem"
  }
}`;

const defaultTheme = `{
  "lightTheme": {
    "colors": {
      "primary": "#3b82f6",
      "primary-hover": "#2563eb",
      "background": "#ffffff"
    }
  }
}`;

export default function App() {
  const [styleInput, setStyleInput] = useState(defaultStyle);
  const [themeInput, setThemeInput] = useState(defaultTheme);
  const [cssOutput, setCssOutput] = useState("");
  const [styleOutput, setStyleOutput] = useState("");
  const [themeOutput, setThemeOutput] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [styleMap, setStyleMap] = useState<Record<string, string>>({});
  const [themeMap, setThemeMap] = useState<Record<string, { className: string; vars: any }>>({});

  const handleGenerateCss = async () => {
    try {
      setError("");
      setSuccess("");
      setCssOutput("");
      setStyleOutput("");
      setThemeOutput("");

      const parsedTheme = themeInput.trim() ? JSON.parse(themeInput) : undefined;
      const parsedStyle = styleInput.trim() ? JSON.parse(styleInput) : undefined;

      const result = await generateCss({
        style: parsedStyle,
        theme: parsedTheme,
      });

      // Process theme interpolation using generated CSS variables
      let processedCss = result.css;
      if (result.theme && Object.keys(result.theme).length > 0) {
        const themeName = Object.keys(result.theme)[0];
        const themeVars = result.theme[themeName].vars;
        
        // Create a function to get CSS variable path from theme path
        const getCssVarPath = (path: string): string | null => {
          const keys = path.split('.');
          let current: any = themeVars;
          
          for (const key of keys) {
            if (current && typeof current === 'object' && key in current) {
              current = current[key];
            } else {
              return null;
            }
          }
          
          return typeof current === 'string' ? current : null;
        };
        
        // Replace remaining {theme.value} patterns in CSS with CSS variables
        processedCss = result.css.replace(/\{theme\.([^}]+)\}/g, (match, path) => {
          const cssVar = getCssVarPath(path);
          return cssVar || match;
        });
      }
      
      setCssOutput(processedCss);
      setStyleOutput(JSON.stringify(result.style, null, 2));
      setThemeOutput(JSON.stringify(result.theme, null, 2));
      setStyleMap(result.style);
      setThemeMap(result.theme);

      // Inject CSS into DOM with a small delay to ensure React state updates
      setTimeout(() => {
        let styleElement = document.getElementById('generated-styles');
        if (!styleElement) {
          styleElement = document.createElement('style');
          styleElement.id = 'generated-styles';
          document.head.appendChild(styleElement);
        }
        styleElement.textContent = processedCss;
      }, 100);
      
      // Show success message
      setSuccess(`✅ CSS generated successfully! Created ${Object.keys(result.style).length} style classes and ${Object.keys(result.theme).length} theme${Object.keys(result.theme).length === 1 ? '' : 's'}.`);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Error generating CSS:", error);
      setError(error instanceof Error ? error.message : "Error generating CSS. Check console for details.");
    }
  };

  // Add CSS animations and clean up on unmount
  useEffect(() => {
    // Add animation styles
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
      @keyframes slideIn {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(animationStyle);

    return () => {
      // Clean up CSS and animations
      const styleElement = document.getElementById('generated-styles');
      if (styleElement) {
        styleElement.remove();
      }
      animationStyle.remove();
    };
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "system-ui, sans-serif", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Vanilla Extract CSS Generator Playground</h1>
      <p>Test the generateCss function with custom styles and themes</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2rem" }}>
        <div>
          <label htmlFor="theme-input" style={{ display: "block", fontWeight: "600", marginBottom: "0.5rem" }}>
            🎨 Theme (JSON):
          </label>
          <textarea
            id="theme-input"
            value={themeInput}
            onChange={(e) => setThemeInput(e.target.value)}
            style={{
              width: "100%",
              height: "200px",
              fontFamily: "monospace",
              fontSize: "14px",
              padding: "0.75rem",
              border: "1px solid #d1d5db",
              borderRadius: "0.5rem",
              resize: "vertical",
            }}
            placeholder="Enter theme as JSON..."
          />
          <div style={{ 
            fontSize: "0.875rem", 
            color: "#6b7280", 
            marginTop: "0.5rem",
            lineHeight: "1.4"
          }}>
            💡 Use <code style={{ background: "#f3f4f6", padding: "0.125rem 0.25rem", borderRadius: "0.25rem" }}>{`{theme.value}`}</code> in styles to reference theme values
          </div>
        </div>
        
        <div>
          <label htmlFor="style-input" style={{ display: "block", fontWeight: "600", marginBottom: "0.5rem" }}>
            📝 Styles (JSON):
          </label>
          <textarea
            id="style-input"
            value={styleInput}
            onChange={(e) => setStyleInput(e.target.value)}
            style={{
              width: "100%",
              height: "200px",
              fontFamily: "monospace",
              fontSize: "14px",
              padding: "0.75rem",
              border: "1px solid #d1d5db",
              borderRadius: "0.5rem",
              resize: "vertical",
            }}
            placeholder="Enter styles as JSON... Use {theme.path} to reference theme values"
          />
        </div>
      </div>

      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: "1rem", 
        marginBottom: "2rem",
        flexWrap: "wrap"
      }}>
        <button
          onClick={handleGenerateCss}
          style={{
            padding: "0.875rem 1.75rem",
            backgroundColor: "#3b82f6",
            color: "white",
            borderRadius: "0.5rem",
            border: "none",
            cursor: "pointer",
            fontSize: "0.95rem",
            fontWeight: "600",
            transition: "all 0.2s ease",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = "#2563eb";
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(37, 99, 235, 0.3)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = "#3b82f6";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.1)";
          }}
        >
          <span>⚡</span>
          Generate CSS
        </button>
        
        <button
          onClick={() => {
            setStyleInput(defaultStyle);
            setThemeInput(defaultTheme);
            setCssOutput("");
            setStyleOutput("");
            setThemeOutput("");
            setError("");
            setStyleMap({});
          }}
          style={{
            padding: "0.875rem 1.75rem",
            backgroundColor: "#6b7280",
            color: "white",
            borderRadius: "0.5rem",
            border: "none",
            cursor: "pointer",
            fontSize: "0.95rem",
            fontWeight: "600",
            transition: "all 0.2s ease",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = "#4b5563";
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(75, 85, 99, 0.3)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = "#6b7280";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.1)";
          }}
        >
          <span>↺</span>
          Reset to Default
        </button>
      </div>

      {error && (
        <div style={{
          backgroundColor: "#fef2f2",
          border: "1px solid #fecaca",
          color: "#dc2626",
          padding: "1rem",
          borderRadius: "0.5rem",
          marginBottom: "2rem",
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {success && (
        <div style={{
          backgroundColor: "#f0fdf4",
          border: "1px solid #bbf7d0",
          color: "#166534",
          padding: "1rem",
          borderRadius: "0.5rem",
          marginBottom: "2rem",
          animation: "slideIn 0.3s ease-out",
        }}>
          {success}
        </div>
      )}

      {(cssOutput || styleOutput || themeOutput) && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          {/* Left Column - Theme Variables and Generated CSS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {themeOutput && (
              <div>
                <h2>🎨 Theme Variables</h2>
                <div style={{
                  background: "#1e293b",
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                  maxHeight: "300px",
                  display: "flex",
                  flexDirection: "column",
                }}>
                  <div style={{
                    background: "#334155",
                    padding: "0.75rem 1rem",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    color: "#e2e8f0",
                    borderBottom: "1px solid #475569",
                  }}>
                    CSS Custom Properties
                  </div>
                  <pre
                    style={{
                      color: "#e2e8f0",
                      padding: "1rem",
                      overflow: "auto",
                      fontSize: "12px",
                      lineHeight: "1.5",
                      margin: "0",
                      flex: "1",
                    }}
                  >
                    {themeOutput}
                  </pre>
                </div>
              </div>
            )}

            {cssOutput && (
              <div>
                <h2>📄 Generated CSS</h2>
                <div style={{
                  background: "#1e293b",
                  borderRadius: "0.75rem",
                  overflow: "hidden",
                  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                  maxHeight: "400px",
                  display: "flex",
                  flexDirection: "column",
                }}>
                  <div style={{
                    background: "#334155",
                    padding: "0.75rem 1rem",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    color: "#e2e8f0",
                    borderBottom: "1px solid #475569",
                  }}>
                    CSS Output ({cssOutput.length} chars)
                  </div>
                  <pre
                    style={{
                      color: "#e2e8f0",
                      padding: "1rem",
                      overflow: "auto",
                      fontSize: "13px",
                      lineHeight: "1.5",
                      margin: "0",
                      flex: "1",
                    }}
                  >
                    {cssOutput}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Live Preview */}
          <div>
            {Object.keys(styleMap).length > 0 && (
              <div>
                <h2>🎨 Live Preview</h2>
                <div style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "0.75rem",
                  padding: "2rem",
                  minHeight: "400px",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "1.5rem"
                }}>
                  {/* Combined Component */}
                  <div 
                    className={`${styleMap['card'] || ''} ${themeMap[Object.keys(themeMap)[0]]?.className || ''}`}
                    style={{ 
                      width: "100%",
                      maxWidth: "400px"
                    }}
                  >
                    {/* Title */}
                    <div 
                      className={`${styleMap['title'] || ''} ${themeMap[Object.keys(themeMap)[0]]?.className || ''}`}
                      style={{ 
                        marginBottom: "1rem"
                      }}
                    >
                      📝 Component Preview
                    </div>
                    
                    {/* Card Content */}
                    <div style={{ marginBottom: "1rem" }}>
                      📦 This is a themed card component
                    </div>
                    
                    {/* Button */}
                    <div 
                      className={`${styleMap['button'] || ''} ${themeMap[Object.keys(themeMap)[0]]?.className || ''}`}
                    >
                      🎨 Themed Button
                    </div>
                  </div>
                  
                  {Object.keys(themeMap).length > 0 && (
                    <div style={{ 
                      fontSize: "0.75rem", 
                      color: "#64748b",
                      fontFamily: "monospace",
                      background: "#fef3c7",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "0.25rem",
                      display: "inline-block"
                    }}>
                      🎨 Theme: {Object.keys(themeMap)[0]}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}