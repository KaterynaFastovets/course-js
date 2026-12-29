"use strict";
// task2
const USD = 45.09;
const EUR = 48.55;
function getUsd() {
  const inp = document.getElementById("uan");
  const numUan = Number(inp.value);
  const resUsd = numUan / USD;
  const dollars = document.getElementById("dollars");
  dollars.innerText = resUsd.toFixed(2);
}
function getEuro() {
  const inp = document.getElementById("uan");
  const numUan = Number(inp.value);
  const resUsd = numUan / EUR;
  const eur = document.getElementById("euro");
  eur.innerText = resUsd.toFixed(2);
}

// task3
function getAge() {
  const yearBirth = document.getElementById("yearBirth").value;
  const thisYear = 2026;
  let yourAge = document.getElementById("age");
  yourAge.innerText = thisYear - Number(yearBirth);
}

// task4
// Задача 4. Наперед задано у скрипті масив зі списком бажань. Після завантаження сторінки випадковим чином вибираються 3 і відображаються у окремих div (їх треба створити і додати на сторінку)

const desires = [
  "Travel around the world 🌍",
  "Buy my dream car 🚗",
  "Have a beautiful house 🏡",
  "Become successful and financially independent 💸",
  "Find true love and happiness ❤️",
];
function getDesires(arr) {
  const desire = document.getElementsByClassName("task4");

  const randomDesires = [...arr];
  for (let i = 0; i < 3; i++) {
    const divTask4 = document.createElement("div");
    divTask4.classList.add("desireTask4");

    let indexArr = Math.floor(Math.random() * randomDesires.length);
    divTask4.innerText = randomDesires[indexArr];
    desire[0].append(divTask4);
    randomDesires.splice(indexArr, 1);
  }
}

// task5
// Відобразити таблицю з випадковими числами (її треба динамічно створити і вставити на сторінку). Кількість рядків і стовпців задає користувач.

function createTable() {
  const sectionTask5 = document.getElementsByClassName("task5");
  const pTask5 = document.createElement("p");
  pTask5.innerText = "Для створення таблиці";
  sectionTask5[0].append(pTask5);
  const labelTr = document.createElement("label");
  labelTr.innerText = "Введіть кількість рядків:";
  const inputTr = document.createElement("input");
  inputTr.setAttribute("type", "number");
  labelTr.append(inputTr);
  sectionTask5[0].append(labelTr);

  const labelTd = document.createElement("label");
  labelTd.innerText = "Введіть кількість стовпців:";
  const inputTd = document.createElement("input");
  inputTd.setAttribute("type", "number");
  labelTd.append(inputTd);
  sectionTask5[0].append(labelTd);

  const btnCreateTable = document.createElement("button");
  btnCreateTable.style.padding = "5px";
  btnCreateTable.style.backgroundColor = "#000";
  btnCreateTable.innerText = "create";
  sectionTask5[0].append(btnCreateTable);

  btnCreateTable.onclick = function () {
    if (inputTr.value > 0 && inputTd.value > 0) {
      const table = document.createElement("table");
      table.style.border = "1px solid #fff";
      for (let index = 0; index < inputTr.value; index++) {
        const tr = document.createElement("tr");
        for (let index = 0; index < inputTd.value; index++) {
          const td = document.createElement("td");
          td.style.border = "1px solid #fff";
          td.style.padding = "5px";
          td.style.textAlign = "center";
          td.innerText = Math.floor(Math.random() * 10);
          tr.append(td);
        }
        table.append(tr);
      }
      sectionTask5[0].append(table);
    } else if (inputTr.value <= 0) {
      alert("Кількість рядків повинна бути більше за 0");
    } else if (inputTd.value <= 0) {
      alert("Кількість стовпців повинна бути більше за 0");
    }
  };
}

// task6
// Задача 6. Користувач задає кількість оцінок і натискає на кнопку «get table». В результаті формується таблиця з input, куди користувач вводить оцінки. Після цього натискає на кнопку “get sum” і знаходить середнє значення.

function createTableGrades() {
  // id="btnTask6"
  // id="inpTask6"
  const inputGrades = document.getElementById("inpTask6");
  const section = document.getElementsByClassName("task6");
  const oldTable = section[0].querySelector("table");
  const oldBtnAverageScore = section[0].querySelector(".btnAverageScore");

  if (oldTable) {
    oldTable.remove();
  }

  if (oldBtnAverageScore) {
    oldBtnAverageScore.remove();
  }

  if (inputGrades.value > 0) {
    const table = document.createElement("table");
    table.style.border = "1px solid #fff";

    for (let index = 0; index < inputGrades.value; index++) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      const input = document.createElement("input");
      input.classList.add("score");
      input.setAttribute("type", "number");
      td.append(input);
      tr.append(td);
      table.append(tr);
    }

    section[0].append(table);
    const btnAverageScore = document.createElement("button");
    btnAverageScore.classList.add("btnAverageScore");
    btnAverageScore.innerText = "Зозрахувати середній бал";
    btnAverageScore.style.padding = "5px";
    section[0].append(btnAverageScore);

    btnAverageScore.onclick = function () {
      const allScores = document.querySelectorAll(".score");
      let sumScores = 0;
      for (let i = 0; i < allScores.length; i++) {
        if (
          Number(allScores[i].value) > 0 &&
          Number(allScores[i].value) <= 12
        ) {
          sumScores += Number(allScores[i].value);
        } else {
          alert("Некоректні оцінки!");
        }
      }
      const averageScore = (sumScores / allScores.length).toFixed(1);
      const divAverageScore = document.createElement("div");
      divAverageScore.classList.add("divAverageScore");
      divAverageScore.innerText = `Середній бал - ${averageScore}`;
      section[0].append(divAverageScore);
    };
  } else alert("Кількість оцінок повинна бути більша за 0");
}

window.onload = function () {
  // task2
  const btnConvert = document.getElementById("convert");
  btnConvert.onclick = function () {
    getEuro();
    getUsd();
  };

  // task3
  const btnCalcAge = document.getElementById("calcAge");
  btnCalcAge.onclick = function () {
    getAge();
  };

  // task4
  getDesires(desires);
  // task5
  createTable();
  // task6
  const btnCreateTable = document.getElementById("btnTask6");

  btnCreateTable.onclick = createTableGrades;
};
