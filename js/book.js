"use sctrict";

const body = document.querySelector('body');
const container = document.querySelectorAll('.books');
const books = document.querySelectorAll('.book');
const adv = document.querySelector('.adv');

const book2ListItems = books[0].querySelectorAll('li');
const book5ListItems = books[5].querySelectorAll('li');
const book6ListItems = books[2].querySelectorAll('li');

//1. Восстановить порядок книг.
books[0].before(books[1]);
books[3].before(books[4]);
books[5].after(books[2]);

//2. Заменить картинку заднего фона на другую из папки image
body.style.backgroundImage = "url('./image/you-dont-know-js.jpg')";

//3. Исправить заголовок в книге 3( Получится - "Книга 3. this и Прототипы Объектов")
books[4].querySelector('h2 > a').innerHTML = "Книга 3. this и <strong>Прототипы</strong> Объектов";

//4. Удалить рекламу со страницы
adv.remove();

//5. Восстановить порядок глав во второй и пятой книге
book2ListItems[10].insertAdjacentElement('beforebegin', book2ListItems[2]);
book2ListItems[6].insertAdjacentElement('afterend', book2ListItems[8]);
book2ListItems[8].insertAdjacentElement('afterend', book2ListItems[4]);
book2ListItems[4].insertAdjacentElement('afterend', book2ListItems[5]);

book5ListItems[1].insertAdjacentElement('afterend', book5ListItems[9]);
book5ListItems[4].insertAdjacentElement('afterend', book5ListItems[2]);
book5ListItems[8].insertAdjacentElement('beforebegin', book5ListItems[5]);

//6. в шестой книге добавить главу “Глава 8: За пределами ES6” и поставить её в правильное место
book6ListItems[9].insertAdjacentHTML('beforebegin', '<li>Глава 8: За пределами ES6</li>');
