# Counter App

Applicazione web interattiva che simula il funzionamento di un contatore, sviluppata interamente in **JavaScript puro (Vanilla JS)** con creazione dinamica dell'interfaccia tramite manipolazione del DOM.

## Prova l'applicazione online

**[Apri la demo live su GitHub Pages](https://alessandrosambusida-pro93.github.io/counter-js/)**

---

## Anteprima

![Anteprima dell'applicazione Counter con il pulsante Azzera in attesa di conferma](img/screenshot.png)

---

## Descrizione e funzionalità

Ho progettato e sviluppato questa applicazione con l'obiettivo di gestire lo stato di un contatore in modo sicuro, intuitivo e persistente, separando nettamente la costruzione dinamica dell'interfaccia dalla logica applicativa:

- **Interfaccia dinamica via DOM:** tutti gli elementi visivi (titolo, display numerico, pulsanti e area dei messaggi) vengono generati tramite JavaScript all'avvio della pagina, mantenendo il file HTML essenziale.
- **Incremento (`+`) e decremento (`−`):** permettono di aumentare o diminuire il valore di una unità per volta.
- **Blocco al valore minimo (`0`):** il contatore non scende sotto lo zero; se provo a decrementare ulteriormente, compare un messaggio nella pagina che scompare da solo dopo qualche secondo.
- **Azzeramento con conferma a doppio clic:** al primo clic il pulsante `Azzera` diventa `Confermi?`, al secondo azzera davvero. Se non confermo entro qualche secondo, o se nel frattempo il valore cambia, la richiesta di conferma si annulla.
- **Messaggi non bloccanti:** al posto delle finestre `alert` e `confirm`, che bloccano tutta la pagina, mostro gli avvisi in un'area di testo sotto i pulsanti, scritta con `textContent`.
- **Salvataggio automatico (`localStorage`):** il valore corrente viene memorizzato nel browser e ripristinato al ricaricamento della pagina.
- **Design responsive:** layout centrato e adattabile a desktop, tablet e smartphone, con pulsanti e card che non cambiano dimensione quando compaiono i messaggi.

---

## Sicurezza e casi limite

- **Validazione del valore salvato:** all'avvio accetto il dato salvato solo se `Number.isSafeInteger` lo riconosce come intero sicuro e non è negativo. Così scarto in un solo controllo decimali (`2.5`), `NaN`, `Infinity` e numeri troppo grandi per essere incrementati con precisione (`1e300`), ripartendo da `0`.
- **Chiave dedicata al progetto:** salvo il valore con la chiave `counter-js:valore`, perché il `localStorage` è condiviso da tutti i progetti pubblicati sullo stesso dominio di GitHub Pages.
- **Contatore funzionante anche senza salvataggio:** lettura e scrittura del `localStorage` sono protette da `try/catch`. Se il browser blocca il salvataggio (per esempio con alcune impostazioni di privacy), il contatore continua a funzionare normalmente, semplicemente senza ricordare il valore.
- **Inserimento sicuro dei testi:** popolo tutti gli elementi con `textContent` e mai con `innerHTML`, così nessun testo può essere interpretato come codice HTML.

---

## Accessibilità

- **Nomi dei pulsanti coerenti con il testo visibile:** il pulsante `Azzera` usa il proprio testo come nome per gli screen reader e per i comandi vocali; ai simboli `+` e `−` aggiungo un'etichetta descrittiva in italiano con `aria-label`.
- **Annunci per gli screen reader:** il display usa `aria-live="polite"` e l'area dei messaggi usa `role="status"`, così valori e avvisi vengono letti senza interrompere l'utente.
- **Navigazione da tastiera:** i pulsanti hanno uno stato `:focus-visible` ben evidente.

---

## Codice pulito (principio DRY)

Creo i tre pulsanti con un'unica funzione `creaPulsante(testo, classe, etichetta)`, che riceve come parametri solo i dati che cambiano. Durate e testi ricorrenti sono raccolti in costanti in cima al file, così ogni impostazione si modifica in un solo punto.

---

## Tecnologie utilizzate

- **HTML5** (struttura semantica minimale)
- **CSS3** (Custom Properties, Flexbox, Grid, design responsive)
- **JavaScript ES6+** (manipolazione dinamica del DOM, gestione eventi, timer, `localStorage`, `try/catch`)

---

## Struttura del progetto

```text
counter-js/
├── index.html          # Struttura base della pagina e contenitore principale
├── css/
│   └── style.css       # Stili, variabili CSS e layout responsive
├── js/
│   └── script.js       # Creazione dinamica del DOM e logica del contatore
├── img/
│   └── screenshot.png  # Anteprima grafica dell'applicazione
└── README.md           # Documentazione del progetto
```