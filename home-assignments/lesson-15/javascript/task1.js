"use strict";
if (confirm("Почати тестування?")) {
    const section = document.createElement("section");
    section.classList.add("task__result");
    // ===========================================
    // Задача 0,  Дано два об’єкта. Обидва містять масив цілих чисел. При цьому у одному з них є функція знаходження суми, а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням.Використати обидва методи стосовно обидвох об’єктів (використати call, apply)
    console.log("Задача 0");
    console.log("Дано два об’єкта. Обидва містять масив цілих чисел. При цьому у одному з них є функція знаходження суми, а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням.Використати обидва методи стосовно обидвох об’єктів (використати call, apply)");
    const task0 = document.createElement("div");
    task0.classList.add("task__result");
    const h2Task0 = document.createElement("h2");
    h2Task0.classList.add("task__title");
    h2Task0.innerText = "Задача 0";
    const pTask0 = document.createElement("p");
    pTask0.innerText =
        "Результат перевірити в консолі розробника (Developer Tools).";
    task0.appendChild(h2Task0);
    task0.appendChild(pTask0);
    section.appendChild(task0);
    const obj1 = {
        numbers: [200, 500, 60, 40, 200],
        sumNumbers() {
            return this.numbers.reduce((prevSum, number) => prevSum + number);
        },
    };
    console.log(`Масив чисел obj1 - [${obj1.numbers}]`);
    console.log(`Сума чисел obj1 - ${obj1.sumNumbers()}`);
    const obj2 = {
        numbers: [2, 5, 6, 4, 22],
        multiply(minNum, maxNum) {
            return this.numbers
                .filter((num) => num >= minNum && num <= maxNum)
                .reduce((prevMult, num) => prevMult * num, 1);
        },
    };
    console.log(`Масив чисел obj2 - [${obj2.numbers}]`);
    console.log(`Добутк чисел, між заданими мін і макс в obj2- ${obj2.multiply(3, 20)}`);
    console.log("Виклик методу - знаходження суми (sumNumbers()) obj1 для obj2 за допомогою вбудованих методів call() та apply()");
    console.log(`Метод call() - ${obj1.sumNumbers.call(obj2)}`);
    console.log(`Метод apply() - ${obj1.sumNumbers.apply(obj2)}`);
    console.log("Виклик методу - знаходження добутку (multiply(minNum, maxNum)) obj2 для obj1 за допомогою вбудованих методів call() та apply()");
    console.log(`Метод call() - ${obj2.multiply.call(obj1, 30, 200)}`);
    console.log(`Метод apply() - ${obj2.multiply.apply(obj1, [30, 200])}`);
    // =====================================================
    // Задача 1. Створити об’єкт «Тир». У масиві зберігаються 1, якщо у цьому квадраті є заєць і 0 в іншому випадку.
    const task1 = document.createElement("div");
    task1.classList.add("task__result");
    const h2Task1 = document.createElement("h2");
    h2Task1.classList.add("task__title");
    h2Task1.innerText = "Задача 1";
    task1.appendChild(h2Task1);
    // Тир
    class Shooting {
        // Поля(властивості)
        // Масив, у якому зберігається поле з зайцями
        arrGame;
        constructor(addArrGame) {
            this.arrGame = [...addArrGame];
        }
        // Метод пострілу (задається позиція пострілу)
        shootMethod() {
            let index = 0;
            let count = this.arrGame.length;
            alert(`Ігрове поле має ${count} клітинок, в деяких з них знаходиться зайчик, треба спіймати зайчика. Почати гру?`);
            let shoot = parseInt(prompt(`Введіть номер клітинки від 1-${count}`));
            index = shoot - 1;
            if (this.arrGame[index] === 1) {
                alert(`Вітаю! Ви спіймали зайчика.`);
                this.arrGame[index] = 0;
            }
            else
                alert(`Нажаль, зайчика не спіймали!`);
        }
        // Виведення ігрового поля
        addDisplayGame() {
            this.shootMethod();
            let addArrGame = [];
            addArrGame = [...this.arrGame];
            const h3 = document.createElement("h3");
            h3.innerText = "Поле після пострілу";
            task1.appendChild(h3);
            const table = document.createElement("table");
            const tr = document.createElement("tr");
            for (let index = 0; index < addArrGame.length; index++) {
                let td = document.createElement("td");
                td.style.border = "solid 1px  rgb(255, 212, 59)";
                td.style.padding = "5px";
                td.style.textAlign = "center";
                const element = addArrGame[index];
                td.innerText = `${element}`;
                tr.appendChild(td);
            }
            table.appendChild(tr);
            table.style.border = "solid 1px  rgb(255, 212, 59)";
            task1.appendChild(table);
        }
    }
    const game = [0, 1, 0, 0, 1, 1];
    const h3 = document.createElement("h3");
    h3.innerText = "Поле до пострілу";
    task1.appendChild(h3);
    const table = document.createElement("table");
    const tr = document.createElement("tr");
    for (let index = 0; index < game.length; index++) {
        let td = document.createElement("td");
        td.style.border = "solid 1px  rgb(255, 212, 59)";
        td.style.padding = "5px";
        td.style.textAlign = "center";
        const element = game[index];
        td.innerText = `${element}`;
        tr.appendChild(td);
    }
    table.appendChild(tr);
    table.style.border = "solid 1px  rgb(255, 212, 59)";
    task1.appendChild(table);
    const myGame = new Shooting(game);
    myGame.addDisplayGame();
    section.appendChild(task1);
    // ===========================================================
    //   Задача 2. Створити об’єкт «Авто».
    console.log("Задача 2");
    const task2 = document.createElement("div");
    task2.classList.add("task__result");
    const h2Task2 = document.createElement("h2");
    h2Task2.classList.add("task__title");
    h2Task2.innerText = "Задача 2";
    const pTask2 = document.createElement("p");
    pTask2.innerText =
        "Результат перевірити в консолі розробника (Developer Tools).";
    task2.appendChild(h2Task2);
    task2.appendChild(pTask2);
    section.appendChild(task2);
    class Auto {
        // Поля(властивості)
        // Марка
        brand;
        // Розмір бака
        tankCapacity;
        // Кількість наявних літрів
        fuelAmount;
        // Кількість місць
        seatCount;
        // Кількість пасажирів
        passengerCount;
        constructor(addBrand, addTankCapacity, addFuelAmount, addSeatCount, addPassengerCount) {
            this.brand = addBrand;
            this.tankCapacity = addTankCapacity;
            this.fuelAmount = addFuelAmount;
            this.seatCount = addSeatCount;
            this.passengerCount = addPassengerCount;
            if (this.fuelAmount < 0 || this.fuelAmount > this.tankCapacity) {
                throw new Error("Incorrect fuel amount!");
            }
            if (this.passengerCount < 0 || this.passengerCount > this.seatCount) {
                throw new Error("Incorrect number of passenger!");
            }
        }
        // Методи (дії)
        // Заправка на вказану кількість літрів
        refuel(liters) {
            let countLiters = this.tankCapacity - this.fuelAmount;
            if (this.tankCapacity === this.fuelAmount ||
                countLiters < liters ||
                liters <= 0) {
                throw new Error("the number of liters is incorrect!");
            }
            return (this.fuelAmount += liters);
        }
        // Виведення кількості пасажирів
        showPassengers() {
            return this.passengerCount;
        }
        // Додавання пасажирів
        addPassengers(passengerCountToAdd) {
            let availableSeats = this.seatCount - this.passengerCount;
            if (this.seatCount === this.passengerCount ||
                availableSeats < passengerCountToAdd ||
                passengerCountToAdd <= 0) {
                throw new Error("the number of passenger is incorrect!");
            }
            return (this.passengerCount += passengerCountToAdd);
        }
        // Висадка пасажирів
        removePassengers(passengerCountToRemove) {
            if (this.passengerCount < passengerCountToRemove ||
                passengerCountToRemove <= 0) {
                throw new Error("the number of passenger is incorrect!");
            }
            return (this.passengerCount -= passengerCountToRemove);
        }
    }
    const taxi = new Auto("Citroen", 50, 15, 5, 2);
    console.log(`Дані автомобіля на початку маршруту: Марка-${taxi.brand}, Розмір бака-${taxi.tankCapacity}, Кількість наявних літрів-${taxi.fuelAmount}, Кількість місць-${taxi.seatCount}, Кількість пасажирів-${taxi.passengerCount}`);
    console.log(`Загальна кількість літрів після заправки - ${taxi.refuel(15)}`);
    console.log(`Кількість пасажирів на початку - ${taxi.showPassengers()}`);
    console.log(`Кількість пасажирів після посадки - ${taxi.addPassengers(3)}`);
    console.log(`Кількість пасажирів після висадки- ${taxi.removePassengers(2)}`);
    console.log(`Кінцеві дані автомобіля:`);
    console.log(taxi);
    // ==========================================
    //  Задача 3. Розробити клас MultChecker для перевірки таблиці множення
    const task3 = document.createElement("div");
    task3.classList.add("task__result");
    const h2Task3 = document.createElement("h2");
    h2Task3.classList.add("task__title");
    h2Task3.innerText = "Задача 3";
    task3.appendChild(h2Task3);
    class MultChecker {
        // Поля:
        // Число, яке перевіряємо (наприклад, перевірка частини таблиці множення на 7)
        multiplierOne;
        //  Кількість правильних відповідей
        trueAnswers;
        // Кількість неправильних відповідей
        falseAnswers;
        constructor(numberCheckIn, trueAnswers, falseAnswers) {
            this.multiplierOne = numberCheckIn;
            this.trueAnswers = trueAnswers;
            this.falseAnswers = falseAnswers;
        }
        // Методи:
        // Генерування прикладу (метод випадковим чином визначає друге число, перше число фіксоване)
        randMultiplierTwo() {
            let multiplierTwo = Math.floor(Math.random() * 10) + 1;
            alert(`${this.multiplierOne} * ${multiplierTwo} ?`);
            return this.multiplierOne * multiplierTwo;
        }
        // Перевірка правильності вказаної відповіді
        getResMultiply() {
            const answer = this.randMultiplierTwo();
            const yourAnswer = parseInt(prompt(`Ваша відповідь?`));
            if (answer === yourAnswer) {
                this.trueAnswers++;
            }
            else {
                this.falseAnswers++;
            }
            return this.falseAnswers && this.trueAnswers;
        }
        // render - виведення інформації про тестування на екран
        render() {
            const pTask3 = document.createElement("p");
            pTask3.innerText = `Перевірка частини таблиці множення на ${this.multiplierOne}`;
            const pTrueAnswer = document.createElement("p");
            pTrueAnswer.innerText = `Правильних відповідей - ${this.trueAnswers}`;
            const pFalseAnswer = document.createElement("p");
            pFalseAnswer.innerText = `Не правильних відповідей - ${this.falseAnswers}`;
            // task3.innerHTML = "";
            task3.appendChild(pTask3);
            task3.appendChild(pTrueAnswer);
            task3.appendChild(pFalseAnswer);
        }
    }
    let numberCheckIn;
    do {
        numberCheckIn = parseInt(prompt("Задайте число для перевірки таблиці множення:"));
    } while (numberCheckIn <= 0 ||
        numberCheckIn > 10 ||
        Number.isNaN(numberCheckIn));
    const multiply = new MultChecker(numberCheckIn, 0, 0);
    for (let i = 1; i <= 3; i++) {
        multiply.getResMultiply();
    }
    multiply.render();
    section.appendChild(task3);
    // =======================================
    // Задача 4. Розробити клас Baner
    const task4 = document.createElement("div");
    task4.classList.add("task__result");
    const h2Task4 = document.createElement("h2");
    h2Task4.classList.add("task__title");
    h2Task4.innerText = "Задача 4";
    task4.appendChild(h2Task4);
    class Banner {
        // Поля
        // Масив об’єктів ( графічних зображень та посилань на сайти)
        banners;
        constructor(addBanners) {
            this.banners = addBanners;
        }
        // методи
        // Метод випадкового вибору об’єкта (графічного зображення та посилання)
        getRandBanner() {
            const randBanner = Math.floor(Math.random() * this.banners.length);
            return this.banners[randBanner];
        }
        // Метод виведення випадкового банера
        addRandBanner() {
            const addRandBanner = this.getRandBanner();
            let link = document.createElement("a");
            link.classList.add("task4__item");
            link.href = `${addRandBanner.link}`;
            link.target = "_blank";
            link.title = "Натисніть, щоб прочитати інформацію про пору року";
            let img = document.createElement("img");
            img.classList.add("task4__img");
            img.src = `${addRandBanner.image}`;
            link.appendChild(img);
            task4.appendChild(link);
        }
    }
    const myBanners = new Banner([
        {
            image: "../img/autumn.jpg",
            link: "https://uk.wikipedia.org/wiki/%D0%9E%D1%81%D1%96%D0%BD%D1%8C",
        },
        {
            image: "../img/spring.jpg",
            link: "https://uk.wikipedia.org/wiki/%D0%92%D0%B5%D1%81%D0%BD%D0%B0",
        },
        {
            image: "../img/summer.jpg",
            link: "https://uk.wikipedia.org/wiki/%D0%9B%D1%96%D1%82%D0%BE",
        },
        {
            image: "../img/winter.jpg",
            link: "https://uk.wikipedia.org/wiki/%D0%97%D0%B8%D0%BC%D0%B0",
        },
    ]);
    myBanners.getRandBanner();
    myBanners.addRandBanner();
    section.appendChild(task4);
    // =============================================================
    // Задача 5. Розробити клас «Керівник танців»
    console.log("Задача 5");
    const task5 = document.createElement("div");
    task5.classList.add("task__result");
    const h2Task5 = document.createElement("h2");
    h2Task5.classList.add("task__title");
    h2Task5.innerText = "Задача 5";
    const pTask5 = document.createElement("p");
    pTask5.innerText =
        "Результат перевірити в консолі розробника (Developer Tools).";
    task5.appendChild(h2Task5);
    task5.appendChild(pTask5);
    section.appendChild(task5);
    class DanceMaster {
        // Поля
        // Масив імен хлопців
        boys;
        // Масив імен дівчат
        girls;
        constructor(boys, girls) {
            this.boys = boys;
            this.girls = girls;
        }
        // Методи
        // Метод випадкового вибору імені хлопця
        randomBoy() {
            let indexBoy = Math.floor(Math.random() * this.boys.length);
            return this.boys[indexBoy];
        }
        // Метод випадкового вибору імені дівчини
        randomGirl() {
            let indexGirl = Math.floor(Math.random() * this.girls.length);
            return this.girls[indexGirl];
        }
        // Метод виведення пари для танців
        dancePair() {
            let pair = `${this.randomBoy()}  +  ${this.randomGirl()}`;
            return pair;
        }
        // Метод run , який ініціює через кожні 5 секунд виведення нової пари для танців
        run() {
            return setInterval(() => {
                let dancePair = `${this.randomBoy()} та ${this.randomGirl()}`;
                console.log(dancePair);
            }, 5000);
        }
    }
    const boys = ["Іван", "Петро", "Андрій"];
    const girls = ["Марія", "Оля", "Анна"];
    const masterDance = new DanceMaster(boys, girls);
    console.log(masterDance);
    console.log(`Випадковий хлопець - ${masterDance.randomBoy()}`);
    console.log(`Випадкова дівчина - ${masterDance.randomGirl()}`);
    console.log(`Випадкова пара - ${masterDance.dancePair()}`);
    console.log("Кожні 5 секунд виведення нової пари для танців:");
    masterDance.run();
    document.body.appendChild(section);
}
//# sourceMappingURL=task1.js.map