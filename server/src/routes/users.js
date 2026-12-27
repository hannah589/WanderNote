const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const controller = require("../controllers/users");

router.post("/add", auth, admin, controller.createUser);
router.get("/", auth, admin, controller.getAllUsers);
router.get("/:id", auth, admin, controller.getUserById);.
router.put("/edit/:id", auth, admin, controller.updateUser);
router.delete("/delete/:id", auth, admin, controller.deleteUser);

module.exports = router;
