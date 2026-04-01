function calcular(op) {
  let n1 = document.getElementById("n1").value;
  let n2 = document.getElementById("n2").value;
  let res = document.getElementById("resultado");


  if (n1 === "" || n2 === "") {
    res.innerText = "Preencha todos os campos!";
    return;
  }

  n1 = Number(n1);
  n2 = Number(n2);


  if (isNaN(n1) || isNaN(n2)) {
    res.innerText = "Digite apenas números!";
    return;
  }

  if (op === "/" && n2 === 0) {
    res.innerText = "Não é possível dividir por zero!";
    return;
  }

  let resultado;

  if (op === "+") resultado = n1 + n2;
  if (op === "-") resultado = n1 - n2;
  if (op === "*") resultado = n1 * n2;
  if (op === "/") resultado = n1 / n2;

  res.innerText = "Resultado: " + resultado;
}