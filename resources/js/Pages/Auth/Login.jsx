import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout title="¡Hola de nuevo! 👋" subtitle="Inicia sesión para entrar al panel de la pizzería.">
            <Head title="Iniciar sesión" />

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
                        autoComplete="username"
                        isFocused={true}
                        placeholder="tu@pizzeria.com"
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div>
                    <div className="flex items-center justify-between">
                        <InputLabel htmlFor="password" value="Contraseña" />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xs font-extrabold text-tomato-600 hover:text-tomato-700"
                            >
                                ¿La olvidaste?
                            </Link>
                        )}
                    </div>
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <label className="flex items-center">
                    <Checkbox
                        name="remember"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                    <span className="ml-2 text-sm font-semibold text-crust-700">Mantener sesión iniciada</span>
                </label>

                <PrimaryButton className="w-full py-3" disabled={processing}>
                    Entrar
                </PrimaryButton>

                <p className="text-center text-sm font-semibold text-crust-600">
                    ¿No tienes cuenta?{' '}
                    <Link href={route('register')} className="font-extrabold text-tomato-600 hover:text-tomato-700">
                        Regístrate
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
