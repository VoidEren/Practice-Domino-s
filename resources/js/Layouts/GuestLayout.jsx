import { Link } from '@inertiajs/react';
import BrandMark from '@/Components/BrandMark';
import SiteFooter from '@/Components/SiteFooter';

/** Layout para pantallas de acceso: login, registro, recuperar contraseña... */
export default function GuestLayout({ title, subtitle, children }) {
    return (
        <div className="flex min-h-screen flex-col bg-cream-50">
            <div className="grid flex-1 lg:grid-cols-2">
                {/* Panel ilustrativo */}
                <div className="relative hidden overflow-hidden bg-gradient-to-br from-tomato-600 via-tomato-700 to-tomato-800 p-12 text-white lg:flex lg:flex-col">
                    <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cheese-400/20 blur-2xl" />
                    <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-cheese-300/10 blur-2xl" />

                    <Link href="/" className="relative">
                        <BrandMark variant="light" subtitle="Pizzería en tiempo real" />
                    </Link>

                    <div className="relative my-auto max-w-md">
                        <p className="text-7xl" aria-hidden="true">
                            🍕
                        </p>
                        <h2 className="mt-6 font-display text-4xl font-bold leading-tight">
                            Del horno a la mesa, <span className="text-cheese-300">sin perder un pedido.</span>
                        </h2>
                        <p className="mt-4 text-lg text-tomato-100">
                            Controla cada pizza en tiempo real y mantén a tus clientes informados en cada paso.
                        </p>

                        <ul className="mt-8 space-y-3 text-sm font-bold">
                            {['Pedidos en vivo para cocina y mostrador', 'Seguimiento público para tus clientes', 'Listo para integrarse con reparto y pagos'].map(
                                (item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <span className="grid h-6 w-6 place-items-center rounded-full bg-cheese-400 text-xs text-crust-900">
                                            ✓
                                        </span>
                                        {item}
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>
                </div>

                {/* Formulario */}
                <div className="flex flex-col items-center justify-center bg-pizza-dots bg-dots px-4 py-10 sm:px-6">
                    <Link href="/" className="mb-8 lg:hidden">
                        <BrandMark subtitle="Pizzería en tiempo real" />
                    </Link>

                    <div className="w-full max-w-md">
                        {(title || subtitle) && (
                            <div className="mb-6 text-center lg:text-left">
                                {title && <h1 className="font-display text-3xl font-bold text-crust-900">{title}</h1>}
                                {subtitle && <p className="mt-1 text-sm font-semibold text-crust-600">{subtitle}</p>}
                            </div>
                        )}

                        <div className="card p-6 sm:p-8">{children}</div>
                    </div>
                </div>
            </div>

            <SiteFooter compact />
        </div>
    );
}
