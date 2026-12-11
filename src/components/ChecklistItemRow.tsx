"use client";

import { useState, useTransition } from "react";
import { fmt } from "@/lib/dates";
import { toggleChecklistItem, deleteChecklistItem, updateChecklistItemDueDate } from "@/lib/actions/tasks";

export default function ChecklistItemRow({
  taskId,
  item,
  colorBg,
}: {
  taskId: string;
  item: { id: string; title: string; done: boolean; dueDate: Date | string | null };
  colorBg?: string;
}) {
  const [isPending, startTransition] = useTransition();

  const savedDueDate = fmt(item.dueDate, "yyyy-MM-dd");

  return (
    <li className={`flex flex-wrap items-center gap-2 rounded-md px-2 py-2 ${colorBg ?? ""}`}>
      <label className="flex flex-1 items-center gap-2">
        <input
          type="checkbox"
          defaultChecked={item.done}
          disabled={isPending}
          onChange={(e) => {
            const checked = e.target.checked;
            startTransition(() => {
              toggleChecklistItem(taskId, item.id, checked);
            });
          }}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        <span className={`text-sm ${item.done ? "text-slate-400 line-through" : "text-slate-800"}`}>
          {item.title}
        </span>
      </label>
      {/* 起算日の変更などで保存値が変わったら、入力欄も作り直して最新の値を表示する */}
      <DueDateEditor
        key={savedDueDate}
        saved={savedDueDate}
        label={`${item.title}の期限`}
        disabled={isPending}
        onSave={(value) => startTransition(() => updateChecklistItemDueDate(taskId, item.id, value))}
      />
      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => deleteChecklistItem(taskId, item.id))}
        className="text-xs text-slate-400 hover:text-red-600"
      >
        削除
      </button>
    </li>
  );
}

// 入力途中の日付で保存や並び替えが起きないよう、「保存」ボタンかEnterキーで確定する
function DueDateEditor({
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
