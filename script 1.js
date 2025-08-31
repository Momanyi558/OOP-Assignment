// ===============================
// Assignment 1: Smartphone Class
// ===============================

class Smartphone {
  constructor(brand, model, storage, battery) {
    this.brand = brand;
    this.model = model;
    this.storage = storage; // in GB
    this.battery = battery; // in %
  }

  call(contact) {
    console.log(`${this.brand} ${this.model} is calling ${contact}... 📞`);
  }

  charge(percent) {
    this.battery += percent;
    if (this.battery > 100) this.battery = 100;
    console.log(`${this.brand} ${this.model} charged to ${this.battery}% 🔋`);
  }

  info() {
    console.log(`📱 ${this.brand} ${this.model} | Storage: ${this.storage}GB | Battery: ${this.battery}%`);
  }
}

// Inheritance Example
class GamingPhone extends Smartphone {
  constructor(brand, model, storage, battery, gpu) {
    super(brand, model, storage, battery); // call parent constructor
    this.gpu = gpu;
  }

  playGame(game) {
    console.log(`${this.brand} ${this.model} is playing ${game} 🎮 using ${this.gpu} GPU`);
    this.battery -= 10;
    if (this.battery < 0) this.battery = 0;
  }

  // Polymorphism / Method Overriding
  info() {
    console.log(`🎮 Gaming Phone: ${this.brand} ${this.model} | ${this.storage}GB | GPU: ${this.gpu} | Battery: ${this.battery}%`);
  }
}

// Example usage:
let phone1 = new Smartphone("Samsung", "Galaxy S21", 128, 80);
phone1.info();
phone1.call("Alice");
phone1.charge(15);

let gamingPhone = new GamingPhone("Asus", "ROG 6", 256, 90, "Adreno 730");
gamingPhone.info();
gamingPhone.playGame("PUBG Mobile");
gamingPhone.info();
