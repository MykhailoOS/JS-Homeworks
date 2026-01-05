// Якщо змінна більше нуля - виведіть true, менше - false

// let test = 1;
// let test = 0;
// let test = -3;
// if (test > 0) {
//     console.log(true);
// }else {
//     console.log(false);
// }

// Якщо змінна ="test" - виведіть true,
//Перевірте це на варіантах 'test', "qwerty", true

// let test = "true";
// if (test === "test") {
//     console.log(true);
// }else {
//     console.log(false);
// }

// Якщо змінна більше 10 - відніміть 5,
//менше - додайте 5, результат виведіть в консоль //Перевірте це на варіантах 1, 10, 13.

// let test = 1;
// if (test > 10) {
//     test -= 5;
//     console.log(test);
// } else {
//     test += 5;
//     console.log(test);
// }


//Зробіть сервіс який отримує число від 1 до 12 // виведіть місяць який дорівнює числу

// let test = 1;
//
// switch (test) {
//     case 1:
//         console.log("Січень");
//         break;
//     case 2:
//         console.log("Лютий");
//         break;
//     case 3:
//         console.log("Березень");
//         break;
//     case 4:
//         console.log("Квітень");
//         break;
//     case 5:
//         console.log("Травень");
//         break;
//     case 6:
//         console.log("Червень");
//         break;
//     case 7:
//         console.log("Липень");
//         break;
//     case 8:
//         console.log("Серпень");
//         break;
//     case 9:
//         console.log("Вересень");
//         break;
//     case 10:
//         console.log("Жовтень");
//         break;
//     case 11:
//         console.log("Листопад");
//         break;
//     case 12:
//         console.log("Грудень");
//         break;
// }

// Зробіть сервіс який отримує тризначне число. Поверніть користувачу сумму цих чисел

// let number = 200;
//
// if (number < 100 || number > 999) {
//     alert(null);
// }
//
// const hundreds = Math.floor(number / 100);
// const tens = Math.floor((number % 100) / 10);
// const units = number % 10;
//
// let res = hundreds + tens + units;
//
// console.log(res);