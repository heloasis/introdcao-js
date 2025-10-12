$("#calcular").click(function() {
  var numero1 = parseFloat($("#numero1").val());
  var numero2 = parseFloat($("#numero2").val());
  var numero3 = parseFloat($("#numero3").val());

  if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3)) {
    alert("Por favor, insira números válidos.");
    return;
  }

  var resultado = (numero1 + numero2 + numero3) / 3;
  $("#resultado")
    .text("A média é: " + resultado.toFixed(2))
    .css("color", "blue");
});