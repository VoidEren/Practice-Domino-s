import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import BrandMark from '@/Components/BrandMark';
import LiveClock from '@/Components/LiveClock';
import SiteFooter from '@/Components/SiteFooter';
import {
    CardIcon,
    ChatIcon,
    ClipboardIcon,
    CloseIcon,
    HomeIcon,
    LogoutIcon,
    MenuIcon,
    PrinterIcon,
    TruckIcon,
    UserIcon,
} from '@/Components/Icons';

const mainNav = [
    { label: 'Panel', route: 'dashboard', match: 'dashboard', icon: HomeIcon },
    { label: 'Pedidos', route: 'pizzas.index', match: 'pizzas.*', icon: ClipboardIcon },
];

const integrations = [
    { label: 'Apps de reparto', icon: TruckIcon },
    { label: 'Pagos en línea', icon: CardIcon },
    { label: 'Impresora de cocina', icon: PrinterIcon },
    { label: 'WhatsApp', icon: ChatIcon },
];

function SidebarLink({ href, active, icon: Icon, children, ...props }) {
    return (
        <Link
            href={href}
            className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
                active
                    ? 'bg-tomato-600 text-white shadow-warm'
                    : 'text-crust-700 hover:bg-cheese-100 hover:text-crust-900'
            }`}
            {...props}
        >
            <Icon className={`h-5 w-5 ${active ? 'text-cheese-200' : 'text-tomato-500 group-hover:text-tomato-600'}`} />
            {children}
        </Link>
    );
}

function SectionTitle({ children }) {
    return (
        <p className="px-3 pb-2 pt-5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-crust-500">
            {children}
        </p>
    );
}

function initials(name = '') {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join('');
}

export default function AuthenticatedLayout({ user: userProp, title, subtitle, actions, header, children }) {
    const { auth, shop } = usePage().props;
    const user = userProp ?? auth.user;
    const [open, setOpen] = useState(false);

    // Cierra el panel móvil al navegar
    useEffect(() => {
        const close = () => setOpen(false);
        document.addEventListener('inertia:navigate', close);
        return () => document.removeEventListener('inertia:navigate', close);
    }, []);

    const sidebar = (
        <div className="flex h-full flex-col">
            {/* Tarjeta de usuario */}
            <div className="m-3 rounded-2xl bg-gradient-to-br from-cheese-300 to-cheese-400 p-4 text-crust-900 shadow-card">
                <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tomato-600 font-display text-lg font-bold text-white ring-4 ring-cream-50">
                        {initials(user.name)}
                    </div>
                    <div className="min-w-0">
                        <p className="truncate font-display font-semibold">{user.name}</p>
                        <p className="truncate text-xs font-semibold text-crust-700">{user.email}</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 pb-4">
                <SectionTitle>Operación</SectionTitle>
                <div className="space-y-1">
                    {mainNav.map((item) => (
                        <SidebarLink
                            key={item.route}
                            href={route(item.route)}
                            active={route().current(item.match)}
                            icon={item.icon}
                        >
                            {item.label}
                        </SidebarLink>
                    ))}
                </div>

                <SectionTitle>Integraciones</SectionTitle>
                <div className="space-y-1">
                    {integrations.map(({ label, icon: Icon }) => (
                        <div
                            key={label}
                            className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-crust-500"
                            title="Disponible próximamente"
                        >
                            <Icon className="h-5 w-5 text-cream-500" />
                            <span className="flex-1">{label}</span>
                            <span className="rounded-full bg-cream-200 px-2 py-0.5 text-[10px] font-extrabold uppercase text-crust-600">
                                Pronto
                            </span>
                        </div>
                    ))}
                </div>

                <SectionTitle>Cuenta</SectionTitle>
                <div className="space-y-1">
                    <SidebarLink href={route('profile.edit')} active={route().current('profile.*')} icon={UserIcon}>
                        Mi perfil
                    </SidebarLink>
                    <SidebarLink href={route('logout')} method="post" as="button" icon={LogoutIcon} active={false}>
                        <span className="w-full text-left">Cerrar sesión</span>
                    </SidebarLink>
                </div>
            </nav>

            {/* Estado de la tienda */}
            <div className="m-3 rounded-2xl border border-cream-300 bg-cream-100 p-4">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-basil-500 opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-basil-500" />
                    </span>
                    <p className="text-sm font-extrabold text-crust-800">Tienda abierta</p>
                </div>
                {shop && (
                    <p className="mt-1 text-xs font-semibold text-crust-600">
                        {shop.active_orders} {shop.active_orders === 1 ? 'pedido activo' : 'pedidos activos'} ahora
                    </p>
                )}
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen flex-col bg-cream-50 bg-pizza-dots bg-dots">
            {/* ===== Encabezado ===== */}
            <header className="sticky top-0 z-30 bg-gradient-to-r from-tomato-700 via-tomato-600 to-tomato-500 text-white shadow-warm">
                <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
                    <Link href={route('dashboard')} className="shrink-0">
                        <BrandMark variant="light" subtitle="Pizzería en tiempo real" />
                    </Link>

                    <div className="flex-1" />

                    <span className="hidden items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider ring-1 ring-white/25 sm:inline-flex">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cheese-300 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-cheese-300" />
                        </span>
                        En vivo
                    </span>

                    <LiveClock className="hidden md:block" />

                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="rounded-xl p-2 ring-1 ring-white/30 transition hover:bg-white/15 lg:hidden"
                        aria-label="Abrir menú"
                    >
                        <MenuIcon className="h-6 w-6" />
                    </button>
                </div>
                <div className="h-1 bg-gradient-to-r from-cheese-300 via-cheese-400 to-cheese-300" />
            </header>

            <div className="flex flex-1">
                {/* ===== Contenido ===== */}
                <main className="min-w-0 flex-1">
                    {(title || header || actions) && (
                        <div className="border-b border-cream-200 bg-white/70 backdrop-blur">
                            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                                <div className="min-w-0">
                                    {title ? (
                                        <>
                                            <h1 className="truncate font-display text-2xl font-bold text-crust-900 sm:text-3xl">
                                                {title}
                                            </h1>
                                            {subtitle && (
                                                <p className="mt-0.5 text-sm font-semibold text-crust-600">{subtitle}</p>
                                            )}
                                        </>
                                    ) : (
                                        header
                                    )}
                                </div>
                                {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
                            </div>
                        </div>
                    )}

                    {children}
                </main>

                {/* ===== Panel lateral derecho (escritorio) ===== */}
                <aside className="hidden w-72 shrink-0 border-l border-cream-200 bg-white/90 lg:block">
                    <div className="sticky top-[68px] h-[calc(100vh-68px)]">{sidebar}</div>
                </aside>
            </div>

            {/* ===== Panel lateral derecho (móvil) ===== */}
            <div className={`fixed inset-0 z-40 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
                <div
                    className={`absolute inset-0 bg-crust-900/50 backdrop-blur-sm transition-opacity ${
                        open ? 'opacity-100' : 'opacity-0'
                    }`}
                    onClick={() => setOpen(false)}
                />
                <aside
                    className={`absolute inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col bg-cream-50 shadow-2xl transition-transform duration-300 ${
                        open ? 'translate-x-0' : 'translate-x-full'
                    }`}
                >
                    <div className="flex items-center justify-between border-b border-cream-200 px-4 py-3">
                        <span className="font-display text-lg font-semibold text-crust-900">Menú</span>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="rounded-xl p-2 text-crust-700 hover:bg-cream-200"
                            aria-label="Cerrar menú"
                        >
                            <CloseIcon className="h-6 w-6" />
                        </button>
                    </div>
                    <div className="min-h-0 flex-1">{sidebar}</div>
                </aside>
            </div>

            <SiteFooter compact />
        </div>
    );
}
