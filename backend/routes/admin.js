const router = require("express").Router();
const Idea = require("../models/Idea");

const ADMIN_KEY = process.env.ADMIN_KEY || "CHANGE_ME";

router.use((req, res, next) => {
  if (req.headers["x-admin-key"] !== ADMIN_KEY) {
    return res.status(403).send("Forbidden");
  }
  next();
});

router.get("/ideas", async (req, res) => {
  res.json(await Idea.find());
});

router.post("/hide/:id", async (req, res) => {
  await Idea.findByIdAndUpdate(req.params.id, { isHidden: true });
  res.send("Hidden");
});

router.delete("/delete/:id", async (req, res) => {
  await Idea.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;