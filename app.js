// remove duplicates
const numbers = [1, 2, 2, 3, 4, 4, 5];
const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);
console.log(numbers);

// check if item exists
const users = ["alice", "bob", "charlie"]
const allowedUsers = new Set(users);
console.log(allowedUsers.has("bob")); // true

// add and remove items

const tags =["js", "css"]
console.log(tags);

const newTags = new Set(tags);
console.log(newTags);

newTags.add("html");
console.log(newTags);

newTags.add("js");
console.log(newTags);

newTags.delete("css");
console.log(newTags);
console.log(tags.length);
console.log(newTags.size);

// same items
const arrayA =[1,2,3,4,5,6,7];
const arrayB =[1,3,5,7,9,0];

const setA = new Set(arrayA);
const setB = new Set(arrayB);

const common = setA.intersection(setB);
console.log(common);
// different item in each set
const difA = setA.difference(setB);
console.log(difA)

const difB = setB.difference(setA);
console.log(difB)