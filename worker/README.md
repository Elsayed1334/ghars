# غرس — مساعد تربوي (Cloudflare Worker)

بروكسي صغير بين موقع غرس و Gemini. المفتاح **مش** في الكود: بيتخزن كـ secret في الـWorker.

## الإعداد (مرة واحدة)
1. أنشئ KV namespace باسم `GHARS_KV` واربطه بالـWorker باسم `GHARS_KV`.
2. أضف secret باسم `GEMINI_API_KEY` (قيمة المفتاح من Google AI Studio).
3. (اختياري) متغير `GEMINI_MODEL` — الافتراضي `gemini-2.0-flash`.
4. انشر `worker.js` كـ Worker.

## الحدود
- 150 طلب في اليوم لكل الموقع (`DAILY_LIMIT`).
- 12 طلب في اليوم من نفس الجهاز (`PER_IP_LIMIT`).
- لما يوصل الحد بيرجع `{limited:true}` والموقع بيعرض الحلول الجاهزة من مكتبة المشاكل.

## الـ API
`POST /api/chat` — `{ message, lang: "ar"|"en", history:[{role:"user"|"model", text}] }`
يرجع `{ reply }` أو `{ limited: true }` أو `{ error }`.

`GET /api/health` — `{ ok: true, key: true|false }`.

## CORS
مسموح بس لأصل الموقع: `https://elsayed1334.github.io` (ومحليًا للتجربة).
