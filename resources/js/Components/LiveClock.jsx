import { useEffect, useState } from 'react';

/** Reloj en vivo para el encabezado (hora local). */
export default function LiveClock({ className = '' }) {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000 * 15);
        return () => clearInterval(id);
    }, []);

    const time = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <div className={`text-right leading-tight ${className}`}>
            <div className="font-display text-lg font-semibold">{time}</div>
            <div className="text-xs capitalize opacity-80">{date}</div>
        </div>
    );
}
