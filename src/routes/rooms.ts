import { Router } from "express";
import { getRooms, getRoomById } from "../controllers/roomController";

const router = Router();

/**
 * @openapi
 * /api/rooms:
 *   get:
 *     tags:
 *       - Rooms
 *     summary: Get all rooms
 *     parameters:
 *       - in: query
 *         name: unitId
 *         schema:
 *           type: string
 *         description: Filter rooms by unit ID
 *     responses:
 *       200:
 *         description: List of rooms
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
 *                   capacity:
 *                     type: integer
 *                   unitId:
 *                     type: string
 *                   unit:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 */
router.get("/api/rooms", getRooms);

/**
 * @openapi
 * /api/rooms/{id}:
 *   get:
 *     tags:
 *       - Rooms
 *     summary: Get room by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Room details
 *       404:
 *         description: Room not found
 */
router.get("/api/rooms/:id", getRoomById);

export default router;
