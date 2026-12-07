import express from "express";

const router = express.Router();

router.get("/hello", (req, res) => {
  res.json({ message: "Hello" });
});

router.get("/", (req, res) => {
  res.json({ message: "empty" });
});
export default router;
