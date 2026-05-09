"use client";

import { WritingForm, type Field } from "@/components/WritingForm";

const fields: Field[] = [
  {
    name: "theme",
    label: "テーマ",
    placeholder: "例: 健康的な朝のルーティン",
    type: "text",
    required: true,
  },
  {
    name: "keywords",
    label: "キーワード（カンマ区切り）",
    placeholder: "例: 睡眠, 運動, 食事",
    type: "text",
  },
  {
    name: "tone",
    label: "文体",
    type: "select",
    options: ["カジュアル", "丁寧", "専門的", "親しみやすい"],
  },
  {
    name: "length",
    label: "目安の文字数",
    type: "select",
    options: ["500文字", "1000文字", "2000文字", "3000文字"],
  },
];

function buildPrompt(values: Record<string, string>) {
  return `以下の条件でブログ記事を日本語で書いてください。

テーマ: ${values.theme}${values.keywords ? `\nキーワード: ${values.keywords}` : ""}${values.tone ? `\n文体: ${values.tone}` : ""}${values.length ? `\n目安の文字数: ${values.length}` : ""}

タイトルと本文を書いてください。適切な見出し（##）を使って読みやすく構成してください。`;
}

export default function BlogPage() {
  return (
    <WritingForm
      title="ブログ執筆"
      description="テーマとキーワードを入力してブログ記事を生成します"
      fields={fields}
      buildPrompt={buildPrompt}
    />
  );
}
