import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import UpdatePizzaOrderForm from '@/Pages/Pizzas/Partials/UpdatePizzaOrderForm.jsx';
import { ArrowLeftIcon, LinkIcon } from '@/Components/Icons';
import { crustLabel, sizeLabel, toppingLabel } from '@/lib/orders';

function Detail({ label, children }) {
    return (
        <div className="rounded-xl bg-cream-50 p-3 ring-1 ring-cream-200">
            <dt className="text-xs font-extrabold uppercase tracking-wider text-crust-500">{label}</dt>
            <dd className="mt-1 font-display text-base font-semibold text-crust-900">{children}</dd>
        </div>
    );
}

export default function Edit({ pizza }) {
    return (
        <AuthenticatedLayout
            title={`Pedido #${pizza.id}`}
            subtitle={`Actualizado ${pizza.last_updated}`}
            actions={
                <>
                    <Link
                        href={route('pizzas.index')}
                        className="inline-flex items-center gap-2 rounded-full border-2 border-cream-300 bg-white px-4 py-2 font-display text-sm font-semibold text-crust-800 transition hover:border-cheese-400 hover:bg-cheese-50"
                    >
                        <ArrowLeftIcon className="h-4 w-4" />
                        Pedidos
                    </Link>
                    <a
                        href={route('public.pizzas.show', pizza.id)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-cheese-400 px-4 py-2 font-display text-sm font-semibold text-crust-900 transition hover:bg-cheese-300"
                    >
                        <LinkIcon className="h-4 w-4" />
                        Vista del cliente
                    </a>
                </>
            }
        >
            <Head title={`Pedido #${pizza.id}`} />

            <div className="page-container grid gap-6 lg:grid-cols-5">
                {/* Detalles */}
                <section className="card lg:col-span-2">
                    <div className="card-header">
                        <h2 className="card-title">Detalles del pedido</h2>
                        <StatusBadge status={pizza.status} />
                    </div>
                    <div className="p-5">
                        <div className="mb-5 grid place-items-center rounded-2xl bg-gradient-to-br from-cheese-200 to-cheese-400 py-8 text-7xl">
                            🍕
                        </div>
                        <dl className="grid grid-cols-2 gap-3">
                            <Detail label="Tamaño">{sizeLabel(pizza.size)}</Detail>
                            <Detail label="Orilla">{crustLabel(pizza.crust)}</Detail>
                            <Detail label="Chef">{pizza.chef}</Detail>
                            <Detail label="Pedido">#{pizza.id}</Detail>
                        </dl>
                        <div className="mt-4">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-crust-500">
                                Ingredientes
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {(pizza.toppings ?? []).length === 0 && (
                                    <span className="text-sm font-semibold text-crust-600">Sin ingredientes extra</span>
                                )}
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
                </section>

                {/* Estado */}
                <section className="card lg:col-span-3">
                    <div className="card-header">
                        <h2 className="card-title">Estado en cocina</h2>
                    </div>
                    <div className="p-5">
                        <UpdatePizzaOrderForm pizza={pizza} />
                    </div>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
