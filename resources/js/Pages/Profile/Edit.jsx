import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Head } from '@inertiajs/react';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout title="Mi perfil" subtitle="Administra tus datos y la seguridad de tu cuenta">
            <Head title="Mi perfil" />

            <div className="page-container grid gap-6 xl:grid-cols-2">
                <div className="card p-6 sm:p-8">
                    <UpdateProfileInformationForm mustVerifyEmail={mustVerifyEmail} status={status} />
                </div>

                <div className="card p-6 sm:p-8">
                    <UpdatePasswordForm />
                </div>

                <div className="card border-tomato-200 p-6 sm:p-8 xl:col-span-2">
                    <DeleteUserForm className="max-w-xl" />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
