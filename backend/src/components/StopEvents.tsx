import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useSocket } from '../hooks/useSocket';

const StopEvents = ({ stopId }: { stopId: number }) => {
    const [events, setEvents] = useState<any[]>([]);

    const loadEvents = async () => {
        const res = await api.get(`/events/${stopId}`);
        setEvents(res.data);
    };

    useEffect(() => { loadEvents(); }, [stopId]);

    useSocket((data) => {
        if (data.stopId === stopId) loadEvents();
    });

    return (
        <div className="mt-2 bg-gray-100 p-2 rounded">
            <h3 className="font-semibold mb-2">Eventos da Parada</h3>
            <ul>
                {events.map(e => (
                    <li key={e.id} className="border-b py-1">
                        <b>{e.type}</b> — {new Date(e.timestamp).toLocaleTimeString()}
                        {e.photoUrl && <img src={e.photoUrl} alt="foto" className="h-20 mt-1" />}
                        {e.note && <p className="text-sm text-gray-600">{e.note}</p>}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StopEvents;