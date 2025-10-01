console.log('Happy developing ✨');

document.addEventListener('DOMContentLoaded', () => {
    console.log("pagina cargada");
    const mostrar = document.getElementById('mostrar');
    mostrar.innerHTML = `La media de los numeros del array es ${media}`;
});


let numeros = [8,8,8];

let media = numeros.reduce((acumulador, numero) => acumulador + numero) / numeros.length;

