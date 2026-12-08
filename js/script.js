// Seleziono il contenitore principale presente nell'HTML
const appContainer = document.getElementById("app");

// Definisco una chiave legata al progetto, perché il localStorage è condiviso da tutte le pagine dello stesso dominio
const STORAGE_KEY = "counter-js:valore";

// Definisco per quanti millisecondi resta visibile un messaggio nella pagina
const DURATA_MESSAGGIO = 3000;

// Definisco per quanti millisecondi il pulsante di azzeramento resta in attesa di conferma
const DURATA_CONFERMA = 4000;

// Definisco i due testi del pulsante di azzeramento: quello normale e quello di conferma
const TESTO_AZZERA = "Azzera";
const TESTO_CONFERMA = "Confermi?";

// Creo un pulsante già pronto ricevendo come parametri solo i dati che cambiano da un pulsante all'altro
function creaPulsante(testo, classe, etichetta) {
  const pulsante = document.createElement("button");
  pulsante.type = "button";
  pulsante.classList.add("btn", classe);
  pulsante.textContent = testo;

  // Aggiungo l'etichetta per gli screen reader solo quando il testo visibile da solo non basta a descrivere il pulsante
  if (etichetta) {
    pulsante.setAttribute("aria-label", etichetta);
  }

  return pulsante;
}

// Definisco la funzione dedicata esclusivamente alla creazione dinamica del DOM
function creaInterfacciaCounter() {
  // Creo la card principale che ospiterà l'intera interfaccia
  const counterCard = document.createElement("section");
  counterCard.classList.add("counter-card");

  // Creo il titolo dell'applicazione
  const titolo = document.createElement("h1");
  titolo.classList.add("counter-title");
  titolo.textContent = "Contatore";

  // Creo il display che mostra il valore corrente del contatore
  const displayValore = document.createElement("div");
  displayValore.classList.add("counter-display");
  displayValore.id = "counter-value";
  displayValore.setAttribute("aria-live", "polite");
  displayValore.textContent = "0";

  // Creo il contenitore per i pulsanti di controllo
  const gruppoPulsanti = document.createElement("div");
  gruppoPulsanti.classList.add("counter-controls");

  // Creo i tre pulsanti: ai simboli − e + aggiungo un'etichetta, mentre per "Azzera" il testo visibile fa già da nome
  const btnDecrementa = creaPulsante("−", "btn-decrement", "Diminuisci il valore del contatore");
  const btnReset = creaPulsante(TESTO_AZZERA, "btn-reset");
  const btnIncrementa = creaPulsante("+", "btn-increment", "Aumenta il valore del contatore");

  // Assemblo i pulsanti nel loro contenitore
  gruppoPulsanti.append(btnDecrementa, btnReset, btnIncrementa);

  // Creo l'area in cui mostro i messaggi per qualche secondo, annunciati anche dagli screen reader
  const areaMessaggio = document.createElement("p");
  areaMessaggio.classList.add("counter-message");
  areaMessaggio.setAttribute("role", "status");

  // Assemblo tutti gli elementi nella card principale
  counterCard.append(titolo, displayValore, gruppoPulsanti, areaMessaggio);

  // Inserisco la card nella pagina web
  appContainer.appendChild(counterCard);

  // Restituisco solo i riferimenti utili per gestire gli eventi e l'aggiornamento
  return {
    displayValore,
    btnDecrementa,
    btnReset,
    btnIncrementa,
    areaMessaggio
  };
}

// Leggo il dato salvato in sicurezza: se il browser blocca il localStorage, restituisco null come se non ci fosse nulla
function leggiDatoSalvato() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (errore) {
    console.warn("Lettura del salvataggio non disponibile: parto da 0.", errore);
    return null;
  }
}

// Salvo il valore in sicurezza: se il browser blocca il localStorage, il contatore continua a funzionare senza memorizzarlo
function salvaValore(valore) {
  try {
    localStorage.setItem(STORAGE_KEY, String(valore));
  } catch (errore) {
    console.warn("Salvataggio non disponibile: il valore non verrà ricordato.", errore);
  }
}

