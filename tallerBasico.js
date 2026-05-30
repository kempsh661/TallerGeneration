const prompt = require('prompt-sync')();
//Calcular propinas
function calcularPropina(total,porcentaje){
    let propina = (total * porcentaje)/100;
    return propina;
};

let total = Number(prompt("Ingresa el total de la cuenta: "));
let porcentaje = Number(prompt("Ingresa el porcentaje de la propina: "));
let montofinal = total + calcularPropina(total,porcentaje);

console.log(`El monto a pagar es ${montofinal}`) 

// Validar Contraseña
function validarContrasena(contrasena){
    
    let tieneNum = false;
    let tieneMayu = false;
    for (let i = 0; i < contrasena.length; i++){
        let caracter = contrasena[i];
        if (!isNaN(caracter) && caracter !== " "){
            tieneNum = true;
        }
        if (caracter === caracter.toUpperCase() && caracter !== caracter.toLowerCase()) {
            tieneMayu = true;
        }
    };

    return contrasena.length >= 8 && tieneNum && tieneMayu;
};

let contrasena = prompt("Ingrese una contraseña: ");

console.log(validarContrasena(contrasena)); 

//Buscar un producto en inventario

 const inventario = [
    {nombre: "Camisa", precio:25000},
    {nombre: "Zapatos", precio: 85000},
    {nombre: "Pantalon", precio: 90000},
    {nombre: "Zapatillas", precio: 105000},
    {nombre: "Blusa", precio: 23000}
]
function buscarProducto(nombre,inventario){
    for(let producto of inventario){
        if(nombre === producto.nombre){
            return producto;
        }
    }
    return null;
}

console.log(buscarProducto("Camisa", inventario));

// Calcular promediod de Notas

 function calcularPromedio(notas){
    let totalnota= 0;
    for(let i = 0; i<notas.length; i++){
        totalnota += notas[i];
    };
   return (totalnota/notas.length).toFixed(2);
    
}

let notas = [5.5,6.7,9.0,10,7.5]

console.log(calcularPromedio(notas));

//Filtrar Usuarios por Edad

function filtrarUsuarios(usuarios,edadMinima){
    let resultado = [];
    for(let usuario of usuarios){
        if(edadMinima <= usuario.edad){
        resultado.push(usuario);
        }
    }
    return resultado;
}

const usuarios = [
    { nombre: "Ana", edad: 18 },
    { nombre: "Juan", edad: 25 },
    { nombre: "viviana", edad: 15 },
    { nombre: "Miguel", edad: 12 },
    { nombre: "Alejandra", edad: 54 },
    { nombre: "Pedro", edad: 30 }
];

let edadMinima = Number(prompt("ingrese la edad minima: "));
console.log(filtrarUsuarios(usuarios,edadMinima)); 


//Contador de palabras
function contarPalabras(texto){
    let palabras = texto.trim().split(/\s+/).length;
    return palabras
}

let texto = prompt("Ingrese una frase: ");

console.log(contarPalabras(texto)); 

//Simularo de Cajero Automatico
function retirarDinero(saldo,monto){
    if(monto<=saldo){
        let nuevosaldo = saldo - monto;
        return nuevosaldo;
    }else{
        return "Fondos insuficientes"
    }
}

let saldo = Number(prompt("ingrese su saldo: "));
let monto = Number(prompt("ingrese el monto a retirar: "));

console.log(retirarDinero(saldo,monto)); 

//Cambio de Moneda
function convertirMoneda(monto, monedaDestino){
    let cantidad = monto;
    if(monedaDestino === "USD"){
        cantidad = cantidad /3500;
        return `Tu saldo en USD es ${cantidad}`;
    }else if(monedaDestino === "EUR"){
        cantidad = cantidad /4600;
        return `Tu saldo en EUR es ${cantidad}`;
    }
    else{
        return "Moneda Invalida"
    }
}

let monto = Number(prompt("Ingrese monto en COP: "));
let monedaDestino = prompt("USD o EUR: ");
console.log(convertirMoneda(monto,monedaDestino));
