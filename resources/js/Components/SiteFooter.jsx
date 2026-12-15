import { Link } from '@inertiajs/react';
import BrandMark from '@/Components/BrandMark';

export default function SiteFooter({ compact = false }) {
    const year = new Date().getFullYear();

    return (
        <footer className="relative mt-auto bg-crust-900 text-cream-200">
            {/* franja tipo mantel */}
            <div
                className="h-2 w-full"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(90deg, #CB2A1C 0 16px, #FFF8EC 16px 32px)',
                }}
                aria-hidden="true"
            />

            {compact ? (
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs sm:flex-row sm:px-6">
                    <p>
                        © {year} <span className="font-bold text-cream-50">Pizza Store</span> · Gestión de pizzería en
                        tiempo real
                    </p>
                    <p className="text-cream-400">Hecho con 🍕 y mucho queso</p>
                </div>
            ) : (
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
                    <div className="md:col-span-2">
                        <BrandMark variant="light" subtitle="Pizzería en tiempo real" />
                        <p className="mt-4 max-w-sm text-sm text-cream-300">
                            Recibe pedidos, organiza la cocina y deja que tus clientes sigan su pizza en vivo, desde el
                            horno hasta la puerta.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cheese-300">
                            Plataforma
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm">
                            <li>
                                <Link href={route('dashboard')} className="hover:text-cheese-300">
                                    Panel de control
                                </Link>
                            </li>
                            <li>
                                <Link href={route('pizzas.index')} className="hover:text-cheese-300">
                                    Pedidos
                                </Link>
                            </li>
                            <li>
                                <Link href={route('login')} className="hover:text-cheese-300">
                                    Acceso del personal
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cheese-300">
                            Integraciones
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-cream-300">
                            <li>Apps de reparto</li>
                            <li>Pagos en línea</li>
                            <li>Impresora de cocina</li>
                            <li>WhatsApp</li>
                        </ul>
                    </div>

                    <div className="border-t border-white/10 pt-6 text-xs text-cream-400 md:col-span-4 md:flex md:justify-between">
                        <p>© {year} Pizza Store. Todos los derechos reservados.</p>
                        <p className="mt-2 md:mt-0">Hecho con 🍕 y mucho queso</p>
                    </div>
                </div>
            )}
        </footer>
    );
}
