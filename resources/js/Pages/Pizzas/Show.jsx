import { useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import PizzaStatus from '@/Pages/Pizzas/Partials/PizzaStatus.jsx';
import { crustLabel, findStatus, sizeLabel, toppingLabel } from '@/lib/orders';

export default function Show({ pizza }) {
    // Seguimiento en tiempo real
    useEffect(() => {
        const interval = setInterval(() => {
            router.reload({ only: ['pizza'] });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const status = findStatus(pizza.status);
    const ready = pizza.status === 'Ready';

    return (
        <PublicLayout>
            <Head title={`Pedido #${pizza.id}`} />

            <div className="bg-pizza-dots bg-dots">
                <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
                    <div className="card overflow-hidden">
                        {/* Encabezado */}
                        <div
                            className={`relative px-6 py-10 text-center text-white ${
                                ready
                                    ? 'bg-gradient-to-br from-basil-500 to-basil-700'
                                    : 'bg-gradient-to-br from-tomato-500 via-tomato-600 to-tomato-700'
                            }`}
                        >
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider ring-1 ring-white/30">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-cheese-300" />
                                Seguimiento en vivo
                            </span>
                            <div className={`mt-4 text-7xl ${ready ? '' : 'animate-bounce'}`} aria-hidden="true">
                                🍕
                            </div>
                            <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Pedido #{pizza.id}</h1>
                            <p className="mt-1 text-lg font-bold text-cheese-200">
                                {status.icon} {status.label}
                            </p>
                        </div>

                        <div className="space-y-8 p-6 sm:p-8">
                            <PizzaStatus currentStatus={pizza.status} />

                            <div className="rounded-2xl bg-cream-100 p-5 ring-1 ring-cream-200">
                                <p className="text-center text-sm font-semibold text-crust-700">
                                    <span className="font-extrabold text-tomato-600">{pizza.chef}</span> actualizó tu
                                    pedido <span className="font-extrabold text-crust-900">{pizza.last_updated}</span>
                                </p>
                            </div>

                            <div>
                                <h2 className="font-display text-lg font-semibold text-crust-900">Tu pizza</h2>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <span className="rounded-full bg-tomato-50 px-3 py-1 text-sm font-bold text-tomato-700 ring-1 ring-tomato-200">
                                        {sizeLabel(pizza.size)}
                                    </span>
                                    <span className="rounded-full bg-tomato-50 px-3 py-1 text-sm font-bold text-tomato-700 ring-1 ring-tomato-200">
                                        Orilla {crustLabel(pizza.crust).toLowerCase()}
                                    </span>
                                    {(pizza.toppings ?? []).map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-full bg-cheese-100 px-3 py-1 text-sm font-bold text-crust-800 ring-1 ring-cheese-300"
                                        >
                                            {toppingLabel(t)}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="mt-6 text-center text-xs font-semibold text-crust-500">
                        Esta página se actualiza sola. No necesitas recargarla.
                    </p>
                </div>
            </div>
        </PublicLayout>
    );
}
