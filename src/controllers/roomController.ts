import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getRooms(req: Request, res: Response) {
  const { unitId } = req.query;

  const where = unitId ? { unitId: unitId as string } : {};

  const rooms = await prisma.room.findMany({
    where,
    include: { unit: true },
    orderBy: { name: "asc" },
  });

  res.json(rooms);
}

export async function getRoomById(req: Request, res: Response) {
  const id = req.params.id as string;

  const room = await prisma.room.findUnique({
    where: { id },
    include: { unit: true },
  });

  if (!room) {
    res.status(404).json({ message: "Room not found" });
    return;
  }

  res.json(room);
}
