"use strict";
// if (confirm("Почати тестування?")) { }
//     <button id="btnSum">ADD</button>
// <button id="btnDif">SUBTRACT</button>
// <button id="btnMult">MULTIPLY</button>
// <button id="btnDivid">DIVIDE</button>
function getSum() {
    const input1 = document.getElementById("num1");
    const number1 = Number(input1.value);
    const input2 = document.getElementById("num2");
    const number2 = Number(input2.value);
    const sum = number1 + number2;
    const result = document.getElementById("res");
    return (result.innerText = sum.toString());
}
function getDif() {
    const input1 = document.getElementById("num1");
    const number1 = Number(input1.value);
    const input2 = document.getElementById("num2");
    const number2 = Number(input2.value);
    const dif = number1 - number2;
    const result = document.getElementById("res");
    return (result.innerText = dif.toString());
}
function getMult() {
    const input1 = document.getElementById("num1");
    const number1 = Number(input1.value);
    const input2 = document.getElementById("num2");
    const number2 = Number(input2.value);
    const mult = number1 * number2;
    const result = document.getElementById("res");
    return (result.innerText = mult.toString());
}
function getDivid() {
    const input1 = document.getElementById("num1");
    const number1 = Number(input1.value);
    const input2 = document.getElementById("num2");
    const number2 = Number(input2.value);
    const divid = number1 / number2;
    const result = document.getElementById("res");
    return (result.innerText = divid.toString());
}
document.getElementById("btnSum").onclick = getSum;
document.getElementById("btnDif").onclick = getDif;
document.getElementById("btnMult").onclick = getMult;
document.getElementById("btnDivid").onclick = getDivid;
//# sourceMappingURL=task1.js.map