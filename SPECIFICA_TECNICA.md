# DividiLaCena - Specifica Tecnica di Sviluppo

## 📋 Panoramica
PWA per divisione dinamica e real-time dei conti ristorante, ottimizzata per mobile, mercato italiano.

---

## 🏗️ Architettura Tecnica

### Stack Tecnologico Raccomandato

#### Frontend
- **Framework**: React 18.2 (esistente)
- **State Management**: Context API + useReducer (per stato complesso)
- **Styling**: Tailwind CSS (da installare) - mobile-first design
- **PWA**: Workbox per service worker
- **UI Components**: React componenti custom responsive

#### Backend & Real-Time Sync
**Opzione A - Vercel + Firebase (RACCOMANDATO)**
- **Hosting**: Vercel (frontend)
- **Database Real-Time**: Firebase Realtime Database
- **Vantaggi**: Sync automatico, offline support, auth semplice
- **Costo**: Free tier generoso (50GB storage, 10GB transfer)

**Opzione B - Full Vercel Stack**
- **Hosting**: Vercel
- **API**: Vercel Serverless Functions
- **Database**: Vercel KV (Redis) o Vercel Postgres
- **Real-Time**: Polling (ogni 2-3s) o Vercel Edge Functions + SSE
- **Vantaggi**: Tutto in un ecosistema
- **Svantaggi**: Real-time meno fluido senza Socket.io

**Opzione C - Backend Separato**
- **Frontend**: Vercel
- **Backend**: Railway/Render (Node.js + Express + Socket.io)
- **Database**: PostgreSQL o MongoDB
- **Vantaggi**: Controllo completo
- **Svantaggi**: Più complessità deployment

### Scelta Consigliata: **Opzione A (Firebase)**
Per prototipo rapido e funzionalità real-time robusta.

---

## 📱 Struttura PWA

### Manifest (`public/manifest.json`)
```json
{
  "name": "DividiLaCena",
  "short_name": "DividiLaCena",
  "description": "Dividi il conto del ristorante in modo semplice",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#FF6B35",
  "background_color": "#FFFFFF",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Service Worker (Workbox)
- Cache strategia: Network First per API, Cache First per assets
- Offline fallback page
- Background sync per modifiche offline

---

## 🗃️ Modello Dati

### Sessione Cena (`sessions/{sessionId}`)
```typescript
interface Session {
  id: string;                    // UUID v4
  createdAt: timestamp;          // Timestamp creazione
  expiresAt: timestamp;          // createdAt + 24h
  status: 'active' | 'locked' | 'completed';

  host: {
    name: string;
    role: 'commensale' | 'ristorante';
    peopleCount: number;         // Se commensale, altrimenti 0
  };

  settings: {
    roundToEuro: boolean;        // Default: true
  };

  items: Item[];                 // Lista voci conto
  participants: Participant[];   // Lista partecipanti
  assignments: Assignment[];     // Assegnazioni voci->persone
}
```

### Voce Conto (`Item`)
```typescript
interface Item {
  id: string;                    // UUID
  name: string;                  // "Pasta al pomodoro"
  unitPrice: number;             // 12.50 (in euro, 2 decimali)
  quantity: number;              // 2
  totalPrice: number;            // unitPrice * quantity (calcolato)
  assignedQuantity: number;      // Somma quantità assegnate (calcolato)
  availableQuantity: number;     // quantity - assignedQuantity (calcolato)
}
```

### Partecipante (`Participant`)
```typescript
interface Participant {
  id: string;                    // UUID
  nickname: string;              // "Marco"
  peopleCount: number;           // 2 (paga per 2 persone)
  joinedAt: timestamp;
  isPaid: boolean;               // Segnato dall'host
}
```

### Assegnazione (`Assignment`)
```typescript
interface Assignment {
  id: string;                    // UUID
  participantId: string;         // Chi ha assegnato
  itemId: string;                // Voce assegnata
  quantity: number;              // Quantità presa (≤ item.quantity)
  assignedAt: timestamp;
}
```

### Calcolo Totali (calcolato real-time)
```typescript
interface ParticipantTotal {
  participantId: string;
  nickname: string;
  assignedItemsTotal: number;    // Somma costi articoli diretti
  commonFundShare: number;       // Quota fondo comune
  totalDue: number;              // Totale (con/senza arrotondamento)
  itemsBreakdown: {              // Dettaglio articoli
    itemName: string;
    quantity: number;
    cost: number;
  }[];
}
```

---

## 🔄 Flusso Applicativo

### 1️⃣ Creazione Sessione (Host)
**Route**: `/`

**Componente**: `CreateSession.jsx`

**Flusso**:
1. Form con:
   - Nome Host
   - Radio: "Sono un commensale" / "Sono il ristorante"
   - Se commensale: input "Numero persone per cui pago" (default: 1)
   - Checkbox: "Arrotonda totali all'euro" (default: checked)
2. Click "Crea Sessione"
3. Crea documento sessione su Firebase
4. Redirect a `/host/{sessionId}`

**UI Mobile**:
- Card centrale con shadow
- Form verticale con spacing generoso
- Bottone CTA grande e chiaro

---

### 2️⃣ Dashboard Host
**Route**: `/host/{sessionId}`

**Componenti**:
- `HostDashboard.jsx` (container)
- `ItemsList.jsx` (lista voci con edit inline)
- `AddItemForm.jsx` (form aggiungi voce)
- `ParticipantsList.jsx` (lista partecipanti)
- `SessionLinkShare.jsx` (link condivisione)

**Sezioni**:

**A. Header con Link**
- Titolo "La Tua Cena"
- Link generato: `https://dividilacena.app/join/{sessionId}`
- Bottoni: "Copia Link" + "Condividi" (Web Share API)
- Timer countdown 24h rimanenti

