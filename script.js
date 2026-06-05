"use sctrict";

const title = prompt("Как называется ваш проект?");
const screens = prompt("Какие типы экранов нужно разработать?");
const screenPrice = +prompt("Сколько будет стоить данная работа?");
const adaptive = prompt("Нужен ли адаптив на сайте?");

const service1 = prompt("Какой дополнительный тип услуги нужен?");
const servicePrice1 = +prompt("Сколько это будет стоить?");

const service2 = prompt("Какой еще дополнительный тип услуги нужен?");
const servicePrice2 = +prompt("Сколько это будет стоить?");

let fullPrice = screenPrice + servicePrice1 + servicePrice2;
let roolback = 10;

let servicePercentPrice = Math.ceil(fullPrice - fullPrice * (roolback/100));

console.log("Результаты опроса:");

console.log(`Стоимость верстки экранов ${screenPrice} рублей/ долларов/гривен/юани`);

console.log(`Стоимость разработки сайта ${fullPrice} рублей/ долларов/гривен/юани`);

console.log(screens.toLowerCase().split(", "));

console.log(`Процент отката посреднику за работу ${fullPrice * (roolback/100)} рублей/ долларов/гривен/юани`);

console.log(`Итоговая стоимость ${servicePercentPrice} рублей/ долларов/гривен/юани`);

switch (true) {
	case fullPrice >= 30000:
		console.log("Даем скидку в 10%");
		break;
	case fullPrice >= 15000 && fullPrice < 30000:
		console.log("Даем скидку в 5%");
		break;
	case fullPrice >= 0 && fullPrice < 15000:
		console.log("Скидка не предусмотрена");
		break;
	case fullPrice < 0:
		console.log("Что то пошло не так");
}


