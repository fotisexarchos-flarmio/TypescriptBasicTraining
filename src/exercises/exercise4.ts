// Create a function that takes the name of a fruit as an argument and returns the price of that fruit
// from the `prices` object.

const prices = {
  apple: 0.25,
  banana: 0.3,
  cherry: 0.4,
  lime: 0.15
};

export const exercise4 = (fruit: keyof typeof prices): number => {
  return prices[fruit];
};
