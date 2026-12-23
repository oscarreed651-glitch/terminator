export default async (req, context) => {
  if (req.method !== "POST") {
    return new Response("Bot is online!");
  }

  try {
    const update = await req.json();
    const message = update.message;

    if (!message?.text) {
      return new Response("OK");
    }

    const ai = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${Netlify.env.get("GROQ_API_KEY")}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: message.text }]
        })
      }
    );

    const data = await ai.json();
    const reply = data.choices?.[0]?.message?.content || "Try again.";

    await fetch(
      `https://api.telegram.org/bot${Netlify.env.get("TELEGRAM_TOKEN")}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: message.chat.id,
          text: reply
        })
      }
    );

    return new Response("OK");
  } catch (error) {
    return new Response("Bot error", { status: 500 });
  }
};
