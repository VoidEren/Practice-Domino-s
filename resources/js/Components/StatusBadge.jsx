import { findStatus } from '@/lib/orders';

export default function StatusBadge({ status, className = '' }) {
    const s = findStatus(status);

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${s.badge} ${className}`}
        >
            <span aria-hidden="true">{s.icon}</span>
            {s.label}
        </span>
    );
}
