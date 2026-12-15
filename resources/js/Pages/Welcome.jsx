import { Head, Link, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { ArrowRightIcon, CardIcon, ChatIcon, ClipboardIcon, FireIcon, LinkIcon, PrinterIcon, TruckIcon } from '@/Components/Icons';
import { ORDER_STATUSES } from '@/lib/orders';

const features = [
    {
        icon: ClipboardIcon,
        title: 'Pedidos en vivo',
        text: 'Todos los pedidos en un solo tablero que se actualiza solo, para cocina y mostrador.',
    },
    {
        icon: FireIcon,
        title: 'Flujo de cocina',
        text: 'Avanza cada pizza de "Recibido" a "Listo" con un clic y sin papelitos.',
    },
    {
        icon: LinkIcon,
        title: 'Seguimiento para clientes',
        text: 'Comparte un enlace y tu cliente ve en tiempo real en qué paso va su pizza.',
    },
];

const integrations = [
    { icon: TruckIcon, label: 'Apps de reparto' },
    { icon: CardIcon, label: 'Pagos en línea' },
    { icon: PrinterIcon, label: 'Impresora de cocina' },
    { icon: ChatIcon, label: 'WhatsApp' },
];

export default function Welcome({ canRegister }) {
    const { auth } = usePage().props;

    return (
        <PublicLayout>
            <Head title="Gestión de pizzería en tiempo real" />

            {/* Hero */}
            <section className="relative overflow-hidden bg-pizza-dots bg-dots">
                <div className="absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-cheese-300/40 blur-3xl" />
                <div className="absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-tomato-300/30 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-tomato-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-tomato-700">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-tomato-500" />
                            Tiempo real
                        </span>
                        <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-crust-900 sm:text-6xl">
                            Tu pizzería, <span className="text-tomato-600">recién salida</span>{' '}
                            <span className="relative whitespace-nowrap">
                                <span className="relative z-10">del horno.</span>
                                <span className="absolute inset-x-0 bottom-1 -z-0 h-4 rounded bg-cheese-300/80" />
                            </span>
                        </h1>
                        <p className="mt-6 max-w-xl text-lg font-semibold text-crust-700">
                            Pizza Store organiza tus pedidos, coordina la cocina y mantiene informados a tus clientes,
                            todo en vivo y desde cualquier dispositivo.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={auth?.user ? route('dashboard') : route('login')}
                                className="inline-flex items-center gap-2 rounded-full bg-tomato-600 px-6 py-3 font-display font-semibold text-white shadow-warm transition hover:bg-tomato-700"
                            >
                                {auth?.user ? 'Ir al panel' : 'Entrar al panel'}
                                <ArrowRightIcon className="h-5 w-5" />
                            </Link>
                            {!auth?.user && canRegister && (
                                <Link
                                    href={route('register')}
                                    className="inline-flex items-center gap-2 rounded-full border-2 border-cheese-400 bg-white px-6 py-3 font-display font-semibold text-crust-800 transition hover:bg-cheese-50"
                                >
                                    Crear cuenta gratis
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Tarjeta de ejemplo */}
                    <div className="relative mx-auto w-full max-w-md">
                        <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-gradient-to-br from-cheese-300 to-tomato-400 opacity-60" />
                        <div className="card relative p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-extrabold uppercase tracking-wider text-crust-500">
                                        Pedido
                                    </p>
                                    <p className="font-display text-2xl font-bold text-crust-900">#4827193</p>
                                </div>
                                <span className="text-5xl" aria-hidden="true">
                                    🍕
                                </span>
                            </div>
                            <ol className="mt-6 space-y-3">
                                {ORDER_STATUSES.map((s, i) => (
                                    <li key={s.value} className="flex items-center gap-3">
                                        <span
                                            className={`grid h-8 w-8 place-items-center rounded-full text-sm ${
                                                i < 2
                                                    ? 'bg-tomato-600 text-white'
                                                    : i === 2
                                                      ? 'bg-cheese-400 text-crust-900 ring-4 ring-cheese-200'
                                                      : 'bg-cream-200 text-crust-500'
                                            }`}
                                        >
                                            {i < 2 ? '✓' : i + 1}
                                        </span>
                                        <span
                                            className={`font-bold ${i <= 2 ? 'text-crust-900' : 'text-crust-500'}`}
                                        >
                                            {s.label}
                                        </span>
                                        {i === 2 && (
                                            <span className="ml-auto animate-pulse text-xs font-extrabold uppercase text-tomato-600">
                                                En curso
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            {/* Funciones */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                    <h2 className="font-display text-3xl font-bold text-crust-900">Todo lo que tu cocina necesita</h2>
                    <p className="mt-2 font-semibold text-crust-600">
                        Diseñado para el ritmo real de una pizzería en hora pico.
                    </p>
                </div>
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {features.map(({ icon: Icon, title, text }) => (
                        <div key={title} className="card p-6 transition hover:-translate-y-1 hover:shadow-warm">
                            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-tomato-600 text-white shadow-warm">
                                <Icon className="h-6 w-6" />
                            </span>
                            <h3 className="mt-4 font-display text-xl font-semibold text-crust-900">{title}</h3>
                            <p className="mt-2 text-sm font-semibold text-crust-600">{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Integraciones */}
            <section className="bg-gradient-to-r from-tomato-700 via-tomato-600 to-tomato-500">
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 text-white sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div>
                        <h2 className="font-display text-3xl font-bold">Conecta tu pizzería con todo</h2>
                        <p className="mt-2 font-semibold text-tomato-100">
                            Integraciones con reparto, pagos, impresoras y mensajería están en camino.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {integrations.map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="flex flex-col items-center gap-2 rounded-2xl bg-white/10 p-4 text-center ring-1 ring-white/20"
                            >
                                <Icon className="h-7 w-7 text-cheese-300" />
                                <span className="text-xs font-extrabold">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
