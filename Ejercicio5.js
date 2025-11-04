// Clase base Animal
class Animal {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  emitirSonido() {
    return "Sonido de animal";
  }
}

// Herencia 
class Perro extends Animal {
  emitirSonido() {
    return "Ladrido";
  }
}


class Gato extends Animal {
  emitirSonido() {
    return "Maullido";
  }
}

// Crear instancias
const perro = new Perro("Max", 3);
const gato = new Gato("Rose", 2);

// Mostrar sonidos
console.log(`${perro.nombre}: ${perro.emitirSonido()}`);
console.log(`${gato.nombre}: ${gato.emitirSonido()}`);
