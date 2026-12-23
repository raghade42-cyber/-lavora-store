const express = require("express");
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })
  : null;
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("LAVORA Server is Running");
});

app.post("/shein", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      success: false,
      message: "No SHEIN link received"
    });
  }

  res.json({
    success: true,
    message: "Server received the link successfully",
    link: url
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