// Recupero l'eventuale valore salvato e lo accetto solo se è un intero sicuro e non negativo
function caricaValoreIniziale() {
  const datoSalvato = leggiDatoSalvato();

  // Se non trovo nessun valore salvato, parto da 0
  if (datoSalvato === null) {
    return 0;
  }

  const numeroConvertito = Number(datoSalvato);

  // Con Number.isSafeInteger scarto in un solo controllo decimali, NaN, Infinity e numeri troppo grandi da incrementare con precisione
  if (Number.isSafeInteger(numeroConvertito) && numeroConvertito >= 0) {
    return numeroConvertito;
  }

  // Se il valore salvato non è valido, riparto da 0
  return 0;
}

// Genero l'interfaccia all'avvio e conservo i riferimenti agli elementi DOM
const elementiUI = creaInterfacciaCounter();

// Inizializzo lo stato del contatore partendo dal valore salvato o da 0
let conteggio = caricaValoreIniziale();

// Aggiorno contemporaneamente l'interfaccia visiva e il salvataggio locale
function aggiornaCounter() {
  elementiUI.displayValore.textContent = String(conteggio);
  salvaValore(conteggio);

  // Quando il valore cambia, un'eventuale conferma di azzeramento in sospeso non è più valida
  annullaConfermaReset();
}

// Conservo il timer del messaggio corrente per poterlo annullare se ne arriva uno nuovo
let timerMessaggio = null;

// Mostro un messaggio sotto il contatore e lo nascondo dopo qualche secondo
function mostraMessaggio(testo) {
  clearTimeout(timerMessaggio);
  elementiUI.areaMessaggio.textContent = testo;

  timerMessaggio = setTimeout(() => {
    elementiUI.areaMessaggio.textContent = "";
  }, DURATA_MESSAGGIO);
}

// Tengo traccia della conferma di azzeramento e del timer che la fa scadere
let inAttesaDiConferma = false;
let timerConferma = null;

// Riporto il pulsante di azzeramento al suo stato iniziale
function annullaConfermaReset() {
  clearTimeout(timerConferma);
  inAttesaDiConferma = false;
  elementiUI.btnReset.textContent = TESTO_AZZERA;
  elementiUI.btnReset.classList.remove("btn-reset--conferma");
}

// Trasformo il pulsante di azzeramento in una richiesta di conferma che scade dopo qualche secondo
function chiediConfermaReset() {
  inAttesaDiConferma = true;
  elementiUI.btnReset.textContent = TESTO_CONFERMA;
  elementiUI.btnReset.classList.add("btn-reset--conferma");
  mostraMessaggio("Premi di nuovo per azzerare il contatore.");
  timerConferma = setTimeout(annullaConfermaReset, DURATA_CONFERMA);
}

// Gestisco l'aumento del valore al click sul pulsante +
function gestisciIncremento() {
  conteggio += 1;
  aggiornaCounter();
}

// Gestisco la diminuzione del valore impedendo di scendere sotto 0
function gestisciDecremento() {
  if (conteggio > 0) {
    conteggio -= 1;
    aggiornaCounter();
  } else {
    mostraMessaggio("Il contatore è già a 0: non può scendere sotto.");
  }
}

// Gestisco l'azzeramento in due clic: il primo chiede conferma, il secondo azzera davvero
function gestisciReset() {
  if (conteggio === 0) {
    mostraMessaggio("Il contatore è già impostato a 0.");
    return;
  }

  if (!inAttesaDiConferma) {
    chiediConfermaReset();
    return;
  }

  conteggio = 0;
  aggiornaCounter();
}

// Collego gli ascoltatori di eventi ai tre pulsanti
elementiUI.btnIncrementa.addEventListener("click", gestisciIncremento);
elementiUI.btnDecrementa.addEventListener("click", gestisciDecremento);
elementiUI.btnReset.addEventListener("click", gestisciReset);

// Sincronizzo subito il display con il valore iniziale caricato
aggiornaCounter();