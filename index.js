const express = require("express");
const dotenv = require("dotenv");
const { sendEmail } = require("./sendMail.js");
dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, Express!");
});

// this is the endpoint to send email we can take input from body or frontend
// otherwise we can se static template in constant file
app.post("/send-email", async (req, res) => {
  try {
    const { to, cc, subject, text, html } = req.body;
    const response = await sendEmail({ to, cc, subject, text, html });
    if (response.error) {
      return res
        .status(500)
        .json({ message: "Failed to send email", error: response.error });
    }
    return res
      .status(200)
      .json({ message: "Email sent successfully", response });
  } catch (error) {
    throw error;
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port✔✔✔✔🎉🎉🎉😊😊 ${PORT}`);
});
