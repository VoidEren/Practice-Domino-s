/**
 * Catálogo compartido de la pizzería.
 * Los valores (value) se guardan en la base de datos en inglés;
 * las etiquetas (label) son lo que ve el usuario.
 */

export const ORDER_STATUSES = [
    {
        value: 'Ordered',
        label: 'Recibido',
        icon: '🧾',
        description: 'El pedido llegó a la pizzería.',
        badge: 'bg-cream-200 text-crust-800 ring-cream-400',
        dot: 'bg-crust-500',
    },
    {
        value: 'Prepping',
        label: 'Preparando',
        icon: '🔪',
        description: 'Estiramos la masa y ponemos los ingredientes.',
        badge: 'bg-cheese-100 text-cheese-700 ring-cheese-300',
        dot: 'bg-cheese-500',
    },
    {
        value: 'Baking',
        label: 'Horneando',
        icon: '🔥',
        description: 'Tu pizza está en el horno.',
        badge: 'bg-tomato-100 text-tomato-700 ring-tomato-300',
        dot: 'bg-tomato-500',
    },
    {
        value: 'Checking',
        label: 'Revisando',
        icon: '👀',
        description: 'Control de calidad antes de entregar.',
        badge: 'bg-cheese-200 text-crust-800 ring-cheese-400',
        dot: 'bg-cheese-600',
    },
    {
        value: 'Ready',
        label: 'Listo',
        icon: '✅',
        description: '¡Lista para recoger o salir a reparto!',
        badge: 'bg-basil-100 text-basil-700 ring-basil-500/40',
        dot: 'bg-basil-500',
    },
];

export const SIZES = {
    Small: 'Chica',
    Medium: 'Mediana',
    Large: 'Grande',
    'Extra-Large': 'Extra grande',
};

export const CRUSTS = {
    Regular: 'Tradicional',
    Thin: 'Delgada',
    Garlic: 'Al ajo',
};

export const TOPPINGS = {
    'Extra Cheese': 'Queso extra',
    'Black Olives': 'Aceitunas negras',
    Pepperoni: 'Pepperoni',
    Sausage: 'Salchicha italiana',
    Anchovies: 'Anchoas',
    Jalapenos: 'Jalapeños',
    Onion: 'Cebolla',
    Chicken: 'Pollo',
    'Ground Beef': 'Carne molida',
    'Green Peppers': 'Pimiento verde',
};

export function findStatus(value) {
    return ORDER_STATUSES.find((s) => s.value === value) ?? ORDER_STATUSES[0];
}

export function statusIndex(value) {
    return ORDER_STATUSES.findIndex((s) => s.value === value);
}

export const sizeLabel = (value) => SIZES[value] ?? value;
export const crustLabel = (value) => CRUSTS[value] ?? value;
export const toppingLabel = (value) => TOPPINGS[value] ?? value;
