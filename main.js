// Задача 1
const date = new Date();

const day = String(date.getDate()).padStart(2, "0");
const month = String(date.getMonth() + 1).padStart(2, "0");
const year = date.getFullYear();

const hours = String(date.getHours()).padStart(2, "0");
const minutes = String(date.getMinutes()).padStart(2, "0");

console.log(`${day}.${month}.${year} | ${hours}:${minutes}`);


// Задача 2
const email = "example@gmail.com";

console.log(
    email.includes("@") &&
    email.indexOf("@") > 0 &&
    !email.endsWith(".")
);


// Задача 3
const text1 = "Central Intelligence Agency";

const abbreviation = text1
    .split(" ")
    .map(word => word[0].toUpperCase())
    .join("");

console.log(abbreviation);


// Задача 4
const badWords = ["bad", "wrong"];
const text2 = "This is a BAD example";

const hasBadWord = badWords.some(word =>
    text2.toLowerCase().includes(word.toLowerCase())
);

console.log(hasBadWord);


// Задача 5
const fruits = "яблоко , банан,апельсин , киви";

const fruitArray = fruits
    .split(",")
    .map(item => item.trim());

console.log(fruitArray);


// Задача 6
const file = "cat.jpg";

const newFile = file.replace(/\.[^.]+$/, ".webp");

console.log(newFile);


// Задача 7
const text3 = "Hello World";

const vowels = text3.match(/[aeiou]/gi);

console.log(vowels ? vowels.length : 0);