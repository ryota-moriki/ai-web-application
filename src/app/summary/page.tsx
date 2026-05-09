"use client";

import { WritingForm, type Field } from "@/components/WritingForm";

const fields: Field[] = [
  {
    name: "text",
    label: "要約したいテキスト",
    placeholder: "ここに長い文章を貼り付けてください...",
    type: "textarea",
    required: true,
  },
  {
    name: "style",
    label: "要約スタイル",
    type: "select",
    options: ["箇条書き（重要ポイント）", "短い段落（1〜2文）", "詳しめの要約"],
  },
];

function buildPrompt(values: Record<string, string>) {
  const styleGuide =
    values.style === "短い段落（1〜2文）"
      ? "1〜2文の短い段落で要旨をまとめてください。"
      : values.style === "詳しめの要約"
      ? "重要な詳細を保ちつつ、わかりやすく要約してください。見出しや段落を使って構成してください。"
      : "3〜5点の箇条書きで重要なポイントをまとめ、最後に1文で全体の要旨を書いてください。";

  return `以下のテキストを日本語で要約してください。

${styleGuide}

---
${values.text}
---`;
}

export default function SummaryPage() {
  return (
    <WritingForm
      title="要約"
      description="テキストを貼り付けてわかりやすく要約します"
      fields={fields}
      buildPrompt={buildPrompt}
    />
  );
}
