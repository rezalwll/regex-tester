"use client";

import { useEffect, useMemo, useState } from "react";
import { findMatches, type RegexMatch } from "@/lib/regex";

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
  const [matches, setMatches] = useState<RegexMatch[]>([]);
  const [error, setError] = useState<string | undefined>();
  const [appliedFlags, setAppliedFlags] = useState("");

  const activeFlagString = useMemo(
    () =>
      (Object.keys(flags) as FlagKey[])
        .filter((flag) => flags[flag])
        .join(""),
    [flags],
  );

  const toggleFlag = (flag: FlagKey) => {
    setFlags((prev) => ({ ...prev, [flag]: !prev[flag] }));
  };

  useEffect(() => {
    if (!pattern.trim()) {
      setError("لطفاً یک الگوی Regex وارد کنید.");
      setMatches([]);
      return;
    }

    const result = findMatches(pattern, activeFlagString, testText);
    setMatches(result.matches);
    setError(result.error);
    setAppliedFlags(result.appliedFlags);
  }, [activeFlagString, pattern, testText]);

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
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}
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
          متن می‌تواند فارسی یا انگلیسی باشد. نتایج به‌صورت زنده محاسبه
          می‌شوند و پرچم‌های فعال در بالا نمایش داده شده‌اند.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 text-sm text-slate-700">
        <span className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">
          پرچم‌های اعمال‌شده: {appliedFlags || "بدون پرچم"}
        </span>
        <span className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">
          تعداد تطابق‌ها: {matches.length}
        </span>
        <span className="text-xs text-slate-500">
          جدول نتایج و هایلایت متن در ادامه نمایش داده خواهد شد.
        </span>
      </div>
    </section>
  );
}
