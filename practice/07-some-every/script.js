// Task 7: someEvery (Medium)
// Answer two questions about the users.
//
// - Log true or false: is there at least one user under 18? Use some.
// - Log true or false: do all users live in Muscat? Use every.
//
// Expected result:
// true
// false

const users = [
  { name: "Aisha", age: 25, city: "Muscat" },
  { name: "Omar", age: 17, city: "Sohar" },
  { name: "Sara", age: 31, city: "Muscat" },
  { name: "Ali", age: 27, city: "Salalah" },
];

// your code
const userAgeUnder = users.some((u => u.age < 18 ));
console.log(userAgeUnder);
console.log(users.every((u => u.city === 'Muscat')));

// console.log(users.every(({age}) => age > 18 ));
