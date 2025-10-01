console.log('Happy developing ✨');

document.addEventListener('DOMContentLoaded', () => {
    console.log("pagina cargada");
    const mostrar = document.getElementById('mostrar');
    console.log(arrayPositivos)
});

let array = [3,10,-3,10];
let arrayPositivos = [];
/* FORMA TRADICIONAL
for (let i = 0; i < array.length; i++ ) {
    if (array[i] > 0) {
        arrayPositivos.push(array[i]);
    }
}
*/
arrayPositivos = array.filter(numero => numero > 0);

