import { Request, Response } from 'express';
import { prisma } from '../db/prisma';

export const getDrivers = async (_req: Request, res: Response) => {
    const drivers = await prisma.driver.findMany({ orderBy: { name: 'asc' } });
    res.json(drivers);
};

export const createDriver = async (req: Request, res: Response) => {
    const { name, phone } = req.body;
    if (!name) return res.status(400).json({ message: 'Nome é obrigatório' });
    const driver = await prisma.driver.create({ data: { name, phone } });
    res.status(201).json(driver);
};

export const updateDriver = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, phone, active } = req.body;
    const driver = await prisma.driver.update({ where: { id: Number(id) }, data: { name, phone, active } });
    res.json(driver);
};

export const deleteDriver = async (req: Request, res: Response) => {
    const { id } = req.params;
    await prisma.driver.delete({ where: { id: Number(id) } });
    res.json({ message: 'Motorista removido' });
};