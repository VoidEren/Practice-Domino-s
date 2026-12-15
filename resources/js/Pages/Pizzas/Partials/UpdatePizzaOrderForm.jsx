import { useForm } from '@inertiajs/react';
import { Transition } from '@headlessui/react';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { ORDER_STATUSES, statusIndex } from '@/lib/orders';

export default function UpdatePizzaOrderForm({ pizza, className = '' }) {
    const { data, setData, setDefaults, patch, errors, processing, recentlySuccessful, isDirty } = useForm({
        status: pizza.status,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('pizzas.update', pizza.id), {
            preserveScroll: true,
            onSuccess: () => setDefaults(),
        });
    };

    const current = statusIndex(data.status);
    const next = ORDER_STATUSES[current + 1];

    return (
        <form onSubmit={submit} className={`space-y-5 ${className}`}>
            <p className="text-sm font-semibold text-crust-600">
                Elige la etapa en la que está la pizza. El cliente verá el cambio en su pantalla de seguimiento.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
                {ORDER_STATUSES.map((s, i) => {
                    const selected = data.status === s.value;
                    const done = i < current;

                    return (
                        <button
                            key={s.value}
                            type="button"
                            onClick={() => setData('status', s.value)}
                            className={`flex items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${
                                selected
                                    ? 'border-tomato-500 bg-tomato-50 shadow-warm'
                                    : done
                                      ? 'border-cheese-300 bg-cheese-50'
                                      : 'border-cream-200 bg-white hover:border-cheese-300 hover:bg-cheese-50'
                            }`}
                            aria-pressed={selected}
                        >
                            <span
                                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xl ${
                                    selected ? 'bg-tomato-600' : done ? 'bg-cheese-300' : 'bg-cream-100'
                                }`}
                            >
                                {s.icon}
                            </span>
                            <span className="min-w-0">
                                <span className="block font-display font-semibold text-crust-900">
                                    {i + 1}. {s.label}
                                </span>
                                <span className="block text-xs font-semibold text-crust-600">{s.description}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <InputError message={errors.status} />

            <div className="flex flex-wrap items-center gap-3 border-t border-cream-200 pt-5">
                <PrimaryButton disabled={processing || !isDirty}>Guardar estado</PrimaryButton>

                {next && !isDirty && (
                    <button
                        type="button"
                        onClick={() => setData('status', next.value)}
                        className="rounded-full bg-cheese-100 px-4 py-2 text-sm font-extrabold text-crust-800 ring-1 ring-cheese-300 transition hover:bg-cheese-200"
                    >
                        Avanzar a “{next.label}” {next.icon}
                    </button>
                )}

                <Transition
                    show={recentlySuccessful}
                    enter="transition ease-in-out"
                    enterFrom="opacity-0"
                    leave="transition ease-in-out"
                    leaveTo="opacity-0"
                >
                    <p className="text-sm font-extrabold text-basil-600">✓ Estado actualizado</p>
                </Transition>
            </div>
        </form>
    );
}
