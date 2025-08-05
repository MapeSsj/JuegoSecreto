//EJERCICIO 01
function IMC(altura, peso) {
    return peso / (altura * altura);     
}
let imc = IMC(1.65, 80);
console.log(`Tu indice de masa corporal es de : ${imc}`);

//EJERCICIO 02
function calcularFactorial(num) {
  if (num === 0 || num === 1) {
    return 1;
  } else {
    return num * calcularFactorial(num - 1);
  }
}
// Ejemplo de uso
let numero = 5;
let resultado = calcularFactorial(numero);
console.log(`El factorial de ${numero} es ${resultado}`);

//EJERCICIO 03
function convertirDolaresAReales(dolares) {
  var cotizacionDolar = 4.80;
  var reales = dolares * cotizacionDolar;
  return reales;
}
// Ejemplo de uso
let valorEnDolar = 50;
let valorEnReales = convertirDolaresAReales(valorEnDolar);
console.log(`${valorEnDolar} dólares  es R$ ${valorEnReales}`);

//EJERCICIO 04
function calcularAreaYPerimetroRectangular(altura, anchura) {
  var area = altura * anchura;
  var perimetro = 2 * (altura + anchura);
  console.log("Área: " + area);
  console.log("Perímetro: " + perimetro);
}
// Ejemplo de uso
let altura = 3; // en metros
let anchura = 5; // en metros
calcularAreaYPerimetroRectangular(altura, anchura);

//EJERCICIO 05
function calcularAreaYPerimetroCircular(radio) {
  var pi = 3.14;
  var area = pi * radio * radio;
  var perimetro = 2 * pi * radio;
  console.log("Área: " + area);
  console.log("Perímetro: " + perimetro);
}
// Ejemplo de uso
let radio = 4; // en metros
calcularAreaYPerimetroCircular(radio);

//EJERCICIO 06
function mostrarTablaDeMultiplicar(n) {
  for (var i = 1; i <= 10; i++) {
    var resultado = n * i;
    console.log(n + " x " + i + " = " + resultado);
  }
}
// Ejemplo de uso
let n = 7;
mostrarTablaDeMultiplicar(n);
