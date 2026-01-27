# ✨ Parfumuri VsV - Platformă E-Commerce

O aplicație web de tip **Full Stack** dedicată comercializării de parfumuri exclusiviste. Proiectul include un Frontend responsiv construit cu Vue 3 și un Backend robust bazat pe Node.js și Firebase Firestore.

🔗 **Demo Live:**
- **Frontend (Vercel):** https://parfumuri-defhuhvae-vladut26s-projects.vercel.app/

---

## 🚀 Tehnologii Utilizate

### Frontend (Client)
- **Framework:** Vue.js 3 (Composition API)
- **Build Tool:** Vite
- **State Management:** Pinia
- **Styling:** Tailwind CSS + DaisyUI
- **HTTP Client:** Axios
- **Routing:** Vue Router

### Backend (Server)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** Google Firestore (NoSQL)
- **Authentication:** JWT / Firebase Admin SDK
- **Logging:** Morgan

---

## ✅ Funcționalități Implementate

### 1. Utilizatori & Autentificare
- Înregistrare și Autentificare utilizatori.
- Protecție rute (Middleware) pe Backend.
- Gestionarea sesiunii utilizatorului în Frontend (Pinia + LocalStorage).
- Roluri: Utilizator normal vs. Administrator.

### 2. Produse & Navigare
- Listare dinamică a produselor din baza de date.
- **Search în timp real:** Filtrare instantanee a produselor după nume.
- **Paginare:** Funcționalitate "Load More" pentru încărcarea eficientă a produselor.
- Detalii produs (Modal/Pagină dedicată).
- Design complet **Responsive** (Mobile, Tablet, Desktop).

### 3. Administrare (Back-office)
- Adăugare produse noi (Create).
- Editare detalii produse (Update).
- Ștergere produse (Delete).
- *Notă:* Aceste funcții sunt vizibile doar pentru utilizatorii cu drepturi de administrator.

### 4. Bază de Date & Seeding
- Structură NoSQL optimizată în Firestore.
- **Script de populare (Seed):** Șterge automat datele vechi și generează produse noi cu imagini reale (via Unsplash API) și date simulate.

---
