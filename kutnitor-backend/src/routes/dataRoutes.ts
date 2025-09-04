import { Router } from "express";
import { verifyFirebaseToken } from "../utils/verifyFirebaseToken";
import { getAllCountries, getAllTags } from "../controllers/dataController";

const router = Router();
router.use(verifyFirebaseToken);

/**
 * @swagger
 * /data/tags:
 *   get:
 *     summary: Gets all possible tags for articles
 *     tags: [Data]
 *     responses:
 *       200:
 *         description: List of tags
 *       500:
 *         description: Internal server error
 */
router.get("/tags", getAllTags);

/**
 * @swagger
 * /data/countries:
 *   get:
 *     summary: Gets all countries from the database
 *     tags: [Data]
 *     responses:
 *       200:
 *         description: List of country names
 *       500:
 *         description: Internal server error
 */
router.get("/countries", getAllCountries);

export default router;