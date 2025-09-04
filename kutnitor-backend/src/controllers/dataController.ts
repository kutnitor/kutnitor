import { Request, Response } from "express";
import { prisma } from "../utils/prisma";

export const getAllTags = async (_: Request, res: Response) => {
  const tags = await prisma.tags.findMany();
  res.json(tags);
};

export const getAllCountries = async (_: Request, res: Response) => {
  const countries = await prisma.countries.findMany(
    {
      select: {
        id: true,
        name: true,
      },
    }
  );
  res.json(countries);
}