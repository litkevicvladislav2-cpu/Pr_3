//  Завдання 3
let max = -Infinity;
let min = Infinity;
let count = Number(prompt("Скільки чисел ви хочете ввести?"));
let sumInput = 0;

for (let i = 0; i < count; i++) {
    let number = Number(prompt(`Введіть число ${i + 1}:`));

    sumInput += number;

    if (number > max) max = number;
    if (number < min) min = number;
}

console.log(`Максимальне число: ${max}`);
console.log(`Мінімальне число: ${min}`);
console.log(`Всього введено чисел: ${count}`);
console.log(`Середнє значення: ${sumInput / count}`);

// Завдання 4
let size = Number(prompt("Розмір таблиці множення:"));

// Заголовок
let header = "\t";
for (let i = 1; i <= size; i++) {
    header += i + "\t";
}
console.log(header);

// Таблиця
for (let i = 1; i <= size; i++) {
    let row = i + "|\t"; // 🔹 заголовок рядка

    for (let j = 1; j <= size; j++) {
        row += (i * j) + "\t";
    }

    console.log(row);
}

console.log("\n--- Таблиця тільки парних чисел ---");

for (let i = 2; i <= size * 2; i += 2) {
    let row = i + "|\t";
    for (let j = 2; j <= size * 2; j += 2) {
        row += (i * j) + "\t";
    }
    console.log(row);
}

// Завдання 5
let number = Number(prompt("Введіть число для обчислення факторіалу:"));

if (number < 0) {
    console.log("Факторіал не існує для від'ємних чисел.");
} else if (number > 170) {  
    // 170! — максимум для JS без Infinity
    console.log("Число занадто велике! Введіть число ≤ 170.");
} else {

    // 🔹 Виведення етапів
    let factorial = 1;
    for (let i = 1; i <= number; i++) {
        factorial *= i;
        console.log(`Крок ${i}: поточне значення = ${factorial}`);
    }

    console.log(`${number}! = ${factorial}`);
}

// Завдання 6
// Режими складності
let mode = prompt("Оберіть режим: легкий / середній / важкий").toLowerCase();

let maxNumber;

if (mode === "легкий") maxNumber = 50;
else if (mode === "середній") maxNumber = 100;
else maxNumber = 200;

let secret = Math.floor(Math.random() * maxNumber) + 1;
let attempts = 0;
let maxAttempts = 10;

console.log(`Я загадав число 1–${maxNumber}. У вас ${maxAttempts} спроб!`);

let guess;

do {
    guess = Number(prompt("Ваш варіант:"));
    attempts++;

    let diff = Math.abs(secret - guess);

    if (guess === secret) break;

    if (diff > 50) console.log("Холодно ❄️");
    else if (diff > 20) console.log("Тепло 🌤️");
    else console.log("Гаряче 🔥");

    if (guess < secret) console.log("Замало!");
    else console.log("Забагато!");

    if (attempts >= maxAttempts) {
        console.log("Спроби закінчилися! Ви програли.");
        console.log(`Загадане число було: ${secret}`);
        break;
    }

} while (guess !== secret);

if (guess === secret) {
    console.log(`Вітаю! Ви вгадали за ${attempts} спроб!`);
}
