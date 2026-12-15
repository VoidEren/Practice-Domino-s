import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <GuestLayout
            title="¿Olvidaste tu contraseña?"
            subtitle="Escribe tu correo y te enviaremos un enlace para crear una nueva."
        >
            <Head title="Recuperar contraseña" />

            {status && (
                <div className="mb-4 rounded-xl bg-basil-50 px-4 py-3 text-sm font-bold text-basil-700">{status}</div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <InputLabel htmlFor="email" value="Correo electrónico" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <PrimaryButton className="w-full py-3" disabled={processing}>
                    Enviar enlace de recuperación
                </PrimaryButton>

                <p className="text-center text-sm font-semibold">
                    <Link href={route('login')} className="font-extrabold text-tomato-600 hover:text-tomato-700">
                        ← Volver a iniciar sesión
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
