const botones = document.querySelectorAll(".calc-button");
const input = document.getElementById("calc-panel");
const operaciones = document.querySelectorAll(".operacion");


function agregar(valor) {
    input.value += valor;
};

function calcular() {
    input.value = eval(input.value);
};

function borrarUltimo() {
    input.value = input.value.slice(0, -1);
};

function resetear() {
    input.value = " ";
};

function porcentaje() {
    input.value = parseFloat(input.value) / 100;
};