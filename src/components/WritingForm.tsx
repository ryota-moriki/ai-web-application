"use client";

import { useState } from "react";

export type Field = {
  name: string;
  label: string;
  placeholder?: string;
  type: "text" | "textarea" | "select";
  options?: string[];
  required?: boolean;
};

type Props = {
  title: string;
  description: string;
  fields: Field[];
  buildPrompt: (values: Record<string, string>) => string;
};

export function WritingForm({ title, description, fields, buildPrompt }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt(values) }),
      });

      if (!res.ok) throw new Error(await res.text());

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setOutput((prev) => prev + decoder.decode(value));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        padding: "72px 48px 80px",
        maxWidth: "760px",
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <header className="fade-up" style={{ marginBottom: "64px" }}>
        <p
          style={{
            fontFamily: "var(--font-instrument)",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            marginBottom: "16px",
          }}
        >
          {description}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(3rem, 7vw, 5.5rem)",
            fontWeight: 300,
            lineHeight: 1,
            color: "var(--text)",
            margin: 0,
          }}
        >
          {title}
        </h1>
      </header>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="fade-up"
        style={{ animationDelay: "0.12s" }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "40px",
            marginBottom: "48px",
          }}
        >
          {fields.map((field) => (
            <div key={field.name}>
              <label
                style={{
                  display: "block",
                  fontFamily: "var(--font-instrument)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "12px",
                }}
              >
                {field.label}
                {field.required && (
                  <span style={{ color: "var(--accent)", marginLeft: "5px" }}>
                    *
                  </span>
                )}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  className="writing-input writing-input--textarea"
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                />
              ) : field.type === "select" ? (
                <select
                  className="writing-input writing-input--select"
                  value={values[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                >
                  <option value="" style={{ background: "#1a1710" }}>
                    —
                  </option>
                  {field.options?.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      style={{ background: "#1a1710" }}
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  className="writing-input"
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                />
              )}
            </div>
          ))}
        </div>

        <button type="submit" disabled={loading} className="generate-btn">
          {loading ? (
            <>
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </>
          ) : (
            <>
              <span>Generate</span>
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.1rem",
                  lineHeight: 1,
                }}
              >
                →
              </span>
            </>
          )}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div
          style={{
            marginTop: "32px",
            padding: "14px 20px",
            borderLeft: "2px solid var(--error)",
            background: "rgba(139, 44, 44, 0.06)",
            fontFamily: "var(--font-instrument)",
            fontSize: "0.8rem",
            color: "var(--error-text)",
            lineHeight: 1.65,
          }}
        >
          {error}
        </div>
      )}

      {/* Output */}
      {output && (
        <div className="fade-up" style={{ marginTop: "72px" }}>
          {/* Output header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: "16px",
              marginBottom: "28px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: loading ? "var(--accent)" : "var(--text-subtle)",
                  animation: loading ? "blink 1.2s ease infinite" : "none",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-instrument)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                }}
              >
                {loading ? "Generating" : "Output"}
              </span>
            </div>

            {!loading && (
              <button
                onClick={handleCopy}
                style={{
                  background: "transparent",
                  border: "none",
                  fontFamily: "var(--font-instrument)",
                  fontSize: "0.62rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: copied ? "var(--accent)" : "var(--text-subtle)",
                  cursor: "pointer",
                  transition: "color 0.2s",
                  padding: 0,
                }}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            )}
          </div>

          {/* Output text */}
          <div
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: "0.85rem",
              lineHeight: 1.9,
              color: "var(--text)",
              whiteSpace: "pre-wrap",
              letterSpacing: "0.01em",
            }}
          >
            {output}
            {loading && (
              <span
                className="cursor-blink"
                style={{ color: "var(--accent)", marginLeft: "1px" }}
              >
                ▌
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
