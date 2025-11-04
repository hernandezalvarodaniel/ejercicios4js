// Clase base Producto
class Producto {
  constructor(nombre, precio, marca) {
    this.nombre = nombre;
    this.precio = precio;
    this.marca = marca;
  }

  descripcion() {
    return `${this.nombre} (${this.marca}) - Precio: $${this.precio}`;
  }
}

// Herencia
class Telefono extends Producto {
  constructor(nombre, precio, marca, almacenamiento, ram) {
    super(nombre, precio, marca);
    this.almacenamiento = almacenamiento;
    this.ram = ram;
  }

  descripcion() {
    return `${super.descripcion()}, Almacenamiento: ${this.almacenamiento}GB, RAM: ${this.ram}GB`;
  }
}


class Laptop extends Producto {
  constructor(nombre, precio, marca, procesador, pulgadas) {
    super(nombre, precio, marca);
    this.procesador = procesador;
    this.pulgadas = pulgadas;
  }

  descripcion() {
    return `${super.descripcion()}, Procesador: ${this.procesador}, Pantalla: ${this.pulgadas}"`;
  }
}

// Crear instancias
const telefono = new Telefono("Galaxy S24", 2400000, "Samsung", 256, 8);
const laptop = new Laptop("Acer Nitro 5", 5200000, "Acer", "M2", 13.6);

console.log(telefono.descripcion());
console.log(laptop.descripcion());
