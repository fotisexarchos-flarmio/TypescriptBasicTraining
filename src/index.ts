import { exercise1 } from "./exercises/exercise1";
import { exercise2 } from "./exercises/exercise2";
import { exercise3 } from "./exercises/exercise3";
import { exercise4 } from "./exercises/exercise4";
import { exercise5 } from "./exercises/exercise5";
import { exercise6 } from "./exercises/exercise6";
import {
  getAdultsObject,
  getMalesFullName,
  getUsersById,
  getUsersByName,
} from "./exercises/exercise7";

// Call the exercises in their respective sections
// ---------------------- Exercise 1 ----------------------
console.log(exercise1(20, "Kapoios", "Papadakis"));
// ---------------------- Exercise 2 ----------------------
console.log(exercise2("apple", ["apple", "apple", "pear", "banana"]));
// ---------------------- Exercise 3 ----------------------
console.log(exercise3("red"));
// ---------------------- Exercise 4 ----------------------
console.log(exercise4("apple"));
// ---------------------- Exercise 5 ----------------------
console.log(exercise5("name"));
// ---------------------- Exercise 6 ----------------------
console.log(exercise6(1000, { name: "Tasos", age: 24, position: "developer" }));
// ---------------------- Exercise 7 ----------------------
console.log(getAdultsObject());
