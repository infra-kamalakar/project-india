const router = require("express").Router();
const Idea = require("../models/Idea");

router.post("/:id", async (req, res) => {
  const idea = await Idea.findById(req.params.id);
  if (!idea) return res.status(404).send("Not found");
  idea.votes += 1;
  await idea.save();
  res.json({ votes: idea.votes });
});

module.exports = router;