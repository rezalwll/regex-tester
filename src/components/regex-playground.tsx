"use client";

import { useEffect, useMemo, useState } from "react";
import { regexPresets } from "@/data/presets";
import { findMatches, type RegexMatch } from "@/lib/regex";

type FlagKey = "g" | "i" | "m" | "u";

const defaultText = `این یک متن نمونه فارسی است تا الگوهای شما روی آن آزمایش شود.
می‌توانید هر متنی وارد کنید و نتیجه را ببینید. اعداد ۱۲۳۴۵ و 12345 و ایمیل test@example.com هم وجود دارد.`;

export default function RegexPlayground() {
  const [pattern, setPattern] = useState("\\d+");
  const [flags, setFlags] = useState<Record<FlagKey, boolean>>({
    g: true,
    i: false,
    m: false,
    u: false,
  });
  const [testText, setTestText] = useState(defaultText);
  const [matches, setMatches] = useState<RegexMatch[]>([]);
  const [error, setError] = useState<string | undefined>();
  const [appliedFlags, setAppliedFlags] = useState("");
  const [presetId, setPresetId] = useState<string | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  const activeFlagString = useMemo(
    () =>
      (Object.keys(flags) as FlagKey[])
        .filter((flag) => flags[flag])
        .join(""),
    [flags],
  );

  const highlightedSegments = useMemo(() => {
    if (!matches.length) {
      return [{ text: testText, highlighted: false }];
    }

    const parts: { text: string; highlighted: boolean; key: string }[] = [];
    let lastIndex = 0;

    matches.forEach((match, idx) => {
      if (match.start > lastIndex) {
        parts.push({
          text: testText.slice(lastIndex, match.start),
          highlighted: false,
          key: `t-${idx}-${lastIndex}`,
        });
      }
      parts.push({
        text: match.text,
        highlighted: true,
        key: `h-${idx}-${match.start}`,
      });
      lastIndex = match.end;
    });

    if (lastIndex < testText.length) {
      parts.push({
        text: testText.slice(lastIndex),
        highlighted: false,
        key: `t-end-${lastIndex}`,
      });
    }

    return parts;
  }, [matches, testText]);

  const toggleFlag = (flag: FlagKey) => {
    setFlags((prev) => ({ ...prev, [flag]: !prev[flag] }));
  };

  const applyPreset = (id: string) => {
    const preset = regexPresets.find((p) => p.id === id);
    if (!preset) return;

    setPattern(preset.pattern);
    setTestText(preset.sample);
    setPresetId(id);

    const nextFlags: Record<FlagKey, boolean> = { g: false, i: false, m: false, u: false };
    preset.flags.split("").forEach((f) => {
      if (f === "g" || f === "i" || f === "m" || f === "u") {
        nextFlags[f] = true;
      }
    });
    setFlags(nextFlags);
  };

  const resetFields = () => {
    setPattern("\\d+");
    setFlags({ g: true, i: false, m: false, u: false });
    setTestText(defaultText);
    setPresetId(null);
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

  useEffect(() => {
    const raw = localStorage.getItem("regex-tester-fa");
    if (!raw) {
      setHasLoaded(true);
      return;
    }
    try {
      const saved = JSON.parse(raw) as {
        pattern?: string;
        flags?: Record<FlagKey, boolean>;
        text?: string;
        presetId?: string | null;
      };
      if (saved.pattern) setPattern(saved.pattern);
      if (saved.flags) setFlags(saved.flags);
      if (saved.text) setTestText(saved.text);
      if (typeof saved.presetId === "string") setPresetId(saved.presetId);
      setHasLoaded(true);
    } catch {
      setHasLoaded(true);
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    localStorage.setItem(
      "regex-tester-fa",
      JSON.stringify({
        pattern,
        flags,
        text: testText,
        presetId,
      }),
    );
  }, [flags, hasLoaded, pattern, presetId, testText]);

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
            {(["g", "i", "m", "u"] as FlagKey[]).map((flag) => (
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
                      : flag === "m"
                        ? "حالت چندخطی برای تطبیق ^ و $"
                        : "پشتیبانی یونیکد برای حروف فارسی/بین‌المللی"
                }
              >
                <span className="font-semibold">{flag}</span>
                <span className="text-xs text-slate-500">
                  {flag === "g"
                    ? "سراسری"
                    : flag === "i"
                      ? "غیرحساس"
                      : flag === "m"
                        ? "چندخطی"
                        : "یونیکد"}
                </span>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 leading-5">
            پرچم g تمام نتایج را برمی‌گرداند، i حساسیت به حروف را حذف می‌کند،
            m باعث می‌شود ^ و $ روی خطوط جداگانه هم کار کنند و u برای پشتیبانی
            از حروف یونیکد مانند فارسی است.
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
        <div className="ms-auto">
          <button
            type="button"
            onClick={resetFields}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
          >
            بازنشانی به حالت اولیه
          </button>
        </div>
      </div>

      <div className="space-y-3 border-t border-slate-100 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-slate-800">
            مثال‌های آماده برای شروع سریع
          </p>
          {presetId && (
            <span className="text-xs text-slate-500">
              مثال فعال: {regexPresets.find((p) => p.id === presetId)?.title}
            </span>
          )}
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {regexPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.id)}
              className={`group flex h-full flex-col justify-between rounded-xl border px-4 py-3 text-right transition ${
                presetId === preset.id
                  ? "border-blue-500 bg-blue-50/60 shadow-sm"
                  : "border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm"
              }`}
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">{preset.title}</p>
                <p className="text-xs leading-5 text-slate-600">
                  {preset.description}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                <span className="rounded-full bg-slate-100 px-2 py-1 font-mono">
                  {preset.pattern}
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-1">
                  پرچم‌ها: {preset.flags || "—"}
                </span>
              </div>
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 leading-5">
          با انتخاب هر مثال، الگو، پرچم‌ها و متن نمونه تنظیم می‌شود تا سریع نتیجه
          را ببینید و سفارشی‌سازی کنید.
        </p>
      </div>

      <div className="grid gap-6 border-t border-slate-100 p-6 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-800">
            نمایش هایلایت‌شده
          </p>
          <div className="min-h-[160px] whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-7 text-slate-800">
            {matches.length === 0 ? (
              <span className="text-slate-500">هیچ موردی یافت نشد.</span>
            ) : (
              highlightedSegments.map((segment) =>
                segment.highlighted ? (
                  <mark
                    key={segment.key}
                    className="rounded-md bg-yellow-200 px-0.5 font-semibold text-slate-900 underline decoration-dotted decoration-slate-600"
                  >
                    {segment.text}
                  </mark>
                ) : (
                  <span key={segment.key}>{segment.text}</span>
                ),
              )
            )}
          </div>
          <p className="text-xs text-slate-500 leading-5">
            هر بخش زرد رنگ یکی از تطابق‌های الگو است. برای گروه‌ها و ایندکس‌ها
            جدول کنار را ببینید.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-800">
            فهرست نتایج و گروه‌ها
          </p>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-5 bg-slate-50 px-3 py-2 text-[13px] font-semibold text-slate-700">
              <span>#</span>
              <span>متن</span>
              <span>شروع</span>
              <span>پایان</span>
              <span>گروه‌ها</span>
            </div>
            <div className="divide-y divide-slate-100 text-sm">
              {matches.length === 0 ? (
                <div className="px-3 py-4 text-slate-500">هیچ نتیجه‌ای نیست.</div>
              ) : (
                matches.map((match) => (
                  <div
                    key={`${match.index}-${match.start}`}
                    className="grid grid-cols-5 items-start px-3 py-3 text-slate-800"
                  >
                    <span className="text-sm font-semibold text-blue-700">
                      {match.index}
                    </span>
                    <span className="truncate" title={match.text}>
                      {match.text || "—"}
                    </span>
                    <span className="text-slate-600">{match.start}</span>
                    <span className="text-slate-600">{match.end}</span>
                    <span className="space-y-1 text-xs text-slate-600">
                      {match.groups.length === 0 ? (
                        <span className="text-slate-400">گروهی ندارد</span>
                      ) : (
                        match.groups.map((g, idx) => (
                          <span
                            key={`${match.index}-g-${idx}`}
                            className="block rounded bg-slate-100 px-2 py-1"
                          >
                            گروه {idx + 1}: {g || "—"}
                          </span>
                        ))
                      )}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-5">
            ایندکس‌ها بر اساس کاراکترهای متن محاسبه شده‌اند (صفرمبنا). اگر پرچم
            g فعال باشد همه تطابق‌ها فهرست می‌شوند.
          </p>
        </div>
      </div>
    </section>
  );
}
