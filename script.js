"use sctrict";

let title;
let screens;
let screenPrice
let adaptive;

let service1;
let service2;

let fullPrice = 0;
let allServicePrices = 0;
let servicePercentPrice = 0;

let roolback = 10;

const isNumber = function (num) {
	return !isNaN(parseFloat(num)) && isFinite(num);
};

const asking = function () {
	title = prompt("Как называется ваш проект?", "Калькулятор верстки");
	screens = prompt("Какие типы экранов нужно разработать?", "Простые, Сложные, Интерактивные");

	do {
		screenPrice = prompt("Сколько будет стоить данная работа?");
	} while (!isNumber(screenPrice));

	adaptive = !!prompt("Нужен ли адаптив на сайте?");
}

const showTypeOf = function (variable) {
  console.log(variable, typeof variable);
};

const getRollbackMessage = function (price) {
  switch (true) {
    case price >= 30000:
      return "Даем скидку в 10%";
      break;
    case price >= 15000 && price < 30000:
      return "Даем скидку в 5%";
      break;
    case price >= 0 && price < 15000:
      return "Скидка не предусмотрена";
      break;
    case price < 0:
      return "Что то пошло не так";
  }
};

const getAllServicePrices = function () {
	let sum = 0;

	for (let i = 0; i < 2; i++) {
		let servicePrice;

		if (i === 0) {
			service1 = prompt("Какой дополнительный тип услуги нужен?");
		} else if (i === 1) {
			service2 = prompt("Какой дополнительный тип услуги нужен?");
		}

		do {
			servicePrice = prompt("Сколько это будет стоить?");
		} while (!isNumber(servicePrice));

		sum += +servicePrice;
	}

	return sum;
};

function getFullPrice() {
  return +screenPrice + allServicePrices;
}

function getTitle(title) {
	return title
    .trim()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  	.join(' ');
}

function getServicePercentPrices() {
  return Math.ceil(fullPrice - fullPrice * (roolback / 100));
}

asking();

allServicePrices = getAllServicePrices();
fullPrice = getFullPrice();
servicePercentPrice = getServicePercentPrices();

showTypeOf(title);
showTypeOf(screenPrice);
showTypeOf(adaptive);
showTypeOf(allServicePrices);
showTypeOf(fullPrice);
showTypeOf(servicePercentPrice);

console.log("allServicePrices", allServicePrices);

console.log(getTitle(title));
console.log(screens.toLowerCase().split(", "));
console.log(getRollbackMessage(fullPrice));
console.log(
  `Итоговая стоимость ${servicePercentPrice} рублей/ долларов/гривен/юани`,
);
