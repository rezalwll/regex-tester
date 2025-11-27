# Farsi Regex Tester

یک ابزار فارسی برای آزمون و آموزش عبارات باقاعده (Regex) در یک صفحه واکنش‌گرا و راست‌به‌چپ.

> English: A right-to-left, Farsi-first Regex playground built with Next.js, TypeScript, and Tailwind.

## Table of Contents
- Overview (English)
- Features
- Tech Stack
- Getting Started
- Project Structure
- How the Regex Logic Works
- Regex Tutorial (mini)
- استفاده از برنامه (فارسی)
- Testing
- Future Improvements
- Contributing
- License

## Overview (English)
Farsi Regex Tester is a small yet focused playground for experimenting with regular expressions. It is designed for Farsi-speaking developers who want a friendly UI to write patterns, toggle flags, paste text, and immediately see matches highlighted with indices and captured groups.

Why a Farsi tester?
- Many tutorials and tools are English-only; this app uses Persian UI and RTL layout to reduce friction.
- Preset examples help you start quickly with common needs like Iranian phone numbers or URLs.
- Educational notes and a mini tutorial are embedded so beginners can learn while testing.

## Features
- Farsi UI with RTL layout and Vazirmatn typography.
- Pattern input with validation and clear error messages.
- Flag toggles (`g`, `i`, `m`, optional `u`) with helper text.
- Large test textarea for multi-line input.
- Highlighted matches inside the text area output.
- Structured match list with indices and captured groups.
- Preset examples (email, Iran mobile, URL, digits, letters) that preload pattern, flags, and sample text.
- Optional localStorage persistence for pattern, flags, and text.
- Quick tips + reference guide for common regex tokens.
- Tests using Vitest + React Testing Library.

## Tech Stack
- Next.js (App Router) + React 19
- TypeScript
- Tailwind CSS (Next.js v4 config)
- Vitest + React Testing Library + jsdom
- ESLint (Next.js config)

## Getting Started
### Requirements
- Node.js 18+ (recommended: latest LTS)
- npm (ships with Node)

### Installation
```bash
git clone <repo-url>
cd regex-tester-fa
npm install
```

### Run the dev server
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

### Build for production
```bash
npm run build
npm start
```

## Project Structure
Key folders and files:
- `src/app/` — Next.js App Router entry points, layout and page.
  - `layout.tsx` sets RTL (`dir="rtl"`), Vazirmatn font, and Farsi metadata.
  - `page.tsx` renders the hero, tips, reference guide, and the playground component.
- `src/components/regex-playground.tsx` — main interactive UI (pattern, flags, text, highlights, match list, presets, persistence).
- `src/data/presets.ts` — preset regex examples with descriptions and sample text.
- `src/lib/regex.ts` — regex utilities: safe `RegExp` creation, flag normalization, match extraction with indices and groups.
- `tests/` — Vitest + RTL tests for utilities and the playground component.
- `vitest.config.ts`, `vitest.setup.ts` — test configuration and jest-dom setup.
- `tsconfig.json` — TypeScript settings with alias `@` → `src`.

## How the Regex Logic Works
1) **Flag normalization**: `normalizeFlags` keeps only supported flags (`g`, `i`, `m`, `u`) and removes duplicates.
2) **Safe RegExp creation**: `createRegExp` wraps `new RegExp(pattern, flags)` in try/catch. On error, it returns the error message so the UI can show a friendly warning instead of crashing.
3) **Matching**: `findMatches` uses `regex.exec` in a loop when `g` is enabled, pushing each match with:
   - `text` (matched string)
   - `start` and `end` indices
   - `groups` (captured groups via `match.slice(1)`)
   - An `index` counter
   Empty-string matches bump `lastIndex` to avoid infinite loops.
4) **Highlighting**: The UI slices the original text using match indices, creating segments where matches are wrapped in `<mark>` with yellow background.
5) **Display**: A table lists each match with its start/end positions and group values. If `g` is off, only the first match is shown.
6) **Persistence**: Pattern, flags, text, and last preset id are stored in `localStorage` after the first render.

## Regex Tutorial (mini)
Regular expressions are patterns used to search and manipulate text.

### Basic Tokens
- `.` — any single character (except newline).
- `\\d` — digit (`0-9`).
- `\\w` — word character (letters, digits, underscore).
- `\\s` — whitespace (space, tab, newline).

### Anchors
- `^` — start of line.
- `$` — end of line.

### Quantifiers
- `*` — 0 or more.
- `+` — 1 or more.
- `?` — 0 or 1 (optional).
- `{n}` — exactly `n` times.
- `{n,}` — at least `n` times.
- `{n,m}` — between `n` and `m` times.

### Character Classes
- `[abc]` — any of `a`, `b`, or `c`.
- `[A-Za-z]` — any English letter.
- `[^0-9]` — not a digit.

### Groups and Alternation
- `(pattern)` — capture group.
- `(?:pattern)` — non-capturing group.
- `(a|b)` — alternation (either `a` or `b`).

### Preset Examples Explained
- **Email**: `[\\w.-]+@[\\w.-]+\\.[A-Za-z]{2,}`  
  - Username, `@`, domain, dot, and a 2+ letter TLD.
- **Iran Mobile**: `(\\+98|0)?9\\d{9}`  
  - Optional `+98` or `0`, then `9` and 9 digits.
- **URL**: `https?:\\/\\/[\\w.-]+(?:\\/[\\w._-]+)*\\/?`  
  - `http` or `https`, domain, optional path segments.
- **Digits**: `\\d+`  
  - One or more digits.
- **Letters**: `[\\p{L}]+` with flag `u`  
  - All Unicode letters (Persian + others).

## استفاده از برنامه (فارسی)
- **الگو**: در فیلد «الگوی Regex» بنویسید، بدون اسلش‌های `/ /`. خطاهای نوشتاری بلافاصله نمایش داده می‌شوند.
- **پرچم‌ها**: با دکمه‌های g، i، m، u رفتار جست‌وجو را تغییر دهید (سراسری، غیرحساس، چندخطی، یونیکد).
- **متن آزمایشی**: متن فارسی/انگلیسی را در textarea قرار دهید؛ نتایج بلافاصله محاسبه می‌شود.
- **هایلایت**: تطابق‌ها در خروجی با پس‌زمینه زرد و خط زیرین مشخص می‌شوند.
- **جدول نتایج**: شاخص شروع/پایان، متن تطابق و گروه‌های گرفته‌شده را نشان می‌دهد.
- **مثال‌های آماده**: با کلیک روی کارت‌ها، الگو و متن نمونه بارگذاری می‌شود تا سریع نتیجه بگیرید.
- **بازنشانی**: دکمه «بازنشانی به حالت اولیه» همه مقادیر را به حالت پیش‌فرض برمی‌گرداند.

## Testing
- Run all tests: `npm test`
- Coverage (text + HTML): `npm test -- --coverage`
- Tests cover:
  - Regex utility normalization, safe creation, and match extraction.
  - Component behavior: default matches, pattern change, preset activation.

## Future Improvements
- Dark mode and font size switcher.
- Custom preset saving/loading.
- Shareable links (persist pattern + text in URL).
- More presets (کدملی، تاریخ جلالی، شناسه شبا).
- Keyboard shortcuts for quick toggling of flags.

## Contributing
1) Fork and clone the repository.
2) Create a feature branch and keep commits small and focused.
3) Run `npm run lint` and `npm test` before opening a PR.
4) Use clear commit messages; follow the existing style.

## License
MIT by default. Feel free to adapt for your team or classroom.
