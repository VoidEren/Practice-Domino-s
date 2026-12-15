import { useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import { ArrowRightIcon, CheckIcon, ClipboardIcon, ClockIcon, FireIcon } from '@/Components/Icons';
import { ORDER_STATUSES, sizeLabel } from '@/lib/orders';

function StatCard({ label, value, icon: Icon, tone }) {
    const tones = {
        tomato: 'from-tomato-500 to-tomato-600 text-white',
        cheese: 'from-cheese-300 to-cheese-400 text-crust-900',
        basil: 'from-basil-500 to-basil-600 text-white',
        cream: 'from-cream-100 to-cream-200 text-crust-900',
    };

    return (
        <div className={`rounded-2xl bg-gradient-to-br p-5 shadow-card ${tones[tone]}`}>
            <div className="flex items-start justify-between">
                <p className="text-sm font-extrabold opacity-90">{label}</p>
                <Icon className="h-6 w-6 opacity-80" />
            </div>
            <p className="mt-3 font-display text-4xl font-bold">{value}</p>
        </div>
    );
}

export default function Dashboard({ stats, recent }) {
    // Actualización en vivo
    useEffect(() => {
        const id = setInterval(() => router.reload({ only: ['stats', 'recent', 'shop'] }), 10000);
        return () => clearInterval(id);
    }, []);

    const max = Math.max(1, ...Object.values(stats.by_status));

    return (
        <AuthenticatedLayout
            title="Panel de control"
            subtitle="Resumen de la pizzería en tiempo real"
            actions={
                <Link
                    href={route('pizzas.index')}
                    className="inline-flex items-center gap-2 rounded-full bg-tomato-600 px-5 py-2.5 font-display text-sm font-semibold text-white shadow-warm transition hover:bg-tomato-700"
                >
                    Ver pedidos
                    <ArrowRightIcon className="h-4 w-4" />
                </Link>
            }
        >
            <Head title="Panel" />

            <div className="page-container space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard label="Pedidos activos" value={stats.active} icon={FireIcon} tone="tomato" />
                    <StatCard label="Listos para entregar" value={stats.ready} icon={CheckIcon} tone="basil" />
                    <StatCard label="Pedidos de hoy" value={stats.today} icon={ClockIcon} tone="cheese" />
                    <StatCard label="Total de pedidos" value={stats.total} icon={ClipboardIcon} tone="cream" />
                </div>

                <div className="grid gap-6 lg:grid-cols-5">
                    {/* Pedidos por etapa */}
                    <section className="card lg:col-span-2">
                        <div className="card-header">
                            <h2 className="card-title">Pedidos por etapa</h2>
                        </div>
                        <ul className="space-y-4 p-5">
                            {ORDER_STATUSES.map((s) => {
                                const count = stats.by_status[s.value] ?? 0;
                                return (
                                    <li key={s.value}>
                                        <div className="mb-1.5 flex items-center justify-between text-sm font-bold">
                                            <span className="flex items-center gap-2 text-crust-800">
                                                <span aria-hidden="true">{s.icon}</span>
                                                {s.label}
                                            </span>
                                            <span className="font-display text-crust-900">{count}</span>
                                        </div>
                                        <div className="h-2.5 overflow-hidden rounded-full bg-cream-200">
                                            <div
                                                className={`h-full rounded-full ${s.dot} transition-all duration-500`}
                                                style={{ width: `${(count / max) * 100}%` }}
                                            />
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>

                    {/* Actividad reciente */}
                    <section className="card lg:col-span-3">
                        <div className="card-header">
                            <h2 className="card-title">Actividad reciente</h2>
                            <Link
                                href={route('pizzas.index')}
                                className="text-sm font-extrabold text-tomato-600 hover:text-tomato-700"
                            >
                                Ver todos
                            </Link>
                        </div>
                        {recent.length === 0 ? (
                            <p className="p-8 text-center font-semibold text-crust-600">Aún no hay pedidos. 🍕</p>
                        ) : (
                            <ul className="divide-y divide-cream-200">
                                {recent.map((pizza) => (
                                    <li key={pizza.id}>
                                        <Link
                                            href={route('pizzas.edit', pizza.id)}
                                            className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-cream-50"
                                        >
                                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cheese-100 text-xl">
                                                🍕
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <p className="font-display font-semibold text-crust-900">
                                                    Pedido #{pizza.id}
                                                </p>
                                                <p className="truncate text-xs font-semibold text-crust-600">
                                                    {sizeLabel(pizza.size)} · {pizza.chef} · {pizza.last_updated}
                                                </p>
                                            </div>
                                            <StatusBadge status={pizza.status} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
