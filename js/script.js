"use sctrict";

const title = document.getElementsByTagName("h1")[0];

const handlerBtns = document.getElementsByClassName("handler_btn");

const btnAdd = document.querySelector(".screen-btn");

const mainControls = document.querySelector(".main-controls");

const startBtn = document.getElementById("start");

const resetBtn = document.getElementById("reset");

const buttonPlus = document.querySelector(".screen-btn");

const otherItemsPercent = document.querySelectorAll(".other-items.percent");
const otherItemsNumber = document.querySelectorAll(".other-items.number");

const inputTypeRange = document.querySelector('.rollback input[type="range"]');

const spanRangeValue = document.querySelector(".rollback span.range-value");

const totalInputs = document.getElementsByClassName("total-input");
const total = document.getElementsByClassName("total-input")[0];
const totalCount = document.getElementsByClassName("total-input")[1];
const totalCountOther = document.getElementsByClassName("total-input")[2];
const fullTotalCount = document.getElementsByClassName("total-input")[3];
const totalCountRollback = document.getElementsByClassName("total-input")[4];

[...totalInputs].forEach((input) => {
  console.log(input);
});

let screens = document.querySelectorAll(".screen");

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
    this.addTitle();

    startBtn.addEventListener("click", this.start.bind(this));
    resetBtn.addEventListener("click", this.reset.bind(this));
    buttonPlus.addEventListener("click", this.addScreenBlock.bind(this));
    mainControls.addEventListener("change", this.checkInputs.bind(this));
    mainControls.addEventListener("input", this.checkInputs.bind(this));
    inputTypeRange.addEventListener("input", () => {
      spanRangeValue.textContent = inputTypeRange.value + "%";
      this.rollback = inputTypeRange.value;
    });
  },
  lockFields: function () {
    const allInputs = document.querySelectorAll('.screen input[type="text"]');
    const allSelects = document.querySelectorAll(".screen select");
    const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');

    allInputs.forEach((input) => {
      input.disabled = true;
    });

    allSelects.forEach((select) => {
      select.disabled = true;
    });

    allCheckboxes.forEach((checkbox) => {
      checkbox.disabled = true;
    });

    inputTypeRange.disabled = true;

    btnAdd.disabled = true;
  },
  unlockFields: function () {
    const allInputs = document.querySelectorAll('.screen input[type="text"]');
    const allSelects = document.querySelectorAll(".screen select");
    const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');

    allInputs.forEach((input) => {
      input.disabled = false;
    });

    allSelects.forEach((select) => {
      select.disabled = false;
      select.selectedIndex = 0;
    });

    allCheckboxes.forEach((checkbox) => {
      checkbox.disabled = false;
      checkbox.checked = false;
    });

    inputTypeRange.disabled = false;
    inputTypeRange.value = 0;
    spanRangeValue.textContent = "0%";
    this.rollback = 0;

    btnAdd.disabled = false;
  },
  checkInputs: function () {
    if (startBtn.style.display !== "none") {
      screens = document.querySelectorAll(".screen");
      let allValid = true;
      screens.forEach((screen) => {
        const select = screen.querySelector("select");
        const input = screen.querySelector("input");
        if (
          select.value === "" ||
          input.value.trim() === "" ||
          isNaN(input.value) ||
          +input.value <= 0
        ) {
          allValid = false;
        }
      });
      startBtn.disabled = !allValid;
    }
  },
  addTitle: function () {
    document.title = title.textContent;
  },
  start: function () {
    this.screens = [];
    this.addScreens();
    this.addServices();
    this.addPrices();
    console.log(this);

    // appData.logger();

    this.showResult();
    this.lockFields();

    startBtn.style.display = "none";
    resetBtn.style.display = "block";
  },
  reset: function () {
    total.value = "";
    totalCount.value = "";
    totalCountOther.value = "";
    fullTotalCount.value = "";
    totalCountRollback.value = "";

    this.unlockFields();

    startBtn.style.display = "block";
    startBtn.disabled = true;

    resetBtn.style.display = "none";

    const screens = document.querySelectorAll(".screen");
    if (screens.length > 1) {
      for (let i = screens.length - 1; i > 0; i--) {
        screens[i].remove();
      }
    }

    screens = document.querySelectorAll(".screen");

    this.screens = [];
    this.screenPrice = 0;
    this.totalCountScreens = 0;
    this.servicePricesNumber = 0;
    this.servicePricesPercent = 0;
    this.fullPrice = 0;
    this.servicePercentPrice = 0;
    this.servicesPercent = {};
    this.servicesNumber = {};

    this.checkInputs();
  },
  showResult: function () {
    total.value = this.screenPrice;
    totalCount.value = this.totalCountScreens;
    totalCountOther.value =
      this.servicePricesPercent + this.servicePricesNumber;
    fullTotalCount.value = this.fullPrice;
    totalCountRollback.value = this.servicePercentPrice;
  },
  addScreens: function () {
    screens = document.querySelectorAll(".screen");

    screens.forEach((screen, index) => {
      const select = screen.querySelector("select");
      const input = screen.querySelector("input");
      const selectName = select.options[select.selectedIndex].textContent;

      this.screens.push({
        id: index,
        name: selectName,
        price: +select.value * +input.value,
        count: +input.value,
      });
    });
  },
  addServices: function () {
    otherItemsPercent.forEach((item) => {
      const check = item.querySelector("input[type=checkbox]");
      const label = item.querySelector("label");
      const input = item.querySelector("input[type=text]");

      if (check.checked) {
        this.servicesPercent[label.textContent] = +input.value;
      }
    });

    otherItemsNumber.forEach((item) => {
      const check = item.querySelector("input[type=checkbox]");
      const label = item.querySelector("label");
      const input = item.querySelector("input[type=text]");

      if (check.checked) {
        this.servicesNumber[label.textContent] = +input.value;
      }
    });
  },
  addScreenBlock: function () {
    const clonScreen = screens[0].cloneNode(true);
    screens[screens.length - 1].after(clonScreen);
    this.checkInputs();
  },
  addPrices: function () {
    this.screenPrice = 0;
    this.totalCountScreens = 0;
    this.servicePricesNumber = 0;
    this.servicePricesPercent = 0;

    for (let screen of this.screens) {
      this.screenPrice += +screen.price;
      this.totalCountScreens += +screen.count;
    }

    for (let key in this.servicesNumber) {
      this.servicePricesNumber += this.servicesNumber[key];
    }

    for (let key in this.servicesPercent) {
      this.servicePricesPercent +=
        this.screenPrice * (this.servicesPercent[key] / 100);
    }

    this.fullPrice =
      +this.screenPrice + this.servicePricesNumber + this.servicePricesPercent;

    this.servicePercentPrice = Math.ceil(
      this.fullPrice - this.fullPrice * (this.rollback / 100),
    );
  },
  isValidString: function (value) {
    const str = String(value);
    return /[A-Za-zА-Яа-я]/.test(str) && /^[A-Za-zА-Яа-я0-9\s]+$/.test(str);
  },
  logger: function () {
    console.log(this.fullPrice);
    console.log(this.servicePercentPrice);
    console.log(this.screens);
  },
};

appData.init();
