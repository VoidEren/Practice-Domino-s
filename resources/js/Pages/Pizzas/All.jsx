import { useEffect, useMemo, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import { LinkIcon, RefreshIcon, SearchIcon } from '@/Components/Icons';
import { ORDER_STATUSES, crustLabel, sizeLabel, toppingLabel } from '@/lib/orders';

export default function All({ pizzas }) {
    const [filter, setFilter] = useState('all');
    const [query, setQuery] = useState('');

    // Actualización en vivo de la lista
    useEffect(() => {
        const id = setInterval(() => router.reload({ only: ['pizzas', 'shop'] }), 10000);
        return () => clearInterval(id);
    }, []);

    const counts = useMemo(() => {
        const c = { all: pizzas.length };
        ORDER_STATUSES.forEach((s) => (c[s.value] = pizzas.filter((p) => p.status === s.value).length));
        return c;
    }, [pizzas]);

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase();
        return pizzas.filter((p) => {
            if (filter !== 'all' && p.status !== filter) return false;
            if (!q) return true;
            return String(p.id).includes(q) || (p.chef ?? '').toLowerCase().includes(q);
        });
    }, [pizzas, filter, query]);

    const tabs = [{ value: 'all', label: 'Todos', icon: '🍕' }, ...ORDER_STATUSES];

    return (
        <AuthenticatedLayout
            title="Pedidos"
            subtitle="Se actualizan automáticamente cada 10 segundos"
            actions={
                <button
                    type="button"
                    onClick={() => router.reload({ only: ['pizzas', 'shop'] })}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-cream-300 bg-white px-4 py-2 font-display text-sm font-semibold text-crust-800 transition hover:border-cheese-400 hover:bg-cheese-50"
                >
                    <RefreshIcon className="h-4 w-4" />
                    Actualizar
                </button>
            }
        >
            <Head title="Pedidos" />

            <div className="page-container space-y-5">
                {/* Filtros */}
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                        {tabs.map((t) => {
                            const active = filter === t.value;
                            return (
                                <button
                                    key={t.value}
                                    type="button"
                                    onClick={() => setFilter(t.value)}
                                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold transition ${
                                        active
                                            ? 'bg-tomato-600 text-white shadow-warm'
                                            : 'bg-white text-crust-700 ring-1 ring-cream-300 hover:bg-cheese-50'
                                    }`}
                                >
                                    <span aria-hidden="true">{t.icon}</span>
                                    {t.label}
                                    <span
                                        className={`rounded-full px-2 py-0.5 text-xs ${
                                            active ? 'bg-white/20' : 'bg-cream-200 text-crust-700'
                                        }`}
                                    >
                                        {counts[t.value] ?? 0}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <label className="relative block lg:w-72">
                        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-crust-500" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar por número o chef…"
                            className="w-full rounded-full border-cream-300 bg-white py-2 pl-10 pr-4 text-sm font-semibold text-crust-900 shadow-sm placeholder:text-crust-500/70 focus:border-tomato-400 focus:ring-tomato-300"
                        />
                    </label>
                </div>

                {/* Lista */}
                <div className="card overflow-hidden">
                    {visible.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-5xl" aria-hidden="true">
                                🍽️
                            </p>
                            <p className="mt-3 font-display text-lg font-semibold text-crust-900">
                                No hay pedidos aquí
                            </p>
                            <p className="text-sm font-semibold text-crust-600">Prueba con otro filtro o búsqueda.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-cream-100 text-xs font-extrabold uppercase tracking-wider text-crust-600">
                                    <tr>
                                        <th className="px-5 py-3">Pedido</th>
                                        <th className="px-5 py-3">Pizza</th>
                                        <th className="hidden px-5 py-3 md:table-cell">Ingredientes</th>
                                        <th className="px-5 py-3">Chef</th>
                                        <th className="px-5 py-3">Estado</th>
                                        <th className="px-5 py-3 text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-cream-200">
                                    {visible.map((pizza) => (
                                        <tr key={pizza.id} className="transition hover:bg-cream-50">
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <p className="font-display text-base font-semibold text-crust-900">
                                                    #{pizza.id}
                                                </p>
                                                <p className="text-xs font-semibold text-crust-500">
                                                    {pizza.last_updated}
                                                </p>
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 font-bold text-crust-800">
                                                {sizeLabel(pizza.size)}
                                                <span className="block text-xs font-semibold text-crust-500">
                                                    Orilla {crustLabel(pizza.crust).toLowerCase()}
                                                </span>
                                            </td>
                                            <td className="hidden max-w-xs px-5 py-4 md:table-cell">
                                                <div className="flex flex-wrap gap-1">
                                                    {(pizza.toppings ?? []).map((t) => (
                                                        <span
                                                            key={t}
                                                            className="rounded-full bg-cheese-50 px-2 py-0.5 text-xs font-bold text-crust-700 ring-1 ring-cheese-200"
                                                        >
                                                            {toppingLabel(t)}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 font-semibold text-crust-700">
                                                {pizza.chef}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <StatusBadge status={pizza.status} />
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <a
                                                        href={route('public.pizzas.show', pizza.id)}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        title="Abrir seguimiento del cliente"
                                                        className="rounded-full p-2 text-crust-600 transition hover:bg-cheese-100 hover:text-crust-900"
                                                    >
                                                        <LinkIcon className="h-4 w-4" />
                                                    </a>
                                                    <Link
                                                        href={route('pizzas.edit', pizza.id)}
                                                        className="rounded-full bg-tomato-50 px-3 py-1.5 text-xs font-extrabold text-tomato-700 ring-1 ring-tomato-200 transition hover:bg-tomato-600 hover:text-white"
                                                    >
                                                        Gestionar
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
