let nombre="Jesus";
let nombrecito =document.getElementById("nombre");
let palabra= document.getElementById("palabra");

nombrecito.textContent=nombre


console.log(nombre);


palabra.addEventListener("input", ()=>{
    nombrecito.textContent= palabra.value+ nombre;
})


function calcular() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const op = document.getElementById("operacion").value;

  let resultado = 0;

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").textContent = "Introduce números válidos";
    return;
  }

  switch (op) {
    case "sumar":
      resultado = n1 + n2;
      break;
    case "restar":
      resultado = n1 - n2;
      break;
    case "multiplicar":
      resultado = n1 * n2;
      break;
    case "dividir":
      resultado = n2 !== 0 ? n1 / n2 : "No se puede dividir entre 0";
      break;
  }

  document.getElementById("resultado").textContent = resultado;
}

