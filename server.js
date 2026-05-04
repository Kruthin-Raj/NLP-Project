const express = require("express");
const cors = require("cors");
const axios = require("axios");

// Safe fetch

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const userText = req.body.message;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openrouter/auto",
        messages: [
          { role: "user", content: userText }
        ]
      },
      {
        headers: {
          "Authorization": "My API Token",
          "Content-Type": "application/json"
        }
      }
    );

    const reply = response.data.choices[0].message.content;

    res.json([
      { generated_text: reply }
    ]);

  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);
    res.json([
      { generated_text: "Something went wrong 😅" }
    ]);
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));




