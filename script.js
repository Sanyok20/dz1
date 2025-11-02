let age = +prompt("Введіть свій вік : ");
if (age < 0) {
    alert("Ви некоректно вказали свій вік");
}
else if (age >= 0 && age <= 12) {
    alert("Ви дитина");
}
else if (age > 12 && age < 18) {
    alert("Ви підліток");
}
else if (age >= 18 && age < 60) {
    alert("Ви дорослий");
}
else {
    alert("Ви пенсіонер");
}
/*-----------------------------------------*/
let num = prompt("Введіть число від 0 до 9");
switch (num) {
    case "1":
        alert("!");
        break;
    case "2":
        alert("@");
        break;
    case "3":
        alert("#");
        break;
    case "4":
        alert("$");
        break;
    case "5":
        alert("%");
        break;
    case "6":
        alert("^");
        break;
    case "7":
        alert("&");
        break;
    case "8":
        alert("*");
        break;
    case "9":
        alert("(");
        break;
    case "0":
        alert(")");
        break;
    default:
        alert("Некоректне введення");
}
/*------------------------------------------*/
let number = +prompt("Введіть тризначне число");
let firstDigit = Math.floor(number / 100);
let secondDigit = Math.floor(number / 10) % 10;
let thirdDigit = number % 10;
firstDigit == secondDigit || secondDigit == thirdDigit || firstDigit == thirdDigit ? alert("У числі є однакові цифри") : alert("У числі немає однакових цифр");
/*-----------------------------------------------------------------------------------------------------------------------------------------------------------*/
let year = +prompt("Введіть рік для перевірки");
(year % 400 == 0) || (year % 4 == 0 && year % 100 != 0) ? alert("Рік є високосним") : alert("Невисокосний рік");
/*------------------------------------------------------------------------------------------------------------*/
let n = +prompt("Введіть п'ятирозрядне число");
let reversedNum = n.toString().split("").reverse().join("");
n == reversedNum ? alert("Число є паліндромом") : alert("Число не є паліндромом");
/*-----------------------------------------------------------------------------*/
let usd = +prompt("Введіть суму в доларах");
let choice = prompt("В яку валюту бажаєте перевести(EUR, UAH, AZN)");
switch (choice) {
    case "EUR":
        alert(`${usd} доларів = ${usd * 0.86} євро`);
        break;
    case "UAH":
        alert(`${usd} доларів = ${usd * 41.95} гривень`);
        break;
    case "AZN":
        alert(`${usd} доларів = ${usd * 1.70} манатів`);
        break;
    default:
        alert("Некоректне введення");
}
/*-----------------------------------------------------------------*/
let purchaseAmount = +prompt("Введіть суму покупки");
let discount = 0;
let finalAmount = 0;
if (purchaseAmount >= 200 && purchaseAmount < 300) {
    discount = 0.03;
    finalAmount = purchaseAmount - (purchaseAmount * discount);
}
else if (purchaseAmount >= 300 && purchaseAmount < 500) {
    discount = 0.05;
    finalAmount = purchaseAmount - (purchaseAmount * discount);
}
else {
    discount = 0.07;
    finalAmount = purchaseAmount - (purchaseAmount * discount);
}
alert(finalAmount);
/*-----------------------------------------------------------*/
let length = +prompt("Введіть довжину кола");
let perimeter = +prompt("Введіть периметр квадрата");
length / 3.14 <= perimeter / 4 ? alert("Коло поміщається") : alert("Коло не поміщається");
/*--------------------------------------------------------------------------------------*/
let score = 0;
let firstQuestion = prompt("Скільки планет є в сонячній системі?\na) 10\nb) 9\nc) 8\n");
switch (firstQuestion) {
    case "a":
        alert("Неправильна відповідь");
        break;
    case "b":
        alert("Неправильна відповідь");
        break;
    case "c":
        alert("Правильна відповідь");
        score += 2;
        break;
}
let secondQuestion = prompt("Коли було засновано Рівне?\na) 1356\nb) 1721\nc) 1283\n");
switch (secondQuestion) {
    case "a":
        alert("Неправильна відповідь");
        break;
    case "b":
        alert("Неправильна відповідь");
        break;
    case "c":
        alert("Правильна відповідь");
        score += 2;
        break;
}
let thirdQuestion = prompt("Скільки є кольорів веселки?\na) 5\nb) 6\nc) 7\n");
switch (thirdQuestion) {
    case "a":
        alert("Неправильна відповідь");
        break;
    case "b":
        alert("Неправильна відповідь");
        break;
    case "c":
        alert("Правильна відповідь");
        score += 2;
        break;
}
alert(`К-сть балів = ${score}`)
/*------------------------------------------------------------------------------------*/
let day = +prompt("Введіть день");
let month = +prompt("Введіть місяць");
let Year = +prompt("Введіть рік");
let days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
if ((Year % 400 == 0) || (Year % 4 == 0 && Year % 100 != 0)) {
    days[1] = 29;
}
day++;
if (day > days[month - 1]) {
    day = 1;
    month++;
    if (month > 12) {
        month = 1;
        Year++;
    }
}
alert(`Наступна дата : ${day}.${month}.${Year}`);
/*----------------------------------------------------------*/
