import ApplicationLogo from '@/Components/ApplicationLogo';

/**
 * Logotipo + nombre de la marca.
 * variant="light" para fondos rojos/oscuros, "dark" para fondos crema.
 */
export default function BrandMark({ variant = 'dark', subtitle = null, className = '' }) {
    const title = variant === 'light' ? 'text-white' : 'text-crust-900';
    const accent = variant === 'light' ? 'text-cheese-300' : 'text-tomato-600';
    const sub = variant === 'light' ? 'text-tomato-100' : 'text-crust-600';

    return (
        <span className={`inline-flex items-center gap-2.5 ${className}`}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream-50 shadow-sm ring-2 ring-cheese-300">
                <ApplicationLogo className="h-8 w-8" />
            </span>
            <span className="leading-tight">
                <span className={`block font-display text-xl font-bold tracking-tight ${title}`}>
                    Pizza <span className={accent}>Store</span>
                </span>
                {subtitle && <span className={`block text-xs font-semibold ${sub}`}>{subtitle}</span>}
            </span>
        </span>
    );
}
