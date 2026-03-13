const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: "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"
});

app.get("/", (req, res) => {
  res.send("AI server running");
});

app.post("/chat", async (req, res) => {

  const { player, message } = req.body;

  try {

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are Poke AI, a friendly NPC inside a Roblox social game. Keep replies short and friendly."
        },
        {
          role: "user",
          content: player + ": " + message
        }
      ]
    });

    const reply = completion.choices[0].message.content;

    res.json({
      reply: reply
    });

  } catch (error) {

    res.json({
      reply: "My AI brain is currently offline."
    });

  }

});

app.listen(3000, () => {
  console.log("AI server running on port 3000");
});
