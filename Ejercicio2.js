// Clase base
class Empleado {
  constructor(nombre, edad, salarioBase) {
    this.nombre = nombre;
    this.edad = edad;
    this.salarioBase = salarioBase;
  }

  calcularSalario() {
    return this.salarioBase;
  }
}

// Herencia
class Gerente extends Empleado {
  constructor(nombre, edad, salarioBase, bonificacion) {
    super(nombre, edad, salarioBase);
    this.bonificacion = bonificacion;
  }

  calcularSalario() {
    return this.salarioBase + this.bonificacion;
  }
}


class Desarrollador extends Empleado {
  constructor(nombre, edad, salarioBase, lenguaje) {
    super(nombre, edad, salarioBase);
    this.lenguaje = lenguaje;
  }

  calcularSalario() {
    return this.salarioBase;
  }
}

// Crear instancias
const gerente = new Gerente("Laura", 40, 10000, 1500);
const desarrolladorPrincipal = new Desarrollador("Daniel", 22, 45000, "JavaScript");


console.log(`${gerente.nombre} gana $${gerente.calcularSalario()}`);
console.log(`${desarrolladorPrincipal.nombre} gana $${desarrolladorPrincipal.calcularSalario()}`);
