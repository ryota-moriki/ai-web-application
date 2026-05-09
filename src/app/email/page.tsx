"use client";

import { WritingForm, type Field } from "@/components/WritingForm";

const fields: Field[] = [
  {
    name: "purpose",
    label: "目的",
    placeholder: "例: 打ち合わせの日程調整をお願いする",
    type: "text",
    required: true,
  },
  {
    name: "recipient",
    label: "宛先（相手の役職・関係性）",
    placeholder: "例: 取引先の部長",
    type: "text",
  },
  {
    name: "points",
    label: "伝えたい内容・要点",
    placeholder: "例: 来週中に30分のオンライン打ち合わせを設定したい。候補日は月・水・金の午後",
    type: "textarea",
    required: true,
  },
  {
    name: "tone",
    label: "トーン",
    type: "select",
    options: ["丁寧・フォーマル", "カジュアル・フレンドリー", "簡潔・ビジネスライク"],
  },
];

function buildPrompt(values: Record<string, string>) {
  return `以下の条件でビジネスメールを日本語で書いてください。

目的: ${values.purpose}${values.recipient ? `\n宛先: ${values.recipient}` : ""}
伝えたい内容・要点: ${values.points}${values.tone ? `\nトーン: ${values.tone}` : ""}

件名と本文を書いてください。適切な敬語を使い、読みやすく簡潔なメールにしてください。`;
}

export default function EmailPage() {
  return (
    <WritingForm
      title="メール作成"
      description="目的と要点を入力してビジネスメールを生成します"
      fields={fields}
      buildPrompt={buildPrompt}
    />
  );
}
