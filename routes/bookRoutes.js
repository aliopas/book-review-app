import express from "express";
import {
  getHome,
  searchBook,
  viewBook,
  editBook,
  editSend,
  deleteBook,
  addPage,
  addReview,
} from "../controllers/bookController.js";

const router = express.Router();

router.get("/", getHome);
router.post("/search", searchBook);
router.get("/view", viewBook);
router.post("/edit", editBook);
router.post("/edit-send", editSend);
router.post("/delete", deleteBook);
router.get("/add-pag", addPage);
router.post("/add-a-new-review", addReview);

export default router;
