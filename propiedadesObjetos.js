function libro(titulo,autor){
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;

    this.prestar = function(){
        if (this.prestado){
            return " Ya el libro esta prestado"
        }
        else{
            this.prestado = true;
            return "Libro prestado correctamente";
        }
    }
}

let libro1 = new libro("El Perfume", "Kem Otalora");

console.log(libro1.prestar());
console.log(libro1.prestar());


//lista de compras

function ListaCompras(){
    this.productos= [];

    this.agregar = function(producto){
        this.productos.push(producto);
    }
    this.mostrar = function(){
        for(let i = 0; i < this.productos.length; i++){
            console.log(`${i+1}. ${this.productos[i]}`);
            
        }
    }
};

let lista = new ListaCompras();
lista.agregar("manzana");
lista.agregar("Pera");
lista.agregar("Banano");
lista.mostrar();

//Reproductor de Musica

function Reproductor(estado){
    this.estado = "detenido";

    this.play = function(){
        if(this.estado === "detenido" || this.estado === "pausado"){
            this.estado = "reproduciendo";
            console.log("Reproduciendo Musica");
        }
        else{
            console.log("Ya se esta reproduciendo");
        }
    }
    this.pausar = function(){
        if(this.estado === "reproduciendo"){
            this.estado = "pausado";
            console.log("Musica pausada");
        }
        else{
            console.log("No hay musica reproduciendose");
        }
    }
    this.detener = function(){
        this.estado = "detenido";
        console.log("Musica detenida");
        
    }

}



let reproductor = new Reproductor();
reproductor.play();
reproductor.play();
console.log(reproductor.estado);
reproductor.pausar();
console.log(reproductor.estado);
reproductor.play();
console.log(reproductor.estado);
reproductor.detener();
 

//Carrito de Compras

function Carrito(){
    this.productos = [];
    this.total = 0;
    let descuento=  0;

    this.agregarProducto = function(nombre, precio){
        this.productos.push({
            nombre: nombre,
            precio: precio
        });
        this.total += precio;
    }

    this.calcularDescuento = function(){
        if (this.total > 100){
            descuento = this.total *0.1;
            console.log(`El Descuento es de ${descuento} y debe pagar ${this.total - descuento}`);  
        }
        else if(this.total > 50 && this.total<=100){
            descuento = this.total *0.05;
            console.log(`El Descuento es de ${descuento} y debe pagar ${this.total - descuento}`);
        }else {
             console.log(`Sin descento, debe pagar ${this.total}`);
        }
    }
}

let carrito = new Carrito();

carrito.agregarProducto("Camisa", 40);
carrito.agregarProducto("Pantalon", 30);
carrito.agregarProducto("Zapato", 60);
carrito.calcularDescuento();