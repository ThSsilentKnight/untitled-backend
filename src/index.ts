import express from "express";
const app = express();
app.use(express.json());

app.get("/ingest", (req, res) => {
  console.log(req.body);
  res.sendStatus(200);
});
app.listen(3000, () => console.log("running"));
