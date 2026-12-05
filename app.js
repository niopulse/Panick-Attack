let secondi = 0;
let attivo = false;
let idIntervallo = null;

function avvia() {
  if (attivo) {
    return;
  }

  attivo = true;
  secondi = 0;

  idIntervallo = setInterval(() => {
    aggiornaDisplay();
    secondi += 1;
    console.log("Secondi trascorsi:", secondi);
  }, 1000);
}

function ferma() {
  if (!attivo) {
    return;
  }

  clearInterval(idIntervallo);
  idIntervallo = null;
  attivo = false;
  console.log("Timer fermato a", secondi, "secondi");
}

// In fondo: colleghiamo i pulsanti (controlla che gli id coincidano con index.html)
const btnAvvia = document.getElementById("btn-avvia");
const btnFerma = document.getElementById("btn-ferma");

if (btnAvvia) {
  btnAvvia.addEventListener("click", avvia);
}

if (btnFerma) {
  btnFerma.addEventListener("click", ferma);
}

const tasto = document.getElementById("tasto");
const displayTimer = document.getElementById("timer");

function aggiornaDisplay() {
  if (displayTimer) {
    displayTimer.textContent = secondi;
  }
}

if (tasto) {
  tasto.addEventListener("click", () => {
    if (!attivo) {
      avvia();
      tasto.textContent = "Ferma timer";
    } else {
      ferma();
      tasto.textContent = "Avvia timer";
    }
  });
}
