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

        <section className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:grid-cols-3">
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">نکته ۱</h2>
            <p className="text-sm leading-6 text-slate-700">
              اگر پرچم g را بردارید، فقط اولین تطابق نشان داده می‌شود. برای مشاهده
              همه تطابق‌ها این پرچم را فعال نگه دارید.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">نکته ۲</h2>
            <p className="text-sm leading-6 text-slate-700">
              در صورت فعال کردن پرچم u، کاراکترهای فارسی و سایر حروف یونیکد به
              درستی تشخیص داده می‌شوند.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">نکته ۳</h2>
            <p className="text-sm leading-6 text-slate-700">
              از مثال‌های آماده برای یادگیری سریع استفاده کنید و سپس الگو را به
              نیاز خود سفارشی نمایید.
            </p>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 p-6 shadow-inner">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-blue-900">
              راهنمای سریع عبارات باقاعده
            </h2>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
              مرور الگوهای پرکاربرد
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "کاراکتر هرچیز (.)", example: ".", note: "هر کاراکتری جز \\n" },
              { title: "عدد (\\d)", example: "\\d+", note: "اعداد متوالی" },
              { title: "کلمه (\\w)", example: "\\w+", note: "حروف/اعداد و زیرخط" },
              { title: "شروع/پایان (^/$)", example: "^شروع.*پایان$", note: "سربرگ و انتهای خط" },
              { title: "گروه‌گیری", example: "(\\+98|0)?9\\d{9}", note: "پرانتز برای گروه‌ها" },
              { title: "کلاس حروف", example: "[A-Za-z]{3,5}", note: "الگوهای محدود شده" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-white/70 p-4 text-right shadow-sm ring-1 ring-blue-100"
              >
                <p className="text-sm font-bold text-blue-900">{item.title}</p>
                <p className="mt-2 inline-block rounded-md bg-slate-900 px-2 py-1 font-mono text-xs text-blue-100">
                  {item.example}
                </p>
                <p className="mt-2 text-xs text-slate-700">{item.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
