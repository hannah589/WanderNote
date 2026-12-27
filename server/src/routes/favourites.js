const express = require("express")
const router = express.Router()

const auth = require("../middleware/auth")

const controller = require("../controllers/favourites")

router.get("/", auth, controller.getFavourites)
router.post("/:destinationId", auth, controller.addFavourite)
router.delete("/:destinationId", auth, controller.deleteFavourite)

module.exports = router
