export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const bodyData = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const { provider = "auto", prompt = "", imageDataUrl = "" } = bodyData;
    const cleanPrompt = String(prompt || "").trim();
    const lower = cleanPrompt.toLowerCase();

    if (typeof imageDataUrl === "string" && imageDataUrl.length > 2500000) {
      return res.status(413).json({
        error: "Image file is too large for server upload. Please select a smaller image."
      });
    }

    const geminiKey = (process.env.GOOGLE_AI_STUDIO_KEY || "").trim();
    const falKey = (process.env.FAL_AI_API_KEY || "").trim();
    const replicateKey = (process.env.REPLICATE_API_KEY || "").trim();
    const elevenKey = (process.env.ELEVENLABS_API_KEY || "").trim();
    const openaiKey = (process.env.OPENAI_API_KEY || "").trim();

    let target = provider;

    if (provider === "auto") {
      if (lower.includes("voice") || lower.includes("tts") || lower.includes("speak") || lower.includes("audio")) {
        target = "elevenlabs";
      } else if ((lower.includes("upscale") || lower.includes("enhance")) && replicateKey) {
        target = "replicate";
      } else if (
        imageDataUrl ||
        lower.includes("image") ||
        lower.includes("photo") ||
        lower.includes("draw") ||
        lower.includes("cartoon") ||
        lower.includes("horror") ||
        lower.includes("horor") ||
        lower.includes("edit") ||
        lower.includes("generate")
      ) {
        if (falKey) target = "fal";
        else if (replicateKey) target = "replicate";
        else if (openaiKey) target = "openai";
        else target = "gemini";
      } else if (geminiKey) {
        target = "gemini";
      } else if (falKey) {
        target = "fal";
      } else if (replicateKey) {
        target = "replicate";
      } else if (openaiKey) {
        target = "openai";
      } else if (elevenKey) {
        target = "elevenlabs";
      } else {
        return res.status(400).json({ error: "No API keys configured in Vercel." });
      }
    }

    async function readSafeJson(response) {
      const txt = await response.text();
      try {
        return { ok: response.ok, status: response.status, json: JSON.parse(txt), raw: txt };
      } catch {
        return { ok: false, status: response.status, json: null, raw: txt.slice(0, 200) };
      }
    }

    if (target === "gemini") {
      if (!geminiKey) return res.status(400).json({ error: "GOOGLE_AI_STUDIO_KEY is missing." });

      const parts = [];
      if (imageDataUrl && imageDataUrl.startsWith("data:")) {
        const match = imageDataUrl.match(/^data:([^;]+);base64,(.+)$/);
        if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
      }
      parts.push({ text: cleanPrompt || "Analyze and respond clearly." });

      const model = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ role: "user", parts }] })
        }
      );

      const parsed = await readSafeJson(apiRes);
      if (!parsed.ok) {
        return res.status(parsed.status || 500).json({
          error: parsed.json?.error?.message || parsed.raw || `Gemini HTTP ${parsed.status}`
        });
      }

      const text = (parsed.json?.candidates?.[0]?.content?.parts || [])
        .map(p => p.text || "")
        .join("\n")
        .trim();
      return res.status(200).json({ resultText: text || "Completed via Gemini." });
    }

    if (target === "fal") {
      if (!falKey) return res.status(400).json({ error: "FAL_AI_API_KEY is missing." });

      const endpoint = imageDataUrl
        ? (process.env.FAL_EDIT_MODEL || "fal-ai/flux/dev/image-to-image").trim()
        : (process.env.FAL_IMAGE_MODEL || "fal-ai/flux/schnell").trim();

      const payload = { prompt: cleanPrompt || "High quality visual" };
      if (imageDataUrl) {
        payload.image_url = imageDataUrl;
        payload.strength = 0.75;
      }

      const apiRes = await fetch(`https://fal.run/${endpoint}`, {
        method: "POST",
        headers: {
          "Authorization": `Key ${falKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const parsed = await readSafeJson(apiRes);
      if (!parsed.ok) {
        return res.status(parsed.status || 500).json({
          error: parsed.json?.detail || parsed.json?.message || parsed.raw || `fal.ai HTTP ${parsed.status}`
        });
      }

      const imgUrl = parsed.json?.images?.[0]?.url || parsed.json?.image?.url || "";
      return res.status(200).json({
        resultText: imgUrl ? "Image generated via fal.ai." : "Completed via fal.ai.",
        outputImageUrl: imgUrl
      });
    }

    if (target === "replicate") {
      if (!replicateKey) return res.status(400).json({ error: "REPLICATE_API_KEY is missing." });

      const modelSlug = (process.env.REPLICATE_MODEL || "black-forest-labs/flux-schnell").trim();
      const inputPayload = { prompt: cleanPrompt || "Enhanced visual output" };
      if (imageDataUrl) inputPayload.image = imageDataUrl;

      const apiRes = await fetch(`https://api.replicate.com/v1/models/${modelSlug}/predictions`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${replicateKey}`,
          "Content-Type": "application/json",
          "Prefer": "wait"
        },
        body: JSON.stringify({ input: inputPayload })
      });

      const parsed = await readSafeJson(apiRes);
      if (!parsed.ok) {
        return res.status(parsed.status || 500).json({
          error: parsed.json?.detail || parsed.raw || `Replicate HTTP ${parsed.status}`
        });
      }

      const rawOut = Array.isArray(parsed.json?.output) ? parsed.json.output[0] : parsed.json?.output;
      const outUrl = typeof rawOut === "string" && rawOut.startsWith("http") ? rawOut : "";
      return res.status(200).json({
        resultText: outUrl ? "Image generated via Replicate." : "Completed via Replicate.",
        outputImageUrl: outUrl
      });
    }

    if (target === "elevenlabs") {
      if (!elevenKey) return res.status(400).json({ error: "ELEVENLABS_API_KEY is missing." });

      const voiceId = (process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM").trim();
      const modelId = (process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2").trim();

      const apiRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
        method: "POST",
        headers: {
          "xi-api-key": elevenKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: cleanPrompt || "Hello from Zynova AI.", model_id: modelId })
      });

      if (!apiRes.ok) {
        const parsed = await readSafeJson(apiRes);
        return res.status(apiRes.status).json({
          error: parsed.json?.detail?.message || parsed.raw || `ElevenLabs HTTP ${apiRes.status}`
        });
      }

      const arrayBuf = await apiRes.arrayBuffer();
      const base64Audio = Buffer.from(arrayBuf).toString("base64");
      return res.status(200).json({
        resultText: "Voice generated via ElevenLabs.",
        outputAudioUrl: `data:audio/mpeg;base64,${base64Audio}`
      });
    }

    if (target === "openai") {
      if (!openaiKey) return res.status(400).json({ error: "OPENAI_API_KEY is missing." });

      const apiRes = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${openaiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: (process.env.OPENAI_IMAGE_MODEL || "gpt-image-1").trim(),
          prompt: cleanPrompt || "Detailed digital artwork",
          size: "1024x1024"
        })
      });

      const parsed = await readSafeJson(apiRes);
      if (!parsed.ok) {
        return res.status(parsed.status || 500).json({
          error: parsed.json?.error?.message || parsed.raw || `OpenAI HTTP ${parsed.status}`
        });
      }

      const item = parsed.json?.data?.[0] || {};
      const imgUrl = item.url || (item.b64_json ? `data:image/png;base64,${item.b64_json}` : "");
      return res.status(200).json({
        resultText: imgUrl ? "Image generated via OpenAI." : "Completed via OpenAI.",
        outputImageUrl: imgUrl
      });
    }

    return res.status(400).json({ error: `Unsupported AI provider: ${target}` });
  } catch (err) {
    return res.status(500).json({ error: err?.message || "Internal server error" });
  }
}
