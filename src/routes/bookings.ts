import { Router } from "express";
import {
  getBookings,
  createBooking,
  updateBooking,
  deleteBooking,
} from "../controllers/bookingController";

const router = Router();

/**
 * @openapi
 * /api/bookings:
 *   get:
 *     tags:
 *       - Bookings
 *     summary: Get paginated bookings
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Paginated bookings list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     total:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *   post:
 *     tags:
 *       - Bookings
 *     summary: Create a new booking
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - roomId
 *               - meetingDate
 *               - startTime
 *               - endTime
 *               - participantCount
 *               - consumptionType
 *               - consumptionNominal
 *             properties:
 *               roomId:
 *                 type: string
 *               meetingDate:
 *                 type: string
 *                 format: date
 *               startTime:
 *                 type: string
 *               endTime:
 *                 type: string
 *               participantCount:
 *                 type: integer
 *               consumptionType:
 *                 type: string
 *               consumptionNominal:
 *                 type: number
 *     responses:
 *       201:
 *         description: Booking created
 */
router.get("/api/bookings", getBookings);
router.post("/api/bookings", createBooking);

/**
 * @openapi
 * /api/bookings/{id}:
 *   put:
 *     tags:
 *       - Bookings
 *     summary: Update a booking
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Booking updated
 *   delete:
 *     tags:
 *       - Bookings
 *     summary: Delete a booking
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Booking deleted
 */
router.put("/api/bookings/:id", updateBooking);
router.delete("/api/bookings/:id", deleteBooking);

export default router;
