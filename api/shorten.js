export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const longUrl = typeof req.body?.url === "string" ? req.body.url : "";
  if (!longUrl || !/^https:\/\//i.test(longUrl) || longUrl.length > 8000) {
    return res.status(400).json({ error: "A valid HTTPS URL is required." });
  }

  try {
    const response = await fetch("https://cleanuri.com/api/v1/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ url: longUrl })
    });
    const data = await response.json();
    if (!response.ok || !data.result_url) {
      return res.status(502).json({ error: data.error || "Short link service unavailable." });
    }
    return res.status(200).json({ shortUrl: data.result_url });
  } catch {
    return res.status(502).json({ error: "Could not create a short link right now." });
  }
}
