import express from "express";
import config from "./variable/index.js"
const app = express();
app.use(express.json());
const PORT = config.port || 4000;
const BASE_URL = config.base_url || "http://localhost";

app.post("/test", (req, res) => {
    console.log("body:",req.body);
    res.send("Successful!")
});

app.listen(PORT, () => {
  console.log(`Server Running at ${BASE_URL}:${PORT}`);
});
