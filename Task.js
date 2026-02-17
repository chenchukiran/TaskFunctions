// alert()
// //
// let word = "developer";
// let count = 0;
// let vowels = "aeiou";

// for (let char of word) {
//     console.log("Character:", char);   // Print each character
//     count++;                          // Count letters
//     if (vowels.includes(char)) {
//         console.log("Vowel:", char);  // Print only vowels
//     }
// }
// // Task2
// console.log("Total letters:", count);

// let skills = ["HTML", "CSS", "JavaScript", "React"];

// let count1 = 0;

// for (let skill of skills) {
//     console.log(skill);
//     console.log("I know " + skill);
//     count1++;  
// }

// console.log("Total skills:", count1);

// // Task3

// let employee = {
//     name: "Arun",
//     role: "Tester",
//     salary: 30000,
//     experience: "2 years"
// };
// for (let key in employee) {
//     console.log(key);
// }
// for (let key in employee) {
//     console.log(employee[key]);
// }
// for (let key in employee) {
//     console.log(`${key} : ${employee[key]}`);
// }

// // Task4
// function Table5() {
//     for (let i = 1; i <= 10; i++) {
//         console.log("5 x " + i + " = " + (5 * i));
//     }
// }
// Table5();

// // Task5
// function square(num) {
//     return num * num;   // return square value
// }

// let result = square(8);   // store returned value

// console.log("Square value:", result);

// // Task6
// function register(name, department, role = "Developer") 
// {
//     console.log("Name:", name);
//     console.log("Department:", department);
//     console.log("Role:", role);
//     console.log("------->");
// }
// register("Arun", "QA", "Tester"); // Call with role
// register("Kiran", "IT"); // Call without role

// // Task7

// function checkScope() {
//     if (true) {
//         var a = 100; // function scope
//         let b = 200; // Because let is block scoped
//     }

//     console.log(a);
//     //console.log(b);// ReferenceError: b is not defined

// }

// checkScope();

// // Why Means
// // var ----> function scope
// // let-----> block scope

// // Task8

// //console.log(x)
// //var x = 10// Because var is hoisted.
// var x;          // declaration hoisted
// console.log(x); // undefined
// x = 10;         // assignment happens later

// //console.log(y)
// //let y = 20
// //undefined
// //Cannot access 'y' before initialization
// //var → Hoisted + initialized with undefined
// //let → Hoisted + NOT initialized (TDZ error)


// // Task9

// function greet(name) {
//     console.log("Welcome " + name + "!");
// }

// greet("Kiran");

// // Task10

// let add = function(a, b) {
//     return a + b;
// };
// let result1 = add(10, 20);
// console.log("Sum:", result1);

// // Task 11

// let subtract = (a, b) => {
//     return a - b;
// };

// console.log(subtract(100, 50));

// //Task 12

// // Add function
// function add1(a, b) {
//     return a + b;
// }

// // Subtract function
// function subtract1(a, b) {
//     return a - b;
// }

// // Calculate function (callback)
// function calculate(operation, a, b) {
//     let result = operation(a, b);
//     console.log("Result:", result);
// }

// // Function Calls
// calculate(add1, 10, 5);
// calculate(subtract1, 20, 10);

// // Task 13

// function total(a) {
//     return function(b) {
//         return function(c) {
//             return a + b + c;
//         };
//     };
// }
// console.log("Result::",total(5)(10)(15));

// // Task 14

// let team = {
//     name: "Code Masters",
//     members: 5,
//     project: "JS Challenge",
//     department: "Development"
// };

// // Print team details using for...in
// console.log(" TEAM DETAILS ");
// for (let key in team) {
//     console.log(`${key} : ${team[key]}`);
// }

// function add2(a, b) {
//     return a + b;
// }

// //  Arrow Function → Subtract

// const subtract2 = (a, b) => a - b;

//  // Callback → Score Calculation


// function calculate(operation, a, b) {
//     return operation(a, b);
// }
// let score1 = calculate(add, 50, 30);
// let score2 = calculate(subtract, 100, 20);

// console.log("Score 1:", score1);
// console.log("Score 2:", score2);

// //  Default Parameter

// function registerTeam(teamName, role = "Developer") {
//     console.log(`Registered Team: ${teamName}`);
//     console.log(`Role: ${role}`);
// }

// registerTeam("Code Masters");
// registerTeam("Debuggers", "Tester");

// //  Currying → Bonus Calculation

// function bonus(a) {
//     return function(b) {
//         return function(c) {
//             return a + b + c;
//         };
//     };
// }

// let totalBonus = bonus(10)(20)(30);
// console.log("Total Bonus:", totalBonus);

// //  Generator → Rewards

// function* reward() {
//     yield "Level 1 Completed";
//     yield "Level 2 Completed";
//     yield "Level 3 Completed";
//     yield "Team Winner";
// }

// console.log("---- REWARDS ----");

// for (let r of reward()) {
//     console.log(r);
// }


















