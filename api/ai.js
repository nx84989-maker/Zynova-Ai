export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { provider = "auto", prompt = "", imageDataUrl = "" } = req.body || {};
    const lower = String(prompt).toLowerCase();

    const geminiKey = (process.env.GOOGLE_AI_STUDIO_KEY || "").trim();
    const falKey = (process.env.FAL_AI_API_KEY || "").trim();
    const replicateKey = (process.env.REPLICATE_API_KEY || "").trim();
    const elevenKey = (process.env.ELEVENLABS_API_KEY || "").trim();
    const openaiKey = (process.env.OPENAI_API_KEY || "").trim();

    let target = provider;
    if (target === "auto") {
      if ((lower.includes("voice") || lower.includes("tts") || lower.includes("speak")) && elevenKey) {
        target = "elevenlabs";
      } else if ((lower.includes("upscale") || lower.includes("enhance")) && replicateKey) {
        target = "replicate";
      } else if ((lower.includes("image") || lower.includes("photo") || lower.includes("draw")) && falKey) {
        target = "fal";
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
        return res.status(400).json({ error: "No API key configured in Vercel Environment Variables." });
      }
    }

    if (target === "gemini") {
      if (!geminiKey) return res.status(400).json({ error: "GOOGLE_AI_STUDIO_KEY is missing." });
      const parts = [];
      if (imageDataUrl && imageDataUrl.startsWith("data:")) {
        const [meta, base64] = imageDataUrl.split(",");
        const mimeType = (meta.match(/data:(.*?);base64/) || [])[1] || "image/jpeg";
        if (base64) parts.push({ inlineData: { mimeType, data: base64 } });
      }
      parts.push({ text: prompt || "Analyze and respond clearly." });

      const model = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ role: "user", parts }] })
        }
      );
      const data = await apiRes.json();
      if (!apiRes.ok) return res.status(apiRes.status).json({ error: data?.error?.message || "Gemini API error" });

      const resultText = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("\n").trim();
      return res.status(200).json({ resultText: resultText || "Empty response from Gemini." });
    }

    if (target === "fal") {
      if (!falKey) return res.status(400).json({ error: "FAL_AI_API_KEY is missing." });
      const endpoint = (process.env.FAL_IMAGE_MODEL || "fal-ai/flux/schnell").trim();
      const payload = { prompt: prompt || "High quality studio visual" };
      if (imageDataUrl && imageDataUrl.startsWith("data:")) payload.image_url = imageDataUrl;

      const apiRes = await fetch(`https://fal.run/${endpoint}`, {
        method: "POST",
        headers: {
          "Authorization": `Key ${falKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      const data = await apiRes.json();
      if (!apiRes.ok) return res.status(apiRes.status).json({ error: data?.detail || data?.message || "fal.ai error" });

      const outputImageUrl = data?.images?.[0]?.url || data?.image?.url || "";
      return res.status(200).json({
        resultText: outputImageUrl ? `Generated via fal.ai (${endpoint}).` : JSON.stringify(data).slice(0, 500),
        outputImageUrl
      });
    }

    if (target === "replicate") {
      if (!replicateKey) return res.status(400).json({ error: "REPLICATE_API_KEY is missing." });
      const modelSlug = (process.env.REPLICATE_MODEL || "black-forest-labs/flux-schnell").trim();
      const inputObj = { prompt: prompt || "Enhanced visual output" };
      if (imageDataUrl && imageDataUrl.startsWith("data:")) inputObj.image = imageDataUrl;

      const apiRes = await fetch(`https://api.replicate.com/v1/models/${modelSlug}/predictions`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${replicateKey}`,
          "Content-Type": "application/json",
          "Prefer": "wait"
        },
        body: JSON.stringify({ input: inputObj })
      });
      const data = await apiRes.json();
      if (!apiRes.ok) return res.status(apiRes.status).json({ error: data?.detail || "Replicate error" });

      const rawOut = Array.isArray(data?.output) ? data.output[0] : data?.output;
      const outputImageUrl = typeof rawOut === "string" && rawOut.startsWith("http") ? rawOut : "";
      return res.status(200).json({
        resultText: outputImageUrl ? `Generated via Replicate (${modelSlug}).` : `Status: ${data?.status || "completed"}`,
        outputImageUrl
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
        body: JSON.stringify({
          text: prompt || "Hello from Zynova AI.",
          model_id: modelId
        })
      });
      if (!apiRes.ok) {
        const errData = await apiRes.json().catch(() => ({}));
        return res.status(apiRes.status).json({ error: errData?.detail?.message || errData?.detail || "ElevenLabs error" });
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
      const model = (process.env.OPENAI_IMAGE_MODEL || "gpt-image-1").trim();

      const apiRes = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${openaiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model,
          prompt: prompt || "Detailed digital artwork",
          size: "1024x1024"
        })
      });
      const data = await apiRes.json();
      if (!apiRes.ok) return res.status(apiRes.status).json({ error: data?.error?.message || "OpenAI error" });

      const item = data?.data?.[0] || {};
      const outputImageUrl = item.url || (item.b64_json ? `data:image/png;base64,${item.b64_json}` : "");
      return res.status(200).json({
        resultText: outputImageUrl ? "Image generated via OpenAI." : "Completed via OpenAI.",
        outputImageUrl
      });
    }

    return res.status(400).json({ error: "Unknown AI provider." });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
}
