import express from "express";
import axios from "axios";
const app = express();

app.get("/token", async (req, res) => {
  try {
    const params = new URLSearchParams();
    params.append("grant_type", "password");
    params.append("username", process.env.AC_USER);
    params.append("password", process.env.AC_PASS);

    const r = await axios.post("https://integracao.autocerto.com/oauth/token", params.toString(), {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0",
        "Origin": "https://integracao.autocerto.com",
        "Referer": "https://integracao.autocerto.com/swagger/ui/index",
      },
      timeout: 20000,
    });
    res.json(r.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Token relay ativo"));