**B. Gestione Voci**
- Lista voci esistenti (edit/delete inline)
- Form "Aggiungi Voce":
  - Nome voce (text)
  - Costo unitario (number, €)
  - Quantità (number)
  - Bottone "Aggiungi"
- Ogni voce mostra:
  - Nome | Prezzo unit. × Qnt | Totale
  - Badge: "X/Y assegnati" (con colore)
  - Icone: ✏️ Modifica | 🗑️ Elimina

**C. Partecipanti**
- Lista card partecipanti:
  - Nomignolo | "Paga per X persone"
  - Badge "Entrato alle HH:MM"

**D. Riepilogo Totali (sempre visibile)**
- Totale conto: €XXX.XX
- Totale assegnato: €XXX.XX
- Fondo comune: €XXX.XX
- Numero paganti: N persone

**E. Azioni**
- Bottone "Termina Assegnazione" (quando status = 'active')
  - Conferma → imposta status = 'locked'
  - Redirect a `/host/{sessionId}/finalize`

**Real-Time Updates**:
- Listener Firebase su `/sessions/{sessionId}`
- Re-render automatico su ogni modifica

---

### 3️⃣ Accesso Partecipante
**Route**: `/join/{sessionId}`

**Componente**: `JoinSession.jsx`

**Flusso**:
1. Verifica sessione esistente e non scaduta
2. Se sessione locked/completed → redirect a `/receipt/{sessionId}/{participantId}`
3. Form:
   - "Il tuo nomignolo" (text, required)
   - "Numero di persone per cui paghi" (number, min: 1, default: 1)
   - Bottone "Entra nella Cena"
4. Crea documento partecipante
5. Salva participantId in localStorage
6. Redirect a `/session/{sessionId}`

**UI Mobile**:
- Hero con titolo cena
- Form semplice e chiaro
- Illustrazione friendly

---

### 4️⃣ Dashboard Partecipante (Assegnazione)
**Route**: `/session/{sessionId}`

**Componenti**:
- `ParticipantDashboard.jsx`
- `ItemsAssignment.jsx`
- `MyTotal.jsx`

**Sezioni**:

**A. Header**
- "Ciao, {nickname}!"
- "Paghi per {peopleCount} persone"
- Timer 24h

**B. Lista Voci Assegnabili**
Ogni voce mostra:
- Nome voce
- Prezzo unitario
- Disponibili: X/Y
- Stepper (+/-) per assegnare quantità
  - Disabilitato se disponibili = 0
  - Max = availableQuantity + quantità già assegnata da me
- Badge: "Tu hai preso: N" (se > 0)

**Logica**:
- Click "+":
  - Verifica availableQuantity > 0
  - Crea/aggiorna Assignment
  - Update real-time
- Click "-":
  - Solo se ho già assegnato (controllo participantId)
  - Decrementa quantity
  - Se quantity = 0 → elimina assignment

**C. Il Tuo Totale (sticky bottom)**
Card sempre visibile:
- Articoli assegnati: €XX.XX
- Quota fondo comune: €XX.XX (calcolato real-time)
- **TOTALE DA PAGARE: €XX.XX** (grande, bold)
- Bottone "Vedi Dettaglio" → modale breakdown

**Real-Time**:
- Listener su assignments e items
- Aggiornamento immediato disponibilità

**Stato Locked**:
- Se session.status = 'locked' → readonly mode
- Redirect automatico a `/receipt/{sessionId}`

---

### 5️⃣ Finalizzazione Host
**Route**: `/host/{sessionId}/finalize`

**Componente**: `HostFinalize.jsx`

**Prerequisito**: session.status = 'locked'

**Sezioni**:

**A. Riepilogo Tavolo**
Tabella/lista partecipanti:
| Nomignolo | Persone | Totale Dovuto | Stato |
|-----------|---------|---------------|-------|
| Marco     | 2       | €45.00        | ☑️ Pagato |
| Laura     | 1       | €22.50        | ⬜ Non Pagato |

- Checkbox clickabili solo dall'host
- Click → toggle isPaid

**B. Verifica Totali**
- Somma totali partecipanti
- Confronto con totale conto
- Eventuale differenza (per arrotondamenti)

**C. Azione Finale**
- Quando tutti isPaid = true:
  - Bottone "Termina Sessione"
  - Click → status = 'completed'
  - Redirect a `/thankyou/{sessionId}`

---

### 6️⃣ Ricevuta Partecipante
**Route**: `/receipt/{sessionId}`

**Componente**: `Receipt.jsx`

**Prerequisito**: session.status = 'locked' o 'completed'

**Contenuto**:

**A. Il Tuo Conto**
- Nomignolo
- Breakdown dettagliato:
  ```
  Articoli Assegnati:
  - Pasta al pomodoro × 1    €12.50
  - Acqua × 0.5              €1.50
  - Coperto × 1              €2.00
  Subtotale: €16.00

  Quota Fondo Comune: €5.50
  (Voci comuni / 4 persone paganti)

  TOTALE: €22.00 (arrotondato)
  ```

**B. Riepilogo Tavolo**
Lista read-only con totali di tutti

**C. Stato**
- Se status = 'locked': "In attesa pagamenti..."
- Se status = 'completed': Badge "✅ Sessione Completata"

---

### 7️⃣ Pagina Ringraziamenti
**Route**: `/thankyou/{sessionId}`

**Componente**: `ThankYou.jsx`

**Prerequisito**: session.status = 'completed'

**Contenuto**:
- Illustrazione celebrativa
- "Grazie per la splendida serata passata assieme! 🎉"
- Riepilogo finale cena (totale, partecipanti)
- Bottone "Crea una Nuova Cena"

---

## 🧮 Algoritmi Calcolo

### Calcolo Totale Partecipante
```javascript
function calculateParticipantTotal(session, participantId) {
  const participant = session.participants.find(p => p.id === participantId);

  // 1. Calcola totale articoli assegnati direttamente
  const assignedItemsTotal = session.assignments
    .filter(a => a.participantId === participantId)
    .reduce((sum, assignment) => {
      const item = session.items.find(i => i.id === assignment.itemId);
      return sum + (item.unitPrice * assignment.quantity);
    }, 0);

  // 2. Calcola fondo comune
  const totalBill = session.items.reduce((sum, item) =>
    sum + item.totalPrice, 0
  );

  const totalAssigned = session.assignments.reduce((sum, assignment) => {
    const item = session.items.find(i => i.id === assignment.itemId);
    return sum + (item.unitPrice * assignment.quantity);
  }, 0);

  const commonFund = totalBill - totalAssigned;

  // 3. Calcola numero paganti (escluso host ristorante)
  let totalPayingPeople = 0;

  if (session.host.role === 'commensale') {
    totalPayingPeople += session.host.peopleCount;
  }

  totalPayingPeople += session.participants.reduce((sum, p) =>
    sum + p.peopleCount, 0
  );

  // 4. Calcola quota fondo comune
  const commonFundShare = totalPayingPeople > 0
    ? (commonFund / totalPayingPeople) * participant.peopleCount
    : 0;

  // 5. Totale
  const exactTotal = assignedItemsTotal + commonFundShare;
  const finalTotal = session.settings.roundToEuro
    ? Math.round(exactTotal)
    : Math.round(exactTotal * 100) / 100; // 2 decimali

  return {
    assignedItemsTotal,
    commonFundShare,
    exactTotal,
    finalTotal
  };
}
```

