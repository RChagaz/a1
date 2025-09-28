function jogarDado() {
  let resultadoDiv = document.getElementById("resultado");
  resultadoDiv.innerHTML = "";

  let lancamentos = [];
  let dado = 0;

  while (dado !== 6) {
    dado = Math.floor(Math.random() * 6) + 1; // aqui tu sorteia de 1 a 6
    lancamentos.push(dado);
  }

  resultadoDiv.innerHTML += "<h3>Lançamentos:</h3>";

  // mostra os resultados
  for (let i = 0; i < lancamentos.length; i++) {
    resultadoDiv.innerHTML += `Tentativa ${i+1}: vc tirou ${lancamentos[i]}<br>`;
  }

  // mostra a mensagem final
  if (lancamentos.length === 1) {
    resultadoDiv.innerHTML += "<p>🎉 Você tirou 6 de primeira!</p>";
  } else {
    resultadoDiv.innerHTML += `<p>( ͡ʘ ͜ʖ ͡ʘ) Depois de ${lancamentos.length} tentativas, saiu o 6!</p>`;
  }
}
