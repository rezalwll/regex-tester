"use client";

import { useState } from "react";

type FlagKey = "g" | "i" | "m";

const defaultText = `این یک متن نمونه فارسی است تا الگوهای شما روی آن آزمایش شود.
می‌توانید هر متنی وارد کنید و نتیجه را ببینید. اعداد ۱۲۳۴۵ و ایمیل test@example.com هم وجود دارد.`;

export default function RegexPlayground() {
  const [pattern, setPattern] = useState("\\d+");
  const [flags, setFlags] = useState<Record<FlagKey, boolean>>({
    g: true,
    i: false,
    m: false,
  });
  const [testText, setTestText] = useState(defaultText);

  const toggleFlag = (flag: FlagKey) => {
    setFlags((prev) => ({ ...prev, [flag]: !prev[flag] }));
  };

  return (
    <section className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      <div className="grid gap-6 border-b border-slate-100 p-6 md:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-800">
              الگوی Regex
            </label>
            <span className="text-xs text-slate-500">مثال: \\d+ یا ^\\w+</span>
          </div>
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
            placeholder="الگوی خود را بنویسید"
          />
          <p className="text-xs text-slate-500">
            الگو را فقط بنویسید؛ نیازی به اسلش‌های / / نیست. خطاهای الگو در
            مراحل بعدی بررسی خواهند شد.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-800">پرچم‌ها</p>
          <div className="flex flex-wrap gap-3">
            {(["g", "i", "m"] as FlagKey[]).map((flag) => (
              <button
                key={flag}
                type="button"
                onClick={() => toggleFlag(flag)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition ${
                  flags[flag]
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300"
                }`}
                title={
                  flag === "g"
                    ? "جست‌وجوی همه نتایج"
                    : flag === "i"
                      ? "عدم حساسیت به حروف بزرگ و کوچک"
                      : "حالت چندخطی برای تطبیق ^ و $"
                }
              >
                <span className="font-semibold">{flag}</span>
                <span className="text-xs text-slate-500">
                  {flag === "g"
                    ? "سراسری"
                    : flag === "i"
                      ? "غیرحساس"
                      : "چندخطی"}
                </span>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 leading-5">
            پرچم g تمام نتایج را برمی‌گرداند، i حساسیت به حروف را حذف می‌کند و
            m باعث می‌شود ^ و $ روی خطوط جداگانه هم کار کنند.
          </p>
        </div>
      </div>

      <div className="space-y-3 p-6">
        <label className="text-sm font-semibold text-slate-800">
          متن آزمایشی
        </label>
        <textarea
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
          rows={5}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
          placeholder="متنی که می‌خواهید روی آن جست‌وجو کنید را اینجا وارد کنید"
        />
        <p className="text-xs text-slate-500 leading-5">
          متن می‌تواند فارسی یا انگلیسی باشد. به‌زودی نتایج هایلایت‌شده و
          گروه‌بندی شده اینجا نمایش داده می‌شود.
        </p>
      </div>
    </section>
  );
}