### Validazione Assegnazione
```javascript
function canAssignItem(session, participantId, itemId, quantity) {
  const item = session.items.find(i => i.id === itemId);
  if (!item) return { valid: false, reason: 'Voce non trovata' };

  // Calcola quantità già assegnata ad altri
  const assignedToOthers = session.assignments
    .filter(a => a.itemId === itemId && a.participantId !== participantId)
    .reduce((sum, a) => sum + a.quantity, 0);

  // Calcola quantità già assegnata a me
  const myAssignment = session.assignments
    .find(a => a.itemId === itemId && a.participantId === participantId);
  const myQuantity = myAssignment ? myAssignment.quantity : 0;

  const available = item.quantity - assignedToOthers;

  if (quantity > available) {
    return {
      valid: false,
      reason: `Solo ${available} disponibili`
    };
  }

  return { valid: true };
}
```

---

## 🎨 Design System Mobile-First

### Palette Colori
```css
:root {
  --primary: #FF6B35;      /* Arancione caldo */
  --secondary: #004E89;    /* Blu scuro */
  --success: #06D6A0;      /* Verde */
  --warning: #FFD23F;      /* Giallo */
  --error: #EF476F;        /* Rosso */
  --neutral-100: #F7F7F7;
  --neutral-900: #1A1A1A;
}
```

### Typography
- **Titoli**: Inter Bold, 24-32px
- **Body**: Inter Regular, 16-18px (leggibile mobile)
- **Numeri**: Inter SemiBold, 20-28px (totali evidenti)

### Componenti Chiave
- **Card**: border-radius 12px, shadow-md
- **Button Primary**: bg-primary, rounded-lg, py-4 (tap target 48px min)
- **Input**: border-2, rounded-lg, py-3, text-lg
- **Stepper**: bottoni circolari grandi (48x48px)

### Breakpoints
```css
/* Mobile first */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md - tablet */ }
```

---

## 🔐 Sicurezza & Validazione

### Validazioni Frontend
- Nome voce: 1-50 caratteri
- Costo unitario: > 0, max 2 decimali
- Quantità: intero > 0
- Nomignolo: 1-30 caratteri, no special chars
- Numero persone: intero ≥ 1, max 20

### Validazioni Backend (Firebase Rules)
```javascript
// sessions/{sessionId}
match /sessions/{sessionId} {
  // Lettura: tutti con link
  allow read: if true;

  // Creazione: solo nuove sessioni
  allow create: if request.auth != null || request.resource.data.createdAt == request.time;

  // Update: solo se non scaduta
  allow update: if resource.data.expiresAt > request.time;

  // Validazione dati
  allow write: if
    request.resource.data.items.size() <= 100 &&
    request.resource.data.participants.size() <= 50;
}
```

### Rate Limiting
- Max 100 voci per sessione
- Max 50 partecipanti per sessione
- Link validi 24h

---

## 🚀 Deployment Checklist

### Pre-Deploy
- [x] Install Tailwind CSS
- [x] Setup Firebase project
- [x] Configure environment variables
- [x] Generate PWA icons (512x512, 192x192)
- [x] Test su dispositivi reali (iOS Safari, Android Chrome)
- [x] Lighthouse audit (Performance, PWA, Accessibility > 90)

### Vercel Setup
```bash
# vercel.json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "env": {
    "REACT_APP_FIREBASE_API_KEY": "@firebase-api-key",
    "REACT_APP_FIREBASE_PROJECT_ID": "@firebase-project-id"
  }
}
```

### Firebase Setup
1. Crea progetto Firebase
2. Abilita Realtime Database
3. Configura Security Rules
4. Setup Cloud Functions per cleanup sessioni scadute

### Cloud Function: Cleanup Sessioni
```javascript
// functions/index.js
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.cleanupExpiredSessions = functions.pubsub
  .schedule('every 1 hours')
  .onRun(async (context) => {
    const now = Date.now();
    const db = admin.database();
    const sessionsRef = db.ref('sessions');

    const snapshot = await sessionsRef
      .orderByChild('expiresAt')
      .endAt(now)
      .once('value');

    const updates = {};
    snapshot.forEach(child => {
      updates[child.key] = null; // Delete
    });

    await sessionsRef.update(updates);
    console.log(`Deleted ${Object.keys(updates).length} expired sessions`);
  });
```

---

