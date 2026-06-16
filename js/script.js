"use sctrict";

const title = document.getElementsByTagName('h1')[0];

const handlerBtns = document.getElementsByClassName('handler_btn');

const btnAdd = document.querySelector('.screen-btn');

const mainControls = document.querySelector('.main-controls');

const startBtn = document.getElementById('start');

const buttonPlus = document.querySelector('.screen-btn');

const otherItemsPercent = document.querySelectorAll('.other-items.percent');
const otherItemsNumber = document.querySelectorAll('.other-items.number');

const inputTypeRange = document.querySelector('.rollback input[type="range"]');

const spanRangeValue = document.querySelector('.rollback span.range-value');

const totalInputs = document.getElementsByClassName('total-input');
const total = document.getElementsByClassName('total-input')[0];
const totalCount = document.getElementsByClassName('total-input')[1];
const totalCountOther = document.getElementsByClassName('total-input')[2];
const fullTotalCount = document.getElementsByClassName('total-input')[3];
const totalCountRollback = document.getElementsByClassName('total-input')[4];
// console.log(totalInputs);

[...totalInputs].forEach(input => {
  console.log(input);
});

let screens = document.querySelectorAll('.screen');

const appData = {
  title: "",
  screens: [],
  screenPrice: 0,
  totalCountScreens: 0,
  adaptive: true,
	rollback: 10,
	servicePricesPercent: 0,
	servicePricesNumber: 0,
	fullPrice: 0,
	servicePercentPrice: 0,
  servicesPercent: {},
	servicesNumber: {},
	init: function () {
		appData.addTitle();

		startBtn.addEventListener('click', appData.start);
		buttonPlus.addEventListener('click', appData.addScreenBlock);
		mainControls.addEventListener('change', appData.checkInputs);
		mainControls.addEventListener('input', appData.checkInputs);
		inputTypeRange.addEventListener('input', function() {
			spanRangeValue.textContent = inputTypeRange.value + '%';
			appData.rollback = inputTypeRange.value;
		});
	},
	checkInputs: function() {
		screens = document.querySelectorAll('.screen');
		let allValid = true;
		screens.forEach(screen => {
			const select = screen.querySelector('select');
			const input = screen.querySelector('input');
			if (select.value === '' || input.value.trim() === '' || isNaN(input.value) || +input.value <= 0) {
				allValid = false;
			}
		});
		startBtn.disabled = !allValid;
	},
	addTitle: function () {
		document.title = title.textContent;
	},
  start: function () {
		appData.screens = [];
		appData.addScreens();
		appData.addServices();
    appData.addPrices();
		console.log(appData);
    
    // appData.logger();

		appData.showResult();
  },
	showResult: function () {
		total.value = appData.screenPrice;
		totalCount.value = appData.totalCountScreens;
		totalCountOther.value = appData.servicePricesPercent + appData.servicePricesNumber;
		fullTotalCount.value = appData.fullPrice;
		totalCountRollback.value = appData.servicePercentPrice;

	},
	addScreens: function () {
		screens = document.querySelectorAll('.screen');

		screens.forEach(function(screen, index) {
			const select = screen.querySelector('select');
			const input = screen.querySelector('input');
			const selectName = select.options[select.selectedIndex].textContent;

			appData.screens.push({
				id: index,
				name: selectName,
				price: +select.value * +input.value,
				count: +input.value
			});
		})

	},
	addServices: function () {
		otherItemsPercent.forEach(function(item) {
			const check = item.querySelector('input[type=checkbox]');
			const label = item.querySelector('label');
			const input = item.querySelector('input[type=text]');

			if (check.checked) {
				appData.servicesPercent[label.textContent] = +input.value;
			}
		});

		otherItemsNumber.forEach(function(item) {
			const check = item.querySelector('input[type=checkbox]');
			const label = item.querySelector('label');
			const input = item.querySelector('input[type=text]');

			if (check.checked) {
				appData.servicesNumber[label.textContent] = +input.value;
			}
		});


	},
	addScreenBlock: function () {
		const clonScreen =screens[0].cloneNode(true);
		screens[screens.length - 1].after(clonScreen);
		appData.checkInputs();
	},
  addPrices: function () {
		appData.screenPrice = 0;
		appData.totalCountScreens = 0;
		appData.servicePricesNumber = 0;
		appData.servicePricesPercent = 0;

		for (let screen of appData.screens) {
      appData.screenPrice += +screen.price;
			appData.totalCountScreens += +screen.count;
    }

    for (let key in appData.servicesNumber) {
      appData.servicePricesNumber += appData.servicesNumber[key];
    }

		for (let key in appData.servicesPercent) {
      appData.servicePricesPercent += appData.screenPrice * (appData.servicesPercent[key] / 100);
    }

		appData.fullPrice = +appData.screenPrice + appData.servicePricesNumber + appData.servicePricesPercent;

		appData.servicePercentPrice = Math.ceil(
      appData.fullPrice - appData.fullPrice * (appData.rollback / 100),
    );
  },
  isValidString: function (value) {
    const str = String(value);
    return /[A-Za-zА-Яа-я]/.test(str) && /^[A-Za-zА-Яа-я0-9\s]+$/.test(str);
  },
  logger: function () {
    console.log(appData.fullPrice);
    console.log(appData.servicePercentPrice);
    console.log(appData.screens);
  },
};

appData.init();

