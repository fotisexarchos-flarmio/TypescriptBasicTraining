// Create the type for the array of objects below

interface User {
  id: number;
  name: string;
  surname: string;
  age: number;
  sex: "M" | "F";
}

const users: User[] = [
  {
    id: 13443,
    name: "John",
    surname: "Volter",
    age: 3,
    sex: "M",
  },
  {
    id: 25466,
    name: "Mary",
    surname: "Wild",
    age: 18,
    sex: "F",
  },
  {
    id: 21121,
    name: "John",
    surname: "Porter",
    age: 28,
    sex: "M",
  },
];

export const getUsersById = (id: number): User | undefined => {
  return users.find((u) => u.id === id);
};

export const getUsersByName = (name: string): User[] => {
  return users.filter((u) => u.name === name);
};

export const getMalesFullName = (): { id: number; fullName: string }[] => {
  return users
    .filter((u) => u.sex === "M")
    .map((u) => ({ id: u.id, fullName: `${u.name} ${u.surname}` }));
};

export const getAdultsObject = (): any => {
  return users.reduce((acc, u) => {
    if (u.age >= 18) {
      acc[u.id] = {
        name: u.name,
        surname: u.surname,
        age: u.age,
      };
    }
    return acc;
  }, {} as Record<number, { name: string; surname: string; age: number }>);
};
