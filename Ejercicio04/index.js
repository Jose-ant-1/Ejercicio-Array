console.log('Happy developing ✨');

document.addEventListener('DOMContentLoaded', () => {
    console.log("pagina cargada");
    const mostrar = document.getElementById('mostrar');
    console.log(mayores18Anyos)
});

let personas = [
    {nombre: 'Pedro', edad:19},
    {nombre: 'Angel', edad: 30},
    {nombre: 'Carmen', edad: 15},
    {nombre: 'Fran', edad: 20},
    {nombre: 'Silvia', edad: 18}
];
for(let i = 0; i < personas.length; i++) {
    if (personas[i].edad > 18) {
        console.log(personas[i].nombre);
    }
}
let mayores18Anyos = personas.filter(persona => persona.edad > 18).map(persona => persona.nombre);
