import { prisma } from "../config/db.js";

const addToWatchListController = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;

  //verify movie exists
  const movie = await prisma.movie.findUnique({ where: { id: movieId } });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  //check if already added
  const existingInWatchList = await prisma.watchListItem.findUnique({
    where: { userId_movieId: { userId: req.user.id, movieId: movieId } },
  });

  if (existingInWatchList) {
    return res.status(400).json({ error: "Movie already exists" });
  }

  const watchList = await prisma.watchListItem.create({
    data: {
      userId: req.user.id,
      movieId,
      status: status || "PLANNED",
      rating,
      notes,
    },
  });

  res.status(201).json({
    status: "success",
    data: {
      watchList,
    },
  });
};

const removeFromWatchListController = async (req, res) => {
  // Find watchListItem item and verify ownership
  const watchListItem = await prisma.watchListItem.findUnique({
    where: { id: req.params.movieId },
  });

  if (!watchListItem) {
    return res.status(404).json({ error: "watchListItem item not found" });
  }

  // Ensure only owner can delete
  if (watchListItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not allowed to update this watchListItem item" });
  }

  await prisma.watchListItem.delete({
    where: { id: req.params.movieId },
  });

  res.status(200).json({
    status: "success",
    message: "Movie removed from watchListItem",
  });
};

export { addToWatchListController, removeFromWatchListController };
