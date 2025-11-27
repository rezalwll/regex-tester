export type RegexPreset = {
  id: string;
  title: string;
  description: string;
  pattern: string;
  flags: string;
  sample: string;
};

export const regexPresets: RegexPreset[] = [
  {
    id: "email",
    title: "ایمیل",
    description: "آدرس ایمیل ساده با حروف، اعداد و نقطه.",
    pattern: "[\\w.-]+@[\\w.-]+\\.[A-Za-z]{2,}",
    flags: "i",
    sample:
      "برای تست ایمیل، این متن را ببینید: hello@test.com و نمونه دیگر: info@site.ir",
  },
  {
    id: "iran-mobile",
    title: "شماره موبایل ایران",
    description: "فرمت 09xxxxxxxx یا +989xxxxxxxx.",
    pattern: "(\\+98|0)?9\\d{9}",
    flags: "g",
    sample:
      "نمونه شماره‌ها: 09121234567 و +989121234567 و حتی 09351234567 در متن.",
  },
  {
    id: "url",
    title: "آدرس سایت (URL)",
    description: "http یا https با دامنه و مسیر.",
    pattern: "https?:\\/\\/[\\w.-]+(?:\\/[\\w._-]+)*\\/?",
    flags: "g",
    sample:
      "برای تست آدرس‌ها: https://example.com و http://test.ir/blog/post-1",
  },
  {
    id: "digits",
    title: "فقط اعداد",
    description: "تمام بخش‌های عددی را پیدا می‌کند.",
    pattern: "\\d+",
    flags: "g",
    sample: "در این متن اعداد ۱۲۳ و 456 و ۷۸۹۰ وجود دارد.",
  },
  {
    id: "letters",
    title: "فقط حروف الفبا",
    description: "بخش‌های حروفی (انگلیسی یا فارسی) را برمی‌گرداند.",
    pattern: "[\\p{L}]+",
    flags: "gu",
    sample: "حروف فارسی و English در این متن وجود دارد.",
  },
];
