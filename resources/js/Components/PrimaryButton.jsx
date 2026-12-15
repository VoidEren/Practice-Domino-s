export default function PrimaryButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center justify-center gap-2 rounded-full bg-tomato-600 px-5 py-2.5 font-display text-sm font-semibold tracking-wide text-white shadow-warm transition duration-150 ease-in-out hover:bg-tomato-700 focus:outline-none focus:ring-2 focus:ring-cheese-400 focus:ring-offset-2 focus:ring-offset-cream-50 active:bg-tomato-800 ${
                    disabled && 'opacity-50 cursor-not-allowed'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
