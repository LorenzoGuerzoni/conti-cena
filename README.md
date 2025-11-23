# 🍽️ DividiLaCena

Progressive Web App per dividere il conto del ristorante in modo semplice, veloce e intelligente.

## 📱 Caratteristiche

- ✅ **Real-time Sync**: Aggiornamenti istantanei per tutti i partecipanti
- ✅ **Mobile-First**: Ottimizzato per smartphone
- ✅ **PWA**: Installabile come app nativa
- ✅ **Offline Support**: Funziona anche senza connessione
- ✅ **Smart Calculation**: Calcolo automatico con fondo comune
- ✅ **24h Sessions**: Link temporanei che scadono automaticamente

## 🚀 Setup Rapido

### 1. Installa Dipendenze

```bash
npm install
```

### 2. Configura Firebase

1. Vai su [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuovo progetto
3. Abilita **Realtime Database**
4. Vai su Project Settings > Your Apps
5. Copia le credenziali

### 3. Crea File `.env.local`

Crea un file `.env.local` nella root del progetto:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
REACT_APP_FIREBASE_DATABASE_URL=https://your_project_id-default-rtdb.firebaseio.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 4. Configura Firebase Security Rules

Nel Firebase Console > Realtime Database > Rules, imposta:

```json
{
  "rules": {
    "sessions": {
      "$sessionId": {
        ".read": true,
        ".write": true,
        ".validate": "newData.hasChildren(['id', 'createdAt', 'expiresAt', 'status', 'host', 'settings'])"
      }
    }
  }
}
```

⚠️ **IMPORTANTE**: Queste regole sono per sviluppo. Per produzione, implementa regole più restrittive.

### 5. Avvia l'App

```bash
npm start
```

L'app sarà disponibile su `http://localhost:3000`

## 📦 Build per Produzione

```bash
npm run build
```

## 🌐 Deploy su Vercel

1. Installa Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

3. Aggiungi le variabili d'ambiente su Vercel:
   - Vai su Project Settings > Environment Variables
   - Aggiungi tutte le variabili `REACT_APP_FIREBASE_*`

## 🏗️ Struttura Progetto

```
conti-cena/
├── public/
│   ├── index.html
│   └── manifest.json          # PWA manifest
├── src/
│   ├── components/
│   │   └── ui/               # Componenti UI riutilizzabili
│   ├── firebase/
│   │   ├── config.js         # Configurazione Firebase
│   │   └── database.js       # Funzioni database
│   ├── pages/
│   │   ├── CreateSession.jsx # Crea sessione
│   │   ├── HostDashboard.jsx # Dashboard host (TODO)
│   │   ├── JoinSession.jsx   # Unisciti (TODO)
│   │   └── ...
│   ├── utils/
│   │   ├── calculations.js   # Logica calcoli
│   │   ├── validators.js     # Validazioni
│   │   └── sessionHelpers.js # Helper sessioni
│   ├── App.js               # Router principale
│   ├── index.js
│   └── index.css
├── .env.local              # Credenziali Firebase (NON committare!)
├── .env.example            # Template environment
├── package.json
└── tailwind.config.js      # Configurazione Tailwind
```

## 🎨 Design System

### Colori

- **Primary**: `#FF6B35` (Arancione)
- **Secondary**: `#004E89` (Blu)
- **Success**: `#06D6A0` (Verde)
- **Warning**: `#FFD23F` (Giallo)
- **Error**: `#EF476F` (Rosso)

### Font

- **Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

## 📝 Roadmap

### ✅ Sprint 1 (Completato)
- [x] Setup PWA base + Tailwind
- [x] Firebase integration
- [x] Routing React Router
- [x] Componenti UI base
- [x] CreateSession page

### 🔄 Sprint 2 (In Corso)
- [ ] HostDashboard completo
- [ ] Gestione voci (CRUD)
- [ ] Link sharing + countdown
- [ ] Real-time updates

### 📋 Sprint 3 (Prossimo)
- [ ] JoinSession flow
- [ ] ParticipantDashboard
- [ ] Sistema assegnazione
- [ ] Validazioni

### 📋 Sprint 4
- [ ] Calcoli finali
- [ ] Finalizzazione
- [ ] Receipt view
- [ ] Thank you page

### 📋 Sprint 5
- [ ] Service Worker
- [ ] Offline support
- [ ] Cloud Functions cleanup
- [ ] Testing completo

## 🤝 Contribuire

Questo progetto è in sviluppo attivo. Per contribuire:

1. Fork il repository
2. Crea un branch (`git checkout -b feature/nuova-feature`)
3. Commit le modifiche (`git commit -m 'Add nuova feature'`)
4. Push al branch (`git push origin feature/nuova-feature`)
5. Apri una Pull Request

## 📄 Licenza

MIT License - vedi LICENSE per dettagli

## 📞 Supporto

Per domande o problemi, apri una issue su GitHub.

---

**Made with ❤️ for Italian foodies**
