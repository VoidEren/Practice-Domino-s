import { forwardRef, useEffect, useRef } from 'react';

/**
 * options puede ser ['A', 'B'] o [{ value: 'A', label: 'Opción A' }]
 */
export default forwardRef(function SelectInput({ className = '', isFocused = false, options = [], ...props }, ref) {
    const input = ref ? ref : useRef();

    useEffect(() => {
        if (isFocused) {
            input.current.focus();
        }
    }, []);

    return (
        <select
            {...props}
            className={
                'rounded-xl border-cream-300 bg-white text-crust-900 shadow-sm focus:border-tomato-400 focus:ring-tomato-300 ' +
                className
            }
            ref={input}
        >
            {options.map((option) => {
                const value = typeof option === 'object' ? option.value : option;
                const label = typeof option === 'object' ? option.label : option;

                return (
                    <option key={value} value={value}>
                        {label}
                    </option>
                );
            })}
        </select>
    );
});
