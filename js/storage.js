import * as storage from "./storage";

// Nombre de la caja en localStorage
const CLAVE = 'elixir_bebidas';

const bebidas = [
    {
        id: 1,
        nombre: 'Mojito',
        tipo: 'Con alcohol',
        vaso: 'Vaso alto',
        imagen: 'assets/images/mojito.webp',
        ingrediente: ['Ron blanco', 'Lima', 'Hierbabuena', 'Azúcar', 'Soda', 'Hielo'],
        instrucciones: 'Machacar la lima con el azúcar y la hierbabuena. Añadir hielo y ron, y completar con soda.',
        favorita: false
    },
    {
        id: 2,
        nombre: 'Margarita',
        tipo: 'con-alcohol',
        vaso: 'Copa margarita',
        imagen: 'margarita.webp',
        ingredientes: ['Tequila', 'Triple seco', 'Zumo de lima', 'Sal', 'Hielo'],
        instrucciones: 'Escarchar la copa con sal. Agitar el resto con hielo y colar.',
        favorita: false
    },
    {
        id: 3,
        nombre: 'Piña colada',
        tipo: 'con-alcohol',
        vaso: 'Copa huracán',
        imagen: 'piña_colada.webp',
        ingredientes: ['Ron blanco', 'Crema de coco', 'Zumo de piña', 'Hielo'],
        instrucciones: 'Batir todo en la batidora y servir.',
        favorita: false
    },
    {
        id: 4,
        nombre: 'Limonada',
        tipo: 'sin-alcohol',
        vaso: 'Vaso alto',
        imagen: 'limonada.webp',
        ingredientes: ['Limón', 'Agua', 'Azúcar', 'Hielo'],
        instrucciones: 'Exprimir los limones, mezclar con agua y azúcar y servir con hielo.',
        favorita: false
    },
    {
        id: 5,
        nombre: 'San Francisco',
        tipo: 'sin-alcohol',
        vaso: 'Copa',
        imagen: 'san francisco.webp',
        ingredientes: ['Zumo de naranja', 'Zumo de piña', 'Zumo de melocotón', 'Granadina'],
        instrucciones: 'Mezclar los zumos con hielo y añadir la granadina al final.',
        favorita: false
    },
    {
        id: 6,
        nombre: 'Mojito sin alcohol',
        tipo: 'sin-alcohol',
        vaso: 'Vaso alto',
        imagen: 'mojito_sin.webp',
        ingredientes: ['Lima', 'Hierbabuena', 'Azúcar', 'Soda', 'Hielo'],
        instrucciones: 'Igual que el mojito, pero sin ron.',
        favorita: false
    }
    // TODO: añadir más recetas (con 16 podrás probar la paginación de 5, 10 y 15)
];

// Guardar el array completo
function guardarBebidas(bebidas) {
    localStorage.setItem('bebidas', JSON.stringify(bebidas));
}

// Lee el array completo
export function obtenerBebidas(bebidas) {
    const texto = localStorage.getItem('CLAVE');
    if (texto == null) return [];

    try{
        return JSON.parse(texto);
    }catch(error){
        console.error('Los datos guardados estan dañados', error);
        return [];
    }
}

// Solo carga las recetas si nunca se ha guardado nada
export function  inicializarDatos(){
    if (localStorage.getItem(CLAVE) === null) {
        guardarBebidas(bebidas);
    }
}


// Buscar una bebida: Esto lo necesitará el ver info
export function obtenerBebidaPorId(id) {
    const bebida = obtenerBebidas().find(b => b.id === Number(id));
    return bebida || null;
}


// Añadir una bebida
export function agregarBebidaPorId(datos) {
    const bebidas = obtenerBebidas();

    const nueva = {
        id: Date.now(),
        nombre: datos.nombre,
        tipo: datos.tipo,
        vaso: datos.vaso,
        imagen: datos.imagen,
        ingredientes: datos.ingredientes,
        instrucciones: datos.instrucciones,
        favorita: false // Por defecto asignamos que no sea favorita
    };

    bebidas.push(nueva);
    guardarBebidas(bebidas);
    return nueva;
}

// Eliminar una bebida
export function eliminarBebidas(id) {
    const bebidas = obtenerBebidas();
    const quedan = bebidas.filter(b => b.id === Number(id));
    guardarBebidas(quedan);
    return quedan.length < bebidas.length;
}

// Añadir a favoritos
export function alternarFavorito(id) {
    const bebidas = obtenerBebidas();
    const bebida = bebidas.find(b => b.id === Number(id));
    if (!bebida) return false;

    bebida.favorita = !bebida.favorita;
    guardarBebidas(bebida);
    return bebida.favorita;
}

export function obtenerFavoritas(){
    return obtenerBebidas().filter(b => b.favorita);
}
