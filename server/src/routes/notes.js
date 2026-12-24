const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const controller = require("../controllers/notes");

router.post("/add", auth, controller.addNote);

router.get("/", auth, controller.getAllNotes);

router.get("/:id", auth, controller.getNoteById);

router.put("/edit/:id", auth, controller.editNote);

router.delete("/delete/:id", auth, controller.deleteNote);