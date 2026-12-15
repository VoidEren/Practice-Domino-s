import GuestLayout from '@/Layouts/GuestLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <GuestLayout
            title="Verifica tu correo 📬"
            subtitle="Te enviamos un enlace de verificación. Haz clic en él para activar tu cuenta."
        >
            <Head title="Verificar correo" />

            {status === 'verification-link-sent' && (
                <div className="mb-4 rounded-xl bg-basil-50 px-4 py-3 text-sm font-bold text-basil-700">
                    Enviamos un nuevo enlace de verificación a tu correo.
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <PrimaryButton className="w-full py-3" disabled={processing}>
                    Reenviar correo de verificación
                </PrimaryButton>

                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="w-full text-center text-sm font-extrabold text-crust-600 hover:text-tomato-600"
                >
                    Cerrar sesión
                </Link>
            </form>
        </GuestLayout>
    );
}
