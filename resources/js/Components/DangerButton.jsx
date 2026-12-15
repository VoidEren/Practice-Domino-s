export default function DangerButton({ className = '', disabled, children, ...props }) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center justify-center gap-2 rounded-full bg-tomato-800 px-5 py-2.5 font-display text-sm font-semibold tracking-wide text-white transition duration-150 ease-in-out hover:bg-tomato-900 focus:outline-none focus:ring-2 focus:ring-tomato-500 focus:ring-offset-2 active:bg-tomato-900 ${
                    disabled && 'opacity-25 cursor-not-allowed'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
