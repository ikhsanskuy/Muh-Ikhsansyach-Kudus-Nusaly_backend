import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getUnits(req: Request, res: Response) {
  const units = await prisma.unit.findMany({
    orderBy: { name: "asc" },
  });
  res.json(units);
}
