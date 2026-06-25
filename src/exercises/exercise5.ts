// Create a function that takes a key as an argument and returns an array with the values of every object in
// the people array. Also create the array type.
// Example: exercise5('age') => [24, 22, 25]

interface Person {
  name: string;
  age: number;
  position: string;
  lastName?: string;
  gender?: string;
}

const people: Person[] = [
  {
    name: "Tasos",
    age: 24,
    gender: "male",
    position: "developer"
  },
  {
    name: "Stefanos",
    lastName: "Michelakis",
    age: 22,
    position: "developer"
  },
  {
    name: "Andriana",
    age: 25,
    gender: "female",
    position: "buisness"
  }
];

export const exercise5 = (key: keyof Person): any[] => {
  return people.map((p) => p[key]);
};
