import RegexPlayground from "@/components/regex-playground";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-8 lg:px-12">
        <header className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
            آزمایشگر عبارات باقاعده به زبان فارسی
          </p>
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              آزمایشگر عبارات باقاعده (Regex)
            </h1>
            <p className="max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
              این ابزار کوچک به شما کمک می‌کند الگوهای Regex را به صورت زنده
              آزمایش کنید، پرچم‌ها را تغییر دهید، نتیجه‌ها را هایلایت‌شده ببینید
              و گروه‌های گرفته‌شده را بررسی کنید.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-100">
              محیط واکنش‌گرا و راست‌به‌چپ
            </span>
            <span className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-100">
              مثال‌های آماده برای شروع سریع
            </span>
            <span className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-100">
              نمایش فهرست نتایج و گروه‌ها
            </span>
          </div>
        </header>

        <RegexPlayground />
      </div>
    </div>
  );
}
