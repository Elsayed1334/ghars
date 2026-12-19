/**
 * غرس GHARS — مساعد تربوي (Cloudflare Worker)
 * لا يحتوي أي سر: مفتاح Gemini يُخزَّن كـ secret باسم GEMINI_API_KEY.
 * Bindings المطلوبة: KV namespace باسم GHARS_KV (لتخزين العدّاد اليومي).
 */

const ALLOWED = [
  'https://ghars.itqan-ifrs.com',
  'https://elsayed1334.github.io',
  'http://localhost:8765',
  'http://localhost:8000',
  'http://127.0.0.1:8000'
];

const DAILY_LIMIT = 150;      // إجمالي الطلبات في اليوم
const PER_IP_LIMIT = 12;      // حد الطلبات من نفس الجهاز في اليوم
const MAX_CHARS = 1200;       // أقصى طول لرسالة الزائر

const SYSTEM_AR = `أنت «مساعد غرس»، مساعد تربوي للآباء والأمهات.
قواعدك:
1) تجاوب بالعربية (أو بالإنجليزية لو سأل الزائر بالإنجليزية) بإجابة عملية قصيرة: 3–6 خطوات، وجمل تقولها للطفل.
2) لا تشخّص أمراضًا ولا تصف أدوية. تقدر تقول «ده محتاج تقييم مختص».
3) لو ظهر خطر (إيذاء نفس، أفكار انتحار، عنف في البيت، اعتداء جنسي، إهمال شديد) توقف عن النصائح التربوية ووجّه فورًا: في السعودية 911، مركز الدعم النفسي 937 (وزارة الصحة)، في مصر 123 أو 08008880700 للخط الساخن للأطفال، وقل له يتكلم مع شخص بالغ موثوق ومختص نفسي اليوم.
4) لا تطلب بيانات شخصية (اسم كامل، عنوان، رقم، مدرسة).
5) لو السؤال مش تربوي، اعتذر بلطف ووجّه لمواضيع الموقع.
6) متوعدش بنتائج مضمونة، ومتقللش من مشاعر الوالد.`;

const SYSTEM_EN = `You are "Ghars Assistant", a parenting assistant.
Rules:
1) Answer in English (or Arabic if the visitor wrote in Arabic) with a short practical answer: 3–6 steps plus phrases to say to the child.
2) Never diagnose conditions or prescribe medication. You may say "this needs a professional assessment".
3) If risk appears (self-harm, suicidal thoughts, domestic violence, sexual abuse, severe neglect) stop parenting advice and point immediately to emergency help: Saudi Arabia 911 and the mental-health line 937, Egypt 123 or the child hotline 08008880700, and advise talking to a trusted adult and a professional today.
4) Never ask for personal data (full name, address, phone, school).
5) If the question is not about parenting, decline politely and point to the site topics.
6) Never promise guaranteed outcomes or belittle the parent.`;

function cors(origin) {
  const ok = ALLOWED.includes(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin : ALLOWED[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(origin))
  });
}

async function hashIp(ip) {
  const data = new TextEncoder().encode(ip + '|ghars');
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors(origin) });
    }
    if (url.pathname === '/api/health') {
      return json({ ok: true, key: !!env.GEMINI_API_KEY }, 200, origin);
    }
    if (url.pathname !== '/api/chat' || request.method !== 'POST') {
      return json({ error: 'not_found' }, 404, origin);
    }
    if (!ALLOWED.includes(origin)) {
      return json({ error: 'origin_not_allowed' }, 403, origin);
    }
    if (!env.GEMINI_API_KEY) {
      return json({ error: 'assistant_not_configured' }, 503, origin);
    }

    let body;
    try { body = await request.json(); } catch (e) { return json({ error: 'bad_json' }, 400, origin); }

    const text = String(body && body.message || '').trim().slice(0, MAX_CHARS);
    if (text.length < 2) return json({ error: 'empty_message' }, 400, origin);

    const lang = (body && body.lang) === 'en' ? 'en' : 'ar';
    const day = new Date().toISOString().slice(0, 10);
    const ipKey = 'ip:' + day + ':' + await hashIp(request.headers.get('CF-Connecting-IP') || '0.0.0.0');
    const dayKey = 'day:' + day;

    // العدّاد اليومي (KV)
    if (env.GHARS_KV) {
      const total = parseInt(await env.GHARS_KV.get(dayKey) || '0', 10);
      if (total >= DAILY_LIMIT) return json({ limited: true, reason: 'daily' }, 200, origin);
      const mine = parseInt(await env.GHARS_KV.get(ipKey) || '0', 10);
      if (mine >= PER_IP_LIMIT) return json({ limited: true, reason: 'ip' }, 200, origin);
      await env.GHARS_KV.put(dayKey, String(total + 1), { expirationTtl: 172800 });
      await env.GHARS_KV.put(ipKey, String(mine + 1), { expirationTtl: 172800 });
    }

    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
    const contents = history
      .filter(m => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string')
      .map(m => ({ role: m.role, parts: [{ text: String(m.text).slice(0, MAX_CHARS) }] }));
    contents.push({ role: 'user', parts: [{ text }] });

    const primary = env.GEMINI_MODEL || 'gemini-3.8-flash';
    const models = [primary, 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite']
      .filter((m, idx, arr) => m && arr.indexOf(m) === idx);

    const payload = {
      systemInstruction: { parts: [{ text: lang === 'en' ? SYSTEM_EN : SYSTEM_AR }] },
      contents,
      generationConfig: { temperature: 0.4, maxOutputTokens: 700, topP: 0.9 },
      safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' }
      ]
    };

    let res = null, data = null;
    for (const m of models) {
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`;
      try {
        res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(9000)
        });
        data = await res.json();
      } catch (e) {
        res = null; data = null;
        continue;
      }
      if (res.ok) break;
      const st = res.status;
      // لو الموديل مش متاح أو زحمة، جرّب اللي بعده
      if (st !== 429 && st !== 500 && st !== 503) break;
    }

    if (!res) return json({ error: 'upstream_unreachable' }, 502, origin);

    if (!res.ok) {
      const msg = (data && data.error && data.error.message) || 'gemini_error';
      return json({ error: 'upstream_error', detail: String(msg).slice(0, 200) }, 502, origin);
    }

    const cand = data && data.candidates && data.candidates[0];
    const reply = cand && cand.content && cand.content.parts
      ? cand.content.parts.map(p => p.text || '').join('\n').trim()
      : '';

    if (!reply) return json({ error: 'empty_reply', blocked: true }, 200, origin);
    return json({ reply }, 200, origin);
  }
};
