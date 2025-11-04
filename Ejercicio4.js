// Clase base Figura
class Figura {
  constructor(color) {
    this.color = color;
  }

  area() {
    return 0; 
  }
}

// Herencia
class Rectangulo extends Figura {
  constructor(color, base, altura) {
    super(color);
    this.base = base;
    this.altura = altura;
  }

  area() {
    return this.base * this.altura;
  }
}

class Circulo extends Figura {
  constructor(color, radio) {
    super(color);
    this.radio = radio;
  }

  area() {
    return Math.PI * this.radio ** 2;
  }
}

// Crear instancias
const rect = new Rectangulo("verde", 8, 9);
const circ = new Circulo("azul", 34);

// Mostrar áreas
console.log(`Área del rectángulo (${rect.color}): ${rect.area()}`);
console.log(`Área del circulo (${circ.color}): ${circ.area().toFixed(2)}`);
