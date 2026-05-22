import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getBookings(req: Request, res: Response) {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const skip = (page - 1) * limit;

  const [bookings, total] = await Promise.all([
    prisma.booking.findMany({
      skip,
      take: limit,
      include: { room: { include: { unit: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.booking.count(),
  ]);

  res.json({
    data: bookings,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export async function createBooking(req: Request, res: Response) {
  const {
    roomId,
    meetingDate,
    startTime,
    endTime,
    participantCount,
    consumptionType,
    consumptionNominal,
  } = req.body;

  const booking = await prisma.booking.create({
    data: {
      roomId,
      meetingDate: new Date(meetingDate),
      startTime,
      endTime,
      participantCount,
      consumptionType,
      consumptionNominal,
    },
    include: { room: { include: { unit: true } } },
  });

  res.status(201).json(booking);
}

export async function updateBooking(req: Request, res: Response) {
  const id = req.params.id as string;
  const {
    roomId,
    meetingDate,
    startTime,
    endTime,
    participantCount,
    consumptionType,
    consumptionNominal,
  } = req.body;

  const booking = await prisma.booking.update({
    where: { id },
    data: {
      roomId,
      meetingDate: new Date(meetingDate),
      startTime,
      endTime,
      participantCount,
      consumptionType,
      consumptionNominal,
    },
    include: { room: { include: { unit: true } } },
  });

  res.json(booking);
}

export async function deleteBooking(req: Request, res: Response) {
  const id = req.params.id as string;

  await prisma.booking.delete({ where: { id } });

  res.status(204).send();
}
