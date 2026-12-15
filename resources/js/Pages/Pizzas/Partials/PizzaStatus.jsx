import { findStatus, statusIndex, ORDER_STATUSES } from '@/lib/orders';

/** Barra de progreso del pedido (vista del cliente). */
export default function PizzaStatus({ currentStatus }) {
    const current = statusIndex(currentStatus);
    const progress = (Math.max(current, 0) / (ORDER_STATUSES.length - 1)) * 100;

    return (
        <div>
            {/* Línea de progreso */}
            <div className="relative">
                <div className="absolute left-[10%] right-[10%] top-6 h-2 rounded-full bg-cream-200" />
                <div
                    className="absolute left-[10%] top-6 h-2 rounded-full bg-gradient-to-r from-cheese-400 to-tomato-500 transition-all duration-700"
                    style={{ width: `${progress * 0.8}%` }}
                />

                <ol className="relative grid grid-cols-5">
                    {ORDER_STATUSES.map((s, i) => {
                        const done = i < current;
                        const active = i === current;

                        return (
                            <li key={s.value} className="flex flex-col items-center text-center">
                                <span
                                    className={`grid h-14 w-14 place-items-center rounded-full border-4 text-2xl transition-all duration-500 ${
                                        active
                                            ? 'scale-110 border-tomato-500 bg-tomato-600 shadow-warm'
                                            : done
                                              ? 'border-cheese-400 bg-cheese-300'
                                              : 'border-cream-300 bg-white grayscale'
                                    }`}
                                >
                                    {done ? '✓' : s.icon}
                                </span>
                                <span
                                    className={`mt-2 text-xs font-extrabold uppercase tracking-wide sm:text-sm ${
                                        active ? 'text-tomato-600' : done ? 'text-crust-800' : 'text-crust-500'
                                    }`}
                                >
                                    {s.label}
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </div>

            <p className="mt-6 text-center font-semibold text-crust-700">{findStatus(currentStatus).description}</p>
        </div>
    );
}
