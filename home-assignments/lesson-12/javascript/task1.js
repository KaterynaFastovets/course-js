"use strict";
if (confirm("Почати тестування?")) {
    //  Дано масив 30 випадкових цілих чисел.
    const minNum = -10;
    const maxNum = 10;
    const arr = Array.from({ length: 30 }, () => minNum + Math.floor(Math.random() * (maxNum - minNum + 1)));
    // const arr = [4, 2, 1, 5, 3];
    console.log("Дано масив 30 випадкових цілих чисел:");
    console.log(arr);
    //  Задача 1. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування бульбашкою
    console.log("Задача 1. Підрахувати скільки було обмінів під час сортування бульбашкою");
    const arrTask1 = [...arr];
    let changeCountTask1 = 0;
    let stagesSortTask1 = [];
    let isSwappedTask1;
    let lastIndex = arrTask1.length;
    //-------- Сортування бульбашкою
    do {
        isSwappedTask1 = false;
        for (let i = 1; i < lastIndex; i++) {
            if (arrTask1[i - 1] > arrTask1[i]) {
                const el = arrTask1[i - 1];
                arrTask1[i - 1] = arrTask1[i];
                arrTask1[i] = el;
                isSwappedTask1 = true;
                changeCountTask1++;
                stagesSortTask1.push([...arrTask1]);
            }
        }
        lastIndex--;
    } while (isSwappedTask1);
    console.log("Відсортований масив:");
    console.log(arrTask1);
    console.log("Кількість обмінів:");
    console.log(changeCountTask1);
    //-------- Шейкер сортування
    // Задача 2. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування змішуванням.
    console.log("Задача 2. Підрахувати скільки було обмінів під час сортування змішуванням.");
    const arrTask2 = [...arr];
    let changeCountTask2 = 0;
    let stagesSortTask2 = [];
    let firstInd = 1;
    let lastInd = arrTask2.length - 1;
    let status;
    do {
        // ---- зліва-направо
        status = false;
        for (let i = firstInd; i <= lastInd; i++) {
            if (arrTask2[i - 1] > arrTask2[i]) {
                const el = arrTask2[i - 1];
                arrTask2[i - 1] = arrTask2[i];
                arrTask2[i] = el;
                status = true;
                changeCountTask2++;
                stagesSortTask2.push([...arrTask2]);
            }
        }
        lastInd--;
        if (status === false)
            break;
        // ---- справа-наліво
        status = false;
        for (let i = lastInd; i >= firstInd; i--) {
            if (arrTask2[i - 1] > arrTask2[i]) {
                const el = arrTask2[i - 1];
                arrTask2[i - 1] = arrTask2[i];
                arrTask2[i] = el;
                status = true;
                changeCountTask2++;
                stagesSortTask2.push([...arrTask2]);
            }
        }
        firstInd++;
    } while (status);
    console.log("Відсортований масив:");
    console.log(arrTask2);
    console.log("Кількість обмінів:");
    console.log(changeCountTask2);
    // Задача 3. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів(остаточна заміна чисел) під час сортування включеннями.
    console.log("Задача 3. Підрахувати скільки було обмінів під час сортування включеннями.");
    const arrTask3 = [...arr];
    let changeCountTask3 = 0;
    let stagesSortTask3 = [];
    for (let k = 1; k < arrTask3.length; k++) {
        const currentEl = arrTask3[k];
        let i = k - 1;
        while (i >= 0 && arrTask3[i] > currentEl) {
            arrTask3[i + 1] = arrTask3[i];
            i--;
        }
        if (i + 1 !== k) {
            changeCountTask3++;
        }
        arrTask3[i + 1] = currentEl;
        stagesSortTask3.push([...arrTask3]);
    }
    console.log("Відсортований масив:");
    console.log(arrTask3);
    console.log("Кількість обмінів:");
    console.log(changeCountTask3);
    // Задача 4. Для розглянутих методів сортування спробувати вивести етапи сортування шляхом виведення відповідних таблиць за зразком.Тобто кожного разу після обміну елементів вивести поточний стан масиву на екран.
    console.log(`Задача 4. Для розглянутих методів сортування спробувати вивести етапи сортування шляхом виведення відповідних таблиць за зразком.Тобто кожного разу після обміну елементів вивести поточний стан масиву на екран.`);
    console.log(arr);
    console.log("Етапи сортування. Задача 1:");
    stagesSortTask1.forEach((stage, index) => {
        console.log(stage);
    });
    console.log(arrTask1);
    console.log("Етапи сортування. Задача 2:");
    stagesSortTask2.forEach((stage, index) => {
        console.log(stage);
    });
    console.log(arrTask2);
    console.log("Етапи сортування. Задача 3:");
    stagesSortTask3.forEach((stage, index) => {
        console.log(stage);
    });
    console.log(arrTask3);
    //   Задача 5. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я «Olga» і під яким індексом.
    console.log(`Задача 5. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я «Olga» і під яким індексом.`);
    const arrOfName = ["Ivan", "Olga", "Alla", "Maks", "Sasha", "Anna", "Artem"];
    console.log(arrOfName);
    let lastOfInd = arrOfName.length;
    let statusSort;
    do {
        statusSort = false;
        for (let i = 1; i < lastOfInd; i++) {
            if (arrOfName[i - 1] > arrOfName[i]) {
                let name = arrOfName[i - 1];
                arrOfName[i - 1] = arrOfName[i];
                arrOfName[i] = name;
                statusSort = true;
            }
        }
        lastOfInd--;
    } while (statusSort);
    console.log("Відсортований масив:");
    console.log(arrOfName);
    // чи є у масиві ім’я «Olga»
    const searchName = "Olga";
    const includesName = (arr, searchName) => {
        let start = 0;
        let end = arr.length - 1;
        while (start <= end) {
            const middle = Math.floor((start + end) / 2);
            // під яким індексом
            if (arr[middle] === searchName)
                return `ім'я ${searchName} під індексом: ${middle}`;
            if (arr[middle] > searchName)
                end = middle - 1;
            if (arr[middle] < searchName)
                start = middle + 1;
        }
        return `Таке ім'я відсутнє`;
    };
    const resSearchName = includesName(arrOfName, searchName);
    console.log("Чи є у масиві ім’я «Olga»");
    console.log(resSearchName);
    // Задача 6. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я довжиною 5 символів і під яким індексом.
    console.log("Задача 6. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я довжиною 5 символів і під яким індексом.");
    const arrOfName2 = ["Oleksandra", "Artem", "Yan", "Liza", "Victor", "Anna"];
    console.log(arrOfName2);
    let lastIndArrOfName2 = arrOfName2.length;
    let statusSortArrOfName2;
    do {
        statusSortArrOfName2 = false;
        for (let i = 1; i < lastIndArrOfName2; i++) {
            if (arrOfName2[i - 1].length > arrOfName2[i].length) {
                let name = arrOfName2[i - 1];
                arrOfName2[i - 1] = arrOfName2[i];
                arrOfName2[i] = name;
                statusSortArrOfName2 = true;
            }
        }
        lastIndArrOfName2--;
    } while (statusSortArrOfName2);
    console.log("Відсортований масив за довжиною імен:");
    console.log(arrOfName2);
    // чи є у масиві ім’я довжиною 5 символів
    const includesNameLength = (arr) => {
        let start = 0;
        let end = arr.length - 1;
        while (start <= end) {
            const middle = Math.floor((start + end) / 2);
            // під яким індексом
            if (arr[middle].length === 5)
                return `Таке ім'я є під індексом: ${middle}`;
            if (arr[middle].length > 5)
                end = middle - 1;
            if (arr[middle].length < 5)
                start = middle + 1;
        }
        return `Таке ім'я відсутнє`;
    };
    const resSearchNameOfArr2 = includesNameLength(arrOfName2);
    console.log("Чи є у масиві ім’я довжиною 5 символів?");
    console.log(resSearchNameOfArr2);
    // Задача 7. Сформувати двовимірний масив (4*8) з номерами днів (описати окремий тип для днів). Заповнити його випадковим чином. Підрахувати для кожного рядка кількість неділь.
    console.log("Задача 7. Сформувати двовимірний масив (4*8) з номерами днів (описати окремий тип для днів). Заповнити його випадковим чином. Підрахувати для кожного рядка кількість неділь.");
    let arrOfDays = [];
    for (let i = 0; i < 4; i++) {
        let row = [];
        for (let j = 0; j < 8; j++) {
            let day;
            day = (1 + Math.floor(Math.random() * 7));
            row.push(day);
        }
        arrOfDays.push(row);
    }
    console.log(arrOfDays);
    console.log("Кількість неділь в рядку:");
    arrOfDays.forEach((day, row) => {
        const count = day.reduce((prevSum, currentDay) => {
            return currentDay === 7 ? prevSum + 1 : prevSum;
        }, 0);
        console.log(`Рядок ${row + 1}: ${count} неділь`);
    });
    document.write(`
  <div class="task__result">
    <p class="task__output">
      Дано масив 30 випадкових цілих чисел:
      <code>arr = [${arr}]</code>
    </p>
  </div>
  <section class="task__result">
    <h2 class="task__title">Задача 1</h2>
    <p class="task__output">
      Підрахувати скільки було обмінів під час сортування бульбашкою
      <code>
        arrTask1 = [${arrTask1}]
        <br />
        Oбмінів - ${changeCountTask1}
      </code>
    </p>
  </section>
  <section class="task__result">
    <h2 class="task__title">Задача 2</h2>
    <p class="task__output">
      Підрахувати скільки було обмінів під час сортування змішуванням.
      <code>
        arrTask2 = [${arrTask2}]
        <br />
        Oбмінів - ${changeCountTask2}
      </code>
    </p>
  </section>
  <section class="task__result">
    <h2 class="task__title">Задача 3</h2>
    <p class="task__output">
      Підрахувати скільки було обмінів під час сортування включеннями.
      <code>
        arrTask3 = [${arrTask3}]
        <br />
        Oбмінів - ${changeCountTask3}
      </code>
    </p>
  </section>
  <section class="task__result">
    <h2 class="task__title">Задача 4</h2>
    <p class="task__output">
      Для розглянутих методів сортування спробувати вивести етапи сортування
      шляхом виведення відповідних таблиць за зразком.Тобто кожного разу після
      обміну елементів вивести поточний стан масиву на екран.
      <code>Результат виведено в консолі розробника (Developer Tools).</code>
    </p>
  </section>
  <section class="task__result">
    <h2 class="task__title">Задача 5</h2>
    <p class="task__output">
      Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук
      визначити, чи є у масиві ім’я «Olga» і під яким індексом.
      <code>
        arrOfName = [${arrOfName}]
        <br />
        Чи є у масиві ім’я «Olga» - ${resSearchName}
      </code>
    </p>
  </section>
  <section class="task__result">
    <h2 class="task__title">Задача 6</h2>
    <p class="task__output">
      Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук
      визначити, чи є у масиві ім’я довжиною 5 символів і під яким індексом.
      <code>
        arrOfName = [${arrOfName2}]
        <br />
        Чи є у масиві ім’я довжиною 5 символів? - ${resSearchNameOfArr2}
      </code>
    </p>
  </section>
  <section class="task__result">
    <h2 class="task__title">Задача 7</h2>
    <p class="task__output">
      Сформувати двовимірний масив (4*8) з номерами днів (описати окремий тип
      для днів). Заповнити його випадковим чином. Підрахувати для кожного рядка
      кількість неділь.
      <code>Результат виведено в консолі розробника (Developer Tools).</code>
    </p>
  </section>

  `);
}
//# sourceMappingURL=task1.js.map