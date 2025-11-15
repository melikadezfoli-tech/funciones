/*Ejercicio 1: Saludo personalizado
Crea una función llamada saludar que acepte 
un nombre como argumento y devuelva un mensaje 
de saludo como: "¡Hola, [nombre]!".*/

const saludoNombre = (nombre) => {
    
    return `Hola, ${nombre}`
};

console.log (saludoNombre);

/*Ejercicio 2: Suma de dos números:
Crea una función llamada suma que acepte dos números 
y devuelva la suma de estos.*/

function sumar (a,b) {return a + b};
sumar (3,2);
console.log (sumar);

/*Ejercicio 3: Números pares Escribe una función llamada 
esPar que reciba un número y devuelva true si el número 
es par o false si es impar.*/

function esPar (number) {
    if (number%2 == 0) 
        {return 'true'} 
    else {
        return 'false'
    };
};

console.log(esPar(78));

/*Ejercicio 4: Mayor de tres números Escribe una función llamada 
mayorDeTres que reciba tres números como argumentos y devuelva el número mayor.*/

function mayorTres (num1,num2,num3){
    if (num1>num2 && num1>num3){
        return (`${num1} es el mayor de los tres`)
    }else if
        (num2>num1 && num2>num3){
        return (`${num2} es el mayor de los tres`)
    }else{
        return num3;
    }
}
console.log (`El mayor de tres es ${mayorTres(10,25,60)}`);

/*Ejercicio 5: Conversión de grados Celsius a Fahrenheit
Crea una función llamada celsiusAFahrenheit que convierta 
una temperatura de grados Celsius a Fahrenheit usando la fórmula: F = (C * 9/5) + 32.*/

function celsiusAFahrenheit (cel){
    return ((cel*9/5)+32)
}

console.log (celsiusAFahrenheit(45));