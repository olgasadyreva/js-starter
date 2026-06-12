"use sctrict";

const title = document.getElementsByTagName('h1')[0];

const handlerBtns = document.getElementsByClassName('handler_btn');

const btnAdd = document.querySelector('.screen-btn');

const otherItemsPercent = document.querySelectorAll('.other-items.percent');
const otherItemsNumber = document.querySelectorAll('.other-items.number');

const inputTypeRange = document.querySelector('.rollback input[type="range"]');

const spanRangeValue = document.querySelector('.rollback span.range-value');

const totalInputs = document.getElementsByClassName('total-input');
// console.log(totalInputs);

[...totalInputs].forEach(input => {
	console.log(input);
});

let screens = document.querySelectorAll('.screen');

const appData = {
  title: "",
  screens: [],
  screenPrice: 0,
  adaptive: true,
  services: {},
  fullPrice: 0,
  allServicePrices: 0,
  servicePercentPrice: 0,
  roolback: 10,
  start: function () {
    appData.asking();
    appData.addPrices();
    appData.getFullPrice();
    appData.getServicePercentPrices();
    appData.logger();
  },
  asking: function () {
    do {
      appData.title = prompt("Как называется ваш проект?");
    } while (!appData.isValidString(appData.title));

    for (let i = 0; i < 2; i++) {
      let price = 0;
      let name = "";
      do {
        name = prompt("Какие типы экранов нужно разработать?");
      } while (!appData.isValidString(name));

      do {
        price = prompt("Сколько будет стоить данная работа?");
      } while (!appData.isNumber(price));

      appData.screens.push({ id: i, name: name, price: price });
    }

    for (let i = 0; i < 2; i++) {
      let servicePrice = 0;
      let name = "";
      do {
        name = prompt("Какой дополнительный тип услуги нужен?");
      } while (!appData.isValidString(name));

      do {
        servicePrice = prompt("Сколько это будет стоить?");
      } while (!appData.isNumber(servicePrice));

      appData.services[name] = +servicePrice;
    }

    appData.adaptive = confirm("Нужен ли адаптив на сайте?");
  },
  addPrices: function () {
    for (let screen of appData.screens) {
      appData.screenPrice += +screen.price;
    }

    for (let key in appData.services) {
      appData.allServicePrices += appData.services[key];
    }
  },
  isNumber: function (num) {
    return !isNaN(parseFloat(num)) && isFinite(num);
  },
  isValidString: function (value) {
    const str = String(value);
    return /[A-Za-zА-Яа-я]/.test(str) && /^[A-Za-zА-Яа-я0-9\s]+$/.test(str);
  },
  getRollbackMessage: function (price) {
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
  },

  getFullPrice: function () {
    appData.fullPrice = +appData.screenPrice + appData.allServicePrices;
  },
  getTitle: function () {
    return appData.title
      .trim()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  },

  getServicePercentPrices: function () {
    appData.servicePercentPrice = Math.ceil(
      appData.fullPrice - appData.fullPrice * (appData.roolback / 100),
    );
  },
  logger: function () {
    console.log(appData.fullPrice);
    console.log(appData.servicePercentPrice);
    console.log(appData.screens);
  },
};

// appData.start();

console.log(title);
console.log(handlerBtns);
console.log(btnAdd);
console.log(otherItemsPercent);
console.log(otherItemsNumber);
console.log(inputTypeRange);
console.log(spanRangeValue);
console.log(screens);
