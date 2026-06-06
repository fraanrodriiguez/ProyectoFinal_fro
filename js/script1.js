let monedasCarrito = 0;
let intentosRestantes = 100;

const btnGanar = document.getElementById('btn-ganar-monedas');
const intentosTxt = document.getElementById('intentos-txt');
const totalMonedasTxt = document.getElementById('total-monedas-txt');

btnGanar.addEventListener('click', () => {
  if (intentosRestantes <= 0) {
    return;
  }

  intentosRestantes--;
  intentosTxt.textContent = intentosRestantes;

  const suerte = Math.floor(Math.random() * 100) + 1;
  let monedasGanadas = 0;

  if (suerte === 1) { 
    monedasGanadas = 100;
  } else if (suerte > 1 && suerte <= 11) { 
    monedasGanadas = 10;
  } else if (suerte > 11 && suerte <= 51) { 
    monedasGanadas = 1;
  } else {
  }

  if (monedasGanadas > 0) {
    monedasCarrito += monedasGanadas;
    totalMonedasTxt.textContent = monedasCarrito;
  }

  if (intentosRestantes === 0) {
    btnGanar.disabled = true;
    btnGanar.style.opacity = "0.5";
    btnGanar.style.cursor = "not-allowed";
  }
});