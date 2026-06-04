const title = "js-starter";
const screens = "Простые, Сложные, Интерактивные";
const screenPrice = 2000;
let roolback = 80;
let fullPrice = 10000;
let adaptive = true;

console.log(typeof title);
console.log(typeof fullPrice);
console.log(typeof adaptive);

console.log(screens.length);

console.log(`Стоимость верстки экранов ${screenPrice} рублей/ долларов/гривен/юани`);

console.log(`Стоимость разработки сайта ${fullPrice} рублей/ долларов/гривен/юани`);

console.log(screens.toLowerCase().split(", "));

console.log(`Процент отката посреднику за работу ${fullPrice * (roolback/100)} рублей/ долларов/гривен/юани`);


