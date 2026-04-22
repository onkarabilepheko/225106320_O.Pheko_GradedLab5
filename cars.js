let carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

let cars = [
  { name: "Beetle", type: "Classic", make: "VW", img: "images/VW.jpg" },
  { name: "Mustang", type: "Muscle", make: "Ford", img: "images/FORD.jpg" },
  { name: "Camry", type: "Sedan", make: "Toyota", img: "images/TOYOTA.jpg" },
  { name: "E-Class", type: "Luxury", make: "Benz", img: "images/BENZ.jpg" },
  { name: "AG", type: "Sedan", make: "Audi", img: "images/AUDI.jpg" },
  { name: "M3", type: "Sport", make: "BMW", img: "images/BMW.jpg" }
];

let currentCar;
let correct = 0;
let total = 0;


function setupDropdown() {
  let dropdown = document.getElementById("make-list");

  for (let i = 0; i < carMakes.length; i++) {
    let option = document.createElement("option");
    option.textContent = carMakes[i];
    dropdown.appendChild(option);
  }
}


function getCar() {
  let index = Math.floor(Math.random() * cars.length);
  return cars[index];
}

function showCar(car) {
  document.getElementById("car-name").textContent = car.name;
  document.getElementById("car-type").textContent = car.type;
  document.getElementById("car-img").src = car.img;
}


function guess() {
  let selected = document.getElementById("make-list").value;

  if (selected === currentCar.make) {
    correct++;
  }

  total++;

  document.getElementById("correct").textContent = correct;
  document.getElementById("total").textContent = total;

  currentCar = getCar();
  showCar(currentCar);
}

window.onload = function () {
  setupDropdown();

  currentCar = getCar();
  showCar(currentCar);

  document.getElementById("guess-btn").onclick = guess;
};