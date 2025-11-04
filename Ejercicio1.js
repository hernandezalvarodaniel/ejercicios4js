//crear clase vehiculo 
class vehiculo{
 constructor(marca, modelo, anio){
    this.marca=marca;
    this.modelo=modelo;
    this.anio=anio;
 }
    obtenerDetalles(){
        return'Marca: ' + this.marca + ', Modelo: ' + this.modelo + ', Año: ' + this.anio;
    }
}

class coche extends vehiculo{
    constructor(marca, modelo, anio, numeroPuertas){
        super(marca, modelo, anio);
        this.numeroPuertas=numeroPuertas;
    }
}


class Moto extends vehiculo{
    constructor(marca, modelo, anio, cilindrada){
        super(marca, modelo, anio);
        this.cilindrada=cilindrada;
    }
    obtenerDetalles() {
    return `${super.obtenerDetalles()}, Cilindrada: ${this.cilindrada}cc`;
  }
}

// Crear instancias
const ToyotaCoche = new coche("Toyota", "Corolla", 2022, 4);
const yamahaMoto = new Moto("Yamaha", "MT-09", 2025, 890);


console.log(ToyotaCoche.obtenerDetalles());
console.log(yamahaMoto.obtenerDetalles());
