"use client";

import { useState } from "react";
import { fmt } from "@/lib/dates";

// チェックリスト項目の期限をその場で編集する入力欄。
// 入力途中の日付で保存や並び替えが起きないよう、「保存」ボタンかEnterキーで確定する。
export default function DueDateEditor({
  dueDate,
  label,
  disabled,
  onSave,
}: {
  dueDate: Date | string | null;
  label: string;
  disabled: boolean;
  onSave: (value: string) => void;
}) {
  const saved = fmt(dueDate, "yyyy-MM-dd");
  // 起算日の変更などで保存値が変わったら、入力欄も作り直して最新の値を表示する
  return <Editor key={saved} saved={saved} label={label} disabled={disabled} onSave={onSave} />;
}

function Editor({
  saved,
  label,
  disabled,
  onSave,
}: {
  saved: string;
  label: string;
  disabled: boolean;
  onSave: (value: string) => void;
}) {
  const [value, setValue] = useState(saved);
  const changed = value !== saved;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (changed) onSave(value);
      }}
      className="flex items-center gap-1 text-xs text-slate-400"
    >
      期限:
      <input
        type="date"
        aria-label={label}
        value={value}
        min="2000-01-01"
        max="2100-12-31"
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
      {changed && (
        <button
          type="submit"
          disabled={disabled}
          className="rounded-md bg-indigo-600 px-2 py-1 font-semibold text-white hover:bg-indigo-500"
        >
          保存
        </button>
      )}
    </form>
  );
}
