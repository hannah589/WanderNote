const { Favourite, Destination } = require("../models/models");

const favouritesController = {

  // Get all favourites belonging to the logged-in user
  async getFavourites(req, res) {
    try {
      const favourites = await Favourite.findAll({
        where: {
          userId: req.user.id,
        },
        include: [
          {
            model: Destination,
          },
        ],
        order: [["createdAt", "DESC"]],
      });

      return res.status(200).json(favourites);

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Unable to retrieve favourites.",
      });
    }
  },

  // Add a destination to favourites
  async addFavourite(req, res) {
    try {
      const { destinationId } = req.params;

      // Check if destination exists
      const destination = await Destination.findByPk(destinationId);

      if (!destination) {
        return res.status(404).json({
          message: "Destination not found.",
        });
      }

      // Check if already favourited
      const existingFavourite = await Favourite.findOne({
        where: {
          userId: req.user.id,
          destinationId: destinationId,
        },
      });

      if (existingFavourite) {
        return res.status(409).json({
          message: "Destination is already in favourites.",
        });
      }

      // Create favourite
      const favourite = await Favourite.create({
        userId: req.user.id,
        destinationId: destinationId,
      });

      return res.status(201).json({
        message: "Destination added to favourites.",
        favourite,
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Unable to add favourite.",
      });
    }
  },

  async deleteFavourite(req, res) {
    try {
      const { destinationId } = req.params;

      const favourite = await Favourite.findOne({
        where: {
          userId: req.user.id,
          destinationId: destinationId,
        },
      });

      if (!favourite) {
        return res.status(404).json({
          message: "Favourite not found.",
        });
      }

      await favourite.destroy();

      return res.status(200).json({
        message: "Favourite removed successfully.",
      });

    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Unable to remove favourite.",
      });
    }
  },
};

module.exports = favouritesController;