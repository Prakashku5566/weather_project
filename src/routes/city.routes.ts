import { Router } from "express";
import { analyzecities, getCityAnalysis } from "../controller/weatherController.js";


const router = Router();
router.post("/cities", analyzecities);
router.get("/city/:name", getCityAnalysis)

export default router