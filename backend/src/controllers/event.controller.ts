import { Request, Response } from 'express';
import { prisma } from '../db/prisma';

export const createEvent = async (req: Request, res: Response) => {
    try {
        const { stopId, type, note, photoUrl, lat, lng } = req.body;
        if (!stopId || !type) return res.status(400).json({ message: 'Dados insuficientes' });

        const event = await prisma.event.create({
            data: { stopId, type, note, photoUrl, lat, lng }
        });

        // Atualiza status da parada com base no evento
        if (type === 'CHECK_IN') {
            await prisma.stop.update({ where: { id: stopId }, data: { status: 'IN_PROGRESS' } });
        } else if (type === 'CHECK_OUT') {
            await prisma.stop.update({ where: { id: stopId }, data: { status: 'DONE' } });
        }

        // Emitir atualização via WebSocket
        req.app.get('io').emit('admin:eventUpdate', event);

        res.status(201).json(event);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao criar evento' });
    }
};

export const getEventsByStop = async (req: Request, res: Response) => {
    const { stopId } = req.params;
    const events = await prisma.event.findMany({
        where: { stopId: Number(stopId) },
        orderBy: { timestamp: 'asc' }
    });
    res.json(events);
};