export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p {...props} className={'text-sm font-semibold text-tomato-600 ' + className}>
            {message}
        </p>
    ) : null;
}
