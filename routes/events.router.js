import { Router } from "express";
import { addEvent, deleteEvent, getAllEvents } from "../controllers/events.controller.js";

const router = Router();

router.get('/', getAllEvents);

router.post('/', addEvent);

router.delete('/:id', deleteEvent);

export default router;