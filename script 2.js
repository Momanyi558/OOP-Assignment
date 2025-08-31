// ===============================
// Activity 2: Polymorphism Challenge
// ===============================

class Animal {
  move() {
    console.log("This animal moves in some way...");
  }
}

class Dog extends Animal {
  move() {
    console.log("The dog runs 🐕");
  }
}

class Bird extends Animal {
  move() {
    console.log("The bird flies 🐦");
  }
}

class Fish extends Animal {
  move() {
    console.log("The fish swims 🐟");
  }
}

// Example usage:
let animals = [new Dog(), new Bird(), new Fish()];

animals.forEach(animal => {
  animal.move(); // Polymorphic behavior
});
