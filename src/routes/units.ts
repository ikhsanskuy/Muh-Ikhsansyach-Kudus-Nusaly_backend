import { Router } from "express";
import { getUnits } from "../controllers/unitController";

const router = Router();

/**
 * @openapi
 * /api/units:
 *   get:
 *     tags:
 *       - Units
 *     summary: Get all units
 *     responses:
 *       200:
 *         description: List of units
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   created_at:
 *                     type: string
 *                   updated_at:
 *                     type: string
 */
router.get("/api/units", getUnits);

export default router;
