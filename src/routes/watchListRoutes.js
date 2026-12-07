import express from "express";
import {
  addToWatchListController,
  removeFromWatchListController,
} from "../controllers/watchListController.js";
import { authMiddleWare } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = express.Router();

// apply middleWare to all routes
router.use(authMiddleWare);
router.post(
  "/",
  validateRequest(addToWatchListSchema),
  addToWatchListController,
);

// apply middleWare to only this route
// router.post("/", authMiddleWare, addToWatchListController);

router.delete("/delete/:movieId", removeFromWatchListController);

export default router;
