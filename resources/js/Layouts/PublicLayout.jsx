import { Link, usePage } from '@inertiajs/react';
import BrandMark from '@/Components/BrandMark';
import SiteFooter from '@/Components/SiteFooter';

/** Layout público: página de inicio y seguimiento de pedidos para clientes. */
export default function PublicLayout({ children }) {
    const { auth } = usePage().props;

    return (
        <div className="flex min-h-screen flex-col bg-cream-50">
            <header className="sticky top-0 z-30 border-b border-cream-200 bg-cream-50/90 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <Link href="/">
                        <BrandMark subtitle="Pizzería en tiempo real" />
                    </Link>

                    <nav className="flex items-center gap-2">
                        {auth?.user ? (
                            <Link
                                href={route('dashboard')}
                                className="rounded-full bg-tomato-600 px-4 py-2 font-display text-sm font-semibold text-white shadow-warm transition hover:bg-tomato-700"
                            >
                                Ir al panel
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="rounded-full px-4 py-2 font-display text-sm font-semibold text-crust-800 transition hover:bg-cheese-100"
                                >
                                    Iniciar sesión
                                </Link>
                                {route().has('register') && (
                                    <Link
                                        href={route('register')}
                                        className="rounded-full bg-tomato-600 px-4 py-2 font-display text-sm font-semibold text-white shadow-warm transition hover:bg-tomato-700"
                                    >
                                        Crear cuenta
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main className="flex-1">{children}</main>

            <SiteFooter />
        </div>
    );
}
