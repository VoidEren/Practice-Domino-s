export default function SecondaryButton({ type = 'button', className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            type={type}
            className={
                `inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream-300 bg-white px-5 py-2 font-display text-sm font-semibold tracking-wide text-crust-800 shadow-sm transition duration-150 ease-in-out hover:border-cheese-400 hover:bg-cheese-50 focus:outline-none focus:ring-2 focus:ring-cheese-400 focus:ring-offset-2 disabled:opacity-25 ${
                    disabled && 'opacity-25 cursor-not-allowed'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
