const router = require("express").Router();
const Idea = require("../models/Idea");
const Filter = require("bad-words");
const filter = new Filter();

router.post("/", async (req, res) => {
  const idea = new Idea({
    title: filter.clean(req.body.title),
    description: filter.clean(req.body.description),
    category: req.body.category
  });
  await idea.save();
  res.json(idea);
});

router.get("/", async (req, res) => {
  const ideas = await Idea.find({ isHidden: false }).sort({ votes: -1 });
  res.json(ideas);
});

module.exports = router;