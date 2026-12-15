export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={'rounded border-cream-400 text-tomato-600 shadow-sm focus:ring-tomato-400 ' + className}
        />
    );
}
