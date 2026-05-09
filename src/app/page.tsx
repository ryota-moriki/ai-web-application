import Link from "next/link";

const features = [
  {
    num: "01",
    href: "/blog",
    title: "ブログ執筆",
    titleEn: "Blog Writing",
    description: "テーマとキーワードから記事を生成する",
  },
  {
    num: "02",
    href: "/email",
    title: "メール作成",
    titleEn: "Email Composition",
    description: "要点からビジネスメールを生成する",
  },
  {
    num: "03",
    href: "/summary",
    title: "要約",
    titleEn: "Summarization",
    description: "長い文章をわかりやすく要約する",
  },
];

export default function Home() {
  return (
    <div
      style={{
        padding: "80px 48px 80px",
        maxWidth: "960px",
        margin: "0 auto",
      }}
    >
      {/* Hero */}
      <section
        className="fade-up"
        style={{
          marginBottom: "80px",
          paddingBottom: "64px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-instrument)",
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            marginBottom: "28px",
          }}
        >
          Powered by Gemini AI
        </p>

        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(4.5rem, 11vw, 9rem)",
            fontWeight: 300,
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            margin: 0,
          }}
        >
          言葉を、
          <br />
          <em
            style={{
              fontStyle: "italic",
              color: "var(--accent)",
            }}
          >
            自由に。
          </em>
        </h1>

        <p
          style={{
            fontFamily: "var(--font-instrument)",
            fontSize: "0.875rem",
            color: "var(--text-muted)",
            marginTop: "36px",
            maxWidth: "400px",
            lineHeight: 1.75,
            letterSpacing: "0.01em",
          }}
        >
          ブログ・メール・要約を AI が支援する、
          <br />個人用ライティング・アトリエ。
        </p>
      </section>

      {/* Feature List */}
      <section>
        {features.map((f, i) => (
          <Link
            key={f.href}
            href={f.href}
            className={`feature-row fade-up`}
            style={{ animationDelay: `${i * 0.12 + 0.15}s` }}
          >
            <span className="feature-num">{f.num}</span>

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "14px",
                  marginBottom: "5px",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "2.1rem",
                    fontWeight: 400,
                    color: "var(--text)",
                    margin: 0,
                    lineHeight: 1,
                  }}
                >
                  {f.title}
                </h2>
                <span
                  style={{
                    fontFamily: "var(--font-instrument)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--text-subtle)",
                  }}
                >
                  {f.titleEn}
                </span>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-instrument)",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  margin: 0,
                  letterSpacing: "0.02em",
                }}
              >
                {f.description}
              </p>
            </div>

            <span className="feature-arrow">↗</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
