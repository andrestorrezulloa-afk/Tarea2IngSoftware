import multiplicar from "./multiplicador";
import sumar from "./sumador";

const first = document.querySelector("#primer-numero");
const second = document.querySelector("#segundo-numero");
const form = document.querySelector("#sumar-form");
const div = document.querySelector("#resultado-div");

const tercero = document.querySelector("#tercer-numero");
const cuarto = document.querySelector("#cuarto-numero");
const formMulti = document.querySelector("#multiplicar-form");
const divMulti = document.querySelector("#resultadoMultiplicar-div");
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstNumber = Number.parseInt(first.value);
  const secondNumber = Number.parseInt(second.value);

  

  div.innerHTML = "<p>" + sumar(firstNumber, secondNumber) + "</p>";
  
});
formMulti.addEventListener("submit", (event) => {
  event.preventDefault();

  
  const terceroNumber = Number.parseInt(tercero.value);
  const cuartoNumber = Number.parseInt(cuarto.value);

  divMulti.innerHTML = "<p>" + multiplicar(terceroNumber, cuartoNumber) + "</p>";
});