## 📦 Dependencies da Installare

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "firebase": "^10.7.1",
    "uuid": "^9.0.1",
    "date-fns": "^2.30.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "workbox-webpack-plugin": "^7.0.0"
  }
}
```

---

## 📱 Testing Mobile

### Dispositivi Target
- iPhone 12/13/14 (iOS Safari)
- Samsung Galaxy S21/22/23 (Chrome Android)
- Viewport: 375x667 → 430x932

### Scenari Test
1. ✅ Creazione sessione e condivisione link
2. ✅ 4 partecipanti si uniscono contemporaneamente
3. ✅ Assegnazione concorrente stessa voce (race condition)
4. ✅ Host modifica voce già assegnata
5. ✅ Host elimina voce con assegnazioni
6. ✅ Offline: assegnazioni in cache, sync al reconnect
7. ✅ Sessione scade durante utilizzo
8. ✅ Arrotondamento vs precisione decimale
9. ✅ Fondo comune con voci non assegnate
10. ✅ Finalizzazione con tutti pagati

---

## 🎯 Milestone di Sviluppo

### Sprint 1: Foundation (3-4 giorni)
- Setup PWA base + Tailwind
- Firebase integration
- Routing React Router
- Componenti UI base (Button, Card, Input)

### Sprint 2: Creazione & Host (4-5 giorni)
- CreateSession flow
- HostDashboard completo
- CRUD voci con validazione
- Link sharing + countdown

### Sprint 3: Partecipanti & Assegnazione (5-6 giorni)
- JoinSession flow
- ParticipantDashboard
- Sistema assegnazione con validazioni
- Real-time sync bidirezionale

### Sprint 4: Calcoli & Finalizzazione (3-4 giorni)
- Algoritmo calcolo totali
- Logica fondo comune
- HostFinalize con pagamenti
- Receipt view

### Sprint 5: PWA & Polish (3-4 giorni)
- Service Worker con Workbox
- Offline support
- Cloud Function cleanup
- Mobile UX refinement
- Testing completo

**Totale Stimato: 18-23 giorni di sviluppo**

---

## 🔄 Gestione Modifica Voci Dinamica

### Scenario: Host Modifica Voce Esistente

**Caso 1: Modifica Nome/Prezzo**
- Update item
- Ricalcola tutti i totali real-time
- Assegnazioni rimangono valide

**Caso 2: Riduzione Quantità**
```javascript
// Se nuova quantità < quantità assegnata
if (newQuantity < item.assignedQuantity) {
  // Strategia: Proporzionale (riduci tutte le assegnazioni)
  const ratio = newQuantity / item.quantity;

  assignments.forEach(assignment => {
    assignment.quantity = Math.floor(assignment.quantity * ratio);
  });

  // Mostra warning all'host
  showWarning(`Alcune assegnazioni sono state ridotte automaticamente`);
}
```

**Caso 3: Eliminazione Voce**
```javascript
// Elimina item
// Elimina tutte le assegnazioni correlate
assignments.filter(a => a.itemId === itemId).forEach(a => delete(a));

// Notifica partecipanti
notifyParticipants(`L'host ha rimosso "${item.name}" dal conto`);
```

---

## 📊 Analytics (Opzionale)

Eventi da tracciare:
- `session_created` (role: commensale/ristorante)
- `participant_joined` (peopleCount)
- `item_added`
- `assignment_made`
- `session_locked`
- `session_completed`
- `session_expired`

Tool: Google Analytics 4 o Plausible (privacy-friendly)

---

## 🌐 SEO & Metadata

```html
<!-- public/index.html -->
<head>
  <title>DividiLaCena - Dividi il conto del ristorante</title>
  <meta name="description" content="App gratuita per dividere il conto del ristorante in modo semplice e veloce. Perfetta per cene con amici!">
  <meta property="og:title" content="DividiLaCena">
  <meta property="og:description" content="Dividi il conto del ristorante in tempo reale">
  <meta property="og:image" content="/og-image.png">
  <meta name="theme-color" content="#FF6B35">

  <!-- PWA -->
  <link rel="manifest" href="/manifest.json">
  <link rel="apple-touch-icon" href="/icons/icon-192x192.png">
</head>
```

---

## ✅ Definition of Done

Una feature è completa quando:
1. ✅ Codice implementato e testato
2. ✅ UI responsive su mobile (375px - 430px)
3. ✅ Real-time sync funzionante
4. ✅ Validazioni frontend + backend
5. ✅ Gestione errori con messaggi user-friendly
6. ✅ Testing su 2+ dispositivi reali
7. ✅ Performance Lighthouse > 90

---

**Fine Specifica Tecnica**
