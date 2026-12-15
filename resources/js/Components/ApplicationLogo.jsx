export default function ApplicationLogo({ className = '', ...props }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" {...props}>
            {/* Queso */}
            <path d="M32 61 L7 15 Q32 2 57 15 Z" fill="#FDC125" />
            {/* Orilla */}
            <path d="M5 13 Q32 -1 59 13 L55.5 20 Q32 8 8.5 20 Z" fill="#E4B266" />
            <path d="M8.5 20 Q32 8 55.5 20" fill="none" stroke="#C98F45" strokeWidth="1.5" />
            {/* Pepperoni */}
            <circle cx="25" cy="28" r="5.5" fill="#CB2A1C" />
            <circle cx="39" cy="33" r="5" fill="#CB2A1C" />
            <circle cx="31" cy="46" r="4" fill="#CB2A1C" />
            {/* Albahaca */}
            <ellipse cx="40" cy="23" rx="2.6" ry="1.6" fill="#3F9150" transform="rotate(-30 40 23)" />
            <ellipse cx="24" cy="39" rx="2.4" ry="1.4" fill="#3F9150" transform="rotate(25 24 39)" />
        </svg>
    );
}
