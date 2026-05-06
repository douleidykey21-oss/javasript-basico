/* 
Condicionales anidados:
Los condicionales anidados (if-else) en Javascript son condiciones que se colocan
dentro de otras condiciones. Se usan para evaluar varias situaciones en orden y asì 
tomar desiciones màs específicas, aunque no hay que usarlos en exceso para mantener 
el código claro.  
*/

let edad= 20
let tieneEntrada= true;

if (edad>= 18) {
    if (tieneEntrada) {
        console.log ("pude entrar al evento");
    }else {
        console.log("no tiene entrada");
    }
} else {
    console.log("es menor de edad")
}

/*
Operadores lógicos:
Los operadores lógicos son herramientas que permiten combinar o modificar
condiciones en Javascript, trabajan con valeores booleanos( true o false).
 Sirven para evaluar varias condiciones al mismo tiempo y tomar decisiones. 
Tipos:
&& (AND): devuelve true si ambas condiciones son verdaderas.
|| (OR: devuelve true si al menos una condición es verdadera.
! (NOT): invierte el valor (true pasa a false y viceversa)
*/

// Ejemplo 1: AND (&&)//
 
let edad1= 20;
let tieneID= true;
if (edad1>= 18 && tieneID) {
    console.log("Puede ingresar");
}

// Ejemplo 2: OR (||)
let tieneDinero= false;
let tieneTarjeta= true;
if (tieneDinero || tieneTarjeta) {
    console.log ("Puede pagar");
}

// Ejemplo 3: Not (!)//

let estáLloviendo= false;
if (!estáLloviendo) {
    console.log ("Puede salir")
}


/* 
Arrays:
En Javascript un array es una lista donde puedes guardar varios datos en una
sola variable. Cada elemento tiene una posición que empieza desde 0.
*/

// Ejemplo 1//
let frutas = ["manzana", "pera", "uva"];
frutas.push("uva");
console.log(frutas);

// Ejemplo 2 //
let frutas2 = ["manzana", "pera", "uva"];
frutas.pop();
console.log(frutas2);

// Ejemplo 3//
let frutas3 = ["manzana", "pera", "uva"];
console.log(frutas3.length)

/* Objetos en Javascript 
Un objeto en Javascript es una estrucctura que permite guardar varios datos 
relacionados dentro de una sola variable. Cada clave es como el nombre de una
propiedad y el valor es la información que contiene. Un objeto se escribe entre {}.
Se utiliza para representar cosas de la vida real, como una persona, u  producto 
o un carro de forma organizada.
*/

//Ejemplo 1 Objet.Keys ()//
let persona= {
    nombre: "Ana",
    edad: 30,
    ciudad:"Bogotá"
};
console.log(Object.keys(persona))

// Ejemplo 2 Objet.values()//
let persona2 = {
    nombre: "Carlos",
    edad: 25,
    ciudad: "Medellin",
}
console.log(Object.values(persona2))

// Ejemplo 3 //
let persona3 ={
    nombre: "Laura",
    edad: 28,
    ciudad: "Cali",
}
console.log(Object.entries(persona3))

/* 
Funciones
Las funciones en Javascript son parte de còdigo que se pueden reutulizar para
hacer una tarea especìfica.Sieven para organizar mejor el programa y no repetir
código. Se crean con la palabra fuction, pueden recibir datos (parámetro) y 
devolver un resultado utilizando return, Son muy importantes porque ayudan a 
manejar la lógica y el comportamiento en las páginas web.
*/

//Ejemplo 1//
function sumar (a,b) {
    return a + b;
}
console.log(sumar(5,3))

//Ejemplo 2//
function saludar (nombre){
    return "hola" + nombre;
}
console.log(saludar("Ana"))

/*
Ciclos en Javascript
Los ciclos en javascript son estructuras que permiten repetir una acción
varias veces de forma automática, sin tener que escribir el mismo código
repetidamente. se usan para recorrer datos o ejecutar tareas repetitivas,
controlando cuándo empiezan, cuando termina y como cambia la condición en 
cada repetición para evitar que se ejecuten para siempre.*/

//Ejemplo 1 for//
for (let i= 0; i < 3; i++) {
    console.log("hola")
}

//Ejemplo 2: Whhile//

let i =0;
while (i<3) {
    console.log(i);
    i++;
}

// Ejemplo 3: for of//
let fruta2= ["manzana", "pera","uva"];
for (let i=0; i< fruta2.length; i++){
    console.log(frutas2[i])
}

/*
Promesa en Javascript 
Las promesas en Javascript son una forma de manejar tareas que tardan en ejecutarse
(como cargar datos o hacer una petición).
Representan un resultado que llegará en el futuro: puede salir bien o fallar.
Para trabajar con ese resultado se usan .then() cuando todo sale bien y .cath()
cuando ocurre un error.
*/


// Ejemplo 1 //

let promesa = new Promise((resolve, reject)
=>{
    let exito= true
    if (exito){
        resolve("todo salió bien");
    } else {
        reject ("hubo un error");
    }
});
promesa
.then (resultado =>
    console.log(resultado))
    .catch(error => console.log(error));