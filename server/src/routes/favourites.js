const express = require("express")
const router = express.Router()

//all endpoints, auth users only access
const auth = require("../middleware/auth")

//require the CRUD operations from the controller
const controller = require("../controllers/favourites")

//DEFINE ENDPOINTS: URL routes in an API

//GET: user's favourites list 
router.get("/", auth, controller.getFavourites)

//POST: create/add favourite 
router.post("/:destinationId", auth, controller.addFavourite)

//DELETE favourite 
//auth only access
router.delete("/:destinationId", auth, controller.deleteFavourite)

module.exports = router