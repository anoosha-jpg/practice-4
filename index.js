console.log("Javascript connected");

// Part 1 (Object)
// Assignment 1
// var car = { 
//     brand: 'Toyota',
//     model: 'Corolla',
//     year: 2020 
// };

// console.log(car.brand);
// console.log(car.model);
// console.log(car.year);

// Assignment 2
// car.color = 'red';
// delete car.year;
// console.log(car);

// Assignment 3
// var person = {
//     name: "Abdullah",
//     age: 20,
//     professional :"Developer"
// }
// console.log(person.name);
// console.log(person["age"]);

// Assignment 4
// var student = {
//     name: "Ali",
//     marks: 234
// }
// student.showMarks= function(){
//     alert(this.marks);
// }
// student.showMarks();

// Assignment 5
// var user = { name: 'Ali', 
//     address: { 
//         city: 'Lahore', 
//         zip: 54000 } 
// };
// console.log(user.address.city);

// Assignment 6
// var book = { 
//     title: 'Atomic Habit', 
//     author: 'James Clear', 
//     pages: 200 
// };

// for (var key in book) {
//   console.log(key, book[key]);
// }

// Assignment 7
// var phone = { 
//     brand: 'Samsung',
//     camera: '108MP' 
// };
// console.log('camera' in phone); 
// console.log('battery' in phone);

// Assignment 8
// var obj = { 
//     a: 1,
//     b: 2, 
//     c: 3, 
//     d: 4,
//     e: 5
// };

// var count = 0;
// for (var key in obj) {
//   count++;
// }
// console.log(count);

// Assignment 9
// var obj = { 
//     name: 'Ali', 
//     age: 20, 
//     city: 'Karachi' 
// };

// var arr = [];
// for (var key in obj) {
//   arr.push(key);
// }
// console.log(arr);

// Assignment 10
// var animal = { 
//     animalName: 'dog', 
//     color: 'brown', 
//     age: 3 
// };

// var newAnimal = {};
// for (var key in animal) {
//   newAnimal[key] = animal[key];
// }
// console.log(newAnimal);

// Part 2 (Constructors)

// Assignment 1
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

// Assignment 2
// var p1 = new Person('Ali', 20);
// var p2 = new Person('Sara', 22);
// var p3 = new Person('Ahmed', 25);

// console.log(p1, p2, p3);

// Assignmet 3
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
//   this.sayHi = function() {
//     alert('Hi, ' + this.name);
//   };
// }

// var p1 = new Person('Ali', 20);
// p1.sayHi();

// Assignmet 4
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
//   this.sayHi = function() {
//     console.log('Hi, I am ' + this.name + ' and I am ' + this.age + ' years old.');
//   };
// }

// var p1 = new Person('Ali', 20);
// var p2 = new Person('Sara', 25);

// p1.sayHi(); 
// p2.sayHi(); 
// p3.sayHi();

// Assignment 5
// function Person(name, age) {
//   this.name = name;
//   this.age = age || 18; 
// }

// var p1 = new Person('Ali' , 24);
// console.log(p1.age);

// // Assignment 6
// var p1 = new Person('Ali', 20);
// p1.city = 'Karachi';
// console.log(p1.city);

// Assignment 7
// function Engine(type) {
//   this.type = type;
// }

// function Car(brand, type) {
//   this.brand = brand;
//   this.engine = new Engine(type);
// }

// var c1 = new Car('Toyota', 'Hybrid');
// console.log(c1.engine.type);

// Assignment 8
// var p1 = new Person('Ali', 20);
// console.log(p1 instanceof Person); 

// // Assignment 9
// function Person(name) {
//   return { name: 'Custom' };
// }

// var p1 = new Person('Ali');
// console.log(p1.name); 

// Assignment 10
// function Student(name, marks) {
//   this.name = name;
//   this.marks = marks;
// }

// var students = [
//   new Student('Ali', 90),
//   new Student('Sara', 85)
// ];

// console.log(students);

// Part 3 (Prototypes)

// Assignment 1
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

// Person.prototype.greet = function() {
//   alert('Hello, ' + this.name + '!');
// };

// var p1 = new Person('wajah', 27);
// p1.greet();

// Assignment 2
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

// Person.prototype.greet = function() {
//   console.log('Hello, ' + this.name);
// };

// var p1 = new Person('Ali', 20);
// var p2 = new Person('Sara', 25);

// console.log(p1.greet === p2.greet); 

// Assignment 3
// Person.prototype.species = 'Human';

// console.log(p1.species); 
// console.log(p2.species);

// Assignment 4
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

// Person.prototype.greet = function() {
//   alert('Hello, ' + this.name);
// };

// var p1 = new Person('Ali', 20);
// var p2 = new Person('Sara', 25);

// p1.greet = function() {
//   alert('Hi there!');
// };

// p1.greet(); 
// p2.greet();

// Assignment 5
// console.log('greet' in p1); 
// console.log('greet' in p2); 

// Assignment 6
// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

// Person.prototype.eat = function() {
//   console.log(this.name + ' is eating.');
// };

// Person.prototype.sleep = function() {
//   console.log(this.name + ' is sleeping.');
// };

// var p1 = new Person('Ali', 20);
// p1.eat();
// p1.sleep();

// Assignment 7
// function Car(brand, year) {
//   this.brand = brand;
//   this.year = year;
// }

// Car.prototype.getInfo = function() {
//   return this.brand + ' ' + this.year;
// };

// var c1 = new Car('Toyota', 2020);
// console.log(c1.getInfo());

// Assignment 8
// function Car(brand, year) {
//   this.brand = brand;
//   this.year = year;
// }

// Car.prototype.getInfo = function() {
//   return this.brand + ' ' + this.year;
// };

// var p1 = new Car('Toyota', 2020);
// var p2 = new Car('Honda', 2022);

// console.log(p1.getInfo === p2.getInfo);

// Assignmet 9
// console.log(p1.constructor === Car); 
// console.log(p2.constructor === Car);

// Assignment 10
// function Animal() {}
// Animal.prototype.eat = function() {
//   console.log('Eating');
// };

// function Dog() {}
// for (var key in Animal.prototype) {
//   Dog.prototype[key] = Animal.prototype[key];
// }

// var d1 = new Dog();
// d1.eat();

