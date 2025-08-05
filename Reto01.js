//EJERCICIO 01

function hola() {
   console.log('Hola mundo');
}
hola();

//EJERCICIO 02

function saludo(nombre) {
    console.log(`¡Hola, ${nombre}!`);
    
}
saludo('Mario');

//EJERCICIO 03

function Doble(a) {
    let Dob = (a * 2)
    console.log(`El doble de ${a} es ${Dob}`);
    
}
Doble (5);

//EJERCICIO 03 Manera ALURA:

function calcularDoble(numero) {
  return numero * 2;
}

let resultadoDoble = calcularDoble(5);
console.log(resultadoDoble);



//EJERCICIO 04

function Promedio(a, b, c) {
    let prom = (a + b + c)/3
    console.log(`El promedio de ${a}, ${b} y ${c} es ${prom}`)
}

Promedio(20, 16, 15);

//EJERCICIO 04 Manera ALURA:

function calcularPromedio(a, b, c) {
  return (a + b + c) / 3;
}

let promedio = calcularPromedio(4, 7, 10);
console.log(promedio);


//EJERCICIO 05

function menMay(a, b) {
    if (a > b){
        console.log (`El número ${a} es mayor que ${b}`);
    } else{
        console.log (`El número ${b} es mayor que ${a}`);
    }
    
}
menMay(10, 12);

//EJERCICIO 05 Manera ALURA:

function encontrarMayor(a, b) {
  return a > b ? a : b;
}

let numeroMayor = encontrarMayor(15, 9);
console.log(numeroMayor);





//EJERCICIO 06

function Potencia(a) {
    let po = (a*a);
    console.log(`La multiplicación de ${a} por sí mismo es ${po}`);
    
}

Potencia(5);

//EJERCICIO 06 Manera ALURA:

function cuadrado(numero) {
  return numero * numero;
}

let resultado = cuadrado(2);
console.log(resultado);