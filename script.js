function comparar() {
  const anuncios = document.getElementById("anuncios").value
    .split("\n").map(i => i.trim()).filter(i => i !== "");
  const estoque = document.getElementById("estoque").value
    .split("\n").map(i => i.trim()).filter(i => i !== "");

  const resultado = document.getElementById("resultado");
  const resumo = document.getElementById("resumo");

  resultado.innerHTML = "";
  resumo.innerHTML = "";

  let faltandoEstoque = 0;
  let faltandoAnuncio = 0;

  // Tem no anúncio mas não no estoque
  anuncios.forEach(item => {
    if (!estoque.includes(item)) {
      const li = document.createElement("li");
      li.textContent = item + " (no anúncio, mas não no estoque)";
      li.classList.add("vermelho");
      resultado.appendChild(li);
      faltandoEstoque++;
    }
  });

  // Tem no estoque mas não no anúncio
  estoque.forEach(item => {
    if (!anuncios.includes(item)) {
      const li = document.createElement("li");
      li.textContent = item + " (no estoque, mas não no anúncio)";
      li.classList.add("azul");
      resultado.appendChild(li);
      faltandoAnuncio++;
    }
  });

  // Resumo
  resumo.innerHTML = 
    `🔴 Faltando no estoque: ${faltandoEstoque} <br> 
     🔵 Faltando no anúncio: ${faltandoAnuncio}`;
}
