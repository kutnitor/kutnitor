import { Router } from "express";
import { getLatestArticle, getLatestArticleOfCountry, getOldestArticle, getOldestArticleOfCountry, gradeArticle } from "../controllers/articleController";
import { verifyFirebaseToken } from "../utils/verifyFirebaseToken";

const router = Router();
router.use(verifyFirebaseToken);

/**
 * @swagger
 * /articles/latest/{country}:
 *   get:
 *     summary: Gets the most recent article published in a specific country
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: country
 *         required: true
 *         description: Country to filter articles by
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Latest article details for the specified country
 *       404:
 *         description: No articles found for this country
 */
router.get("/latest/:country", getLatestArticleOfCountry);

/**
 * @swagger
 * /articles/oldest/{country}:
 *   get:
 *     summary: Gets the oldest article published in a specific country
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: country
 *         required: true
 *         description: Country to filter articles by
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Oldest article details for the specified country
 *       404:
 *         description: No articles found for this country
 */
router.get("/oldest/:country", getOldestArticleOfCountry);

/**
 * @swagger
 * /articles/latest:
 *   get:
 *     summary: Gets the most recent article published
 *     tags: [Articles]
 *     responses:
 *       200:
 *         description: Latest article details
 *       404:
 *         description: No articles found
 */
router.get("/latest", getLatestArticle);

/**
 * @swagger
 * /articles/oldest:
 *   get:
 *     summary: Gets the oldest article published
 *     tags: [Articles]
 *     responses:
 *       200:
 *         description: Oldest article details
 *       404:
 *         description: No articles found
 */
router.get("/oldest", getOldestArticle);

/**
 * @swagger
 * /articles/grade:
 *   post:
 *     summary: Grades an article
 *     tags: [Articles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               article_id:
 *                 type: string
 *               grade:
 *                 type: string
 *               tags:
 *                 type: string
 *               moderator:
 *                 type: string
 *     responses:
 *       200:
 *         description: Article graded successfully
 *       404:
 *         description: Article not found
 */
router.post("/grade", gradeArticle);

export default router;