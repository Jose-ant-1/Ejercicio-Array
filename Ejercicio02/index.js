console.log('Happy developing ✨');

/*
document.addEventListener('DOMContentLoaded', () => {
    console.log("pagina cargada");
    const mostrar = document.getElementById('mostrar');
    console.log(arrayCuadrado)
});
*/
let array = [1,2,3,4];
let arrayCuadrado = [];
/* FORMA TRADICIONAL
for (let i = 0; i < array.length; i++) {
    let valorAGuardar = array[i] * array[i];
    arrayCuadrado[i] = valorAGuardar;
}
*/
// FORMA CON FUNCION FLECHA Y .MAP
arrayCuadrado = array.map(numero => Math.pow(numero,2));
console.log(arrayCuadrado)