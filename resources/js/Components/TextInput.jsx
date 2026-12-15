import { forwardRef, useEffect, useRef } from 'react';

export default forwardRef(function TextInput({ type = 'text', className = '', isFocused = false, ...props }, ref) {
    const input = ref ? ref : useRef();

    useEffect(() => {
        if (isFocused) {
            input.current.focus();
        }
    }, []);

    return (
        <input
            {...props}
            type={type}
            className={
                'rounded-xl border-cream-300 bg-white text-crust-900 shadow-sm placeholder:text-crust-500/60 focus:border-tomato-400 focus:ring-tomato-300 disabled:cursor-not-allowed disabled:bg-cream-100 disabled:text-crust-600 ' +
                className
            }
            ref={input}
        />
    );
});
