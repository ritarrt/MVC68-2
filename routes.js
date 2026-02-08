import express from "express";
import complaintController from "./controllers/complaint.controller.js";
import stallController from "./controllers/stall.controller.js";

const router = express.Router();

router.get("/complaints", complaintController.list);
router.get("/complaints/:id", complaintController.detail);
router.get("/complaints/:id/reply", complaintController.replyForm);
router.post("/complaints/:id/reply", complaintController.submitReply);

router.get("/stalls", stallController.list);

export default router;
