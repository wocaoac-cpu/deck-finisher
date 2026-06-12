// Cloudflare Pages advanced-mode worker.
// Handles POST /api/outline (one-line topic -> deck outline via DeepSeek);
// everything else falls through to the static assets.
// The LLM key lives ONLY as a Cloudflare secret (env.DEEPSEEK_API_KEY) — never in the repo.

const SYS = {
  en: `You are a presentation outline writer. Given a topic, output ONLY a slide outline in this exact markdown format — no preamble, no code fences:
# {punchy deck title}
> {one-line subtitle}
## {slide heading}
- {concise bullet, <= 12 words}
- {bullet}
## {slide heading}
- {bullet}
Rules: 5-7 slides total (first line is the # title slide). 2-4 bullets per slide. Tight, concrete, no filler. Reply in the topic's language if it is not English.`,
  zh: `你是演示大纲撰写者。给定主题，只输出以下严格 markdown 格式的幻灯大纲——不要前言、不要代码围栏：
# {有力的标题}
> {一句话副标题}
## {页标题}
- {精炼要点，不超过 16 字}
- {要点}
## {页标题}
- {要点}
规则：共 5-7 页（第一行 # 为封面页）。每页 2-4 个要点。具体、不啰嗦、无废话。`
};

async function handleOutline(request, env) {
  const json = v => new Response(JSON.stringify(v), { headers: { "content-type": "application/json; charset=utf-8" } });
  if (request.method !== "POST") return json({ error: "method", message: "POST only" });
  try {
    if (!env.DEEPSEEK_API_KEY) return json({ error: "no_key", message: "AI key not configured on this deployment." });
    const body = await request.json().catch(() => ({}));
    const topic = (body.topic || "").toString().trim().slice(0, 300);
    const lang = body.lang === "zh" ? "zh" : "en";
    if (!topic) return json({ error: "empty", message: "Topic is required." });

    const r = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + env.DEEPSEEK_API_KEY.trim(), "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: SYS[lang] },
          { role: "user", content: (lang === "zh" ? "主题：" : "Topic: ") + topic }
        ],
        temperature: 0.7, max_tokens: 900
      })
    });
    if (!r.ok) {
      const t = await r.text().catch(() => "");
      return json({ error: "upstream", status: r.status, message: "AI service error (" + r.status + ").", detail: t.slice(0, 160) });
    }
    const data = await r.json();
    let outline = ((data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "").trim();
    outline = outline.replace(/^```[a-z]*\s*/i, "").replace(/\s*```$/, "").trim();
    if (!outline.startsWith("#")) outline = "# " + topic + "\n" + outline;
    return json({ outline });
  } catch (e) {
    return json({ error: "exception", message: String((e && e.message) || e) });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/outline") return handleOutline(request, env);
    return env.ASSETS.fetch(request); // static files
  }
};
