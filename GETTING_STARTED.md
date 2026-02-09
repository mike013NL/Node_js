# 🚀 Startup Guide - Node.js Webserver

## Snel Starten

### 1. Server Starten (Lokaal)

In PowerShell of Command Prompt, navigeer naar het project:

```bash
cd "c:\MAMP\htdocs\leerjaar_3\NODE_JS"
npm start
```

**Output:**
```
✅ SUCCESS: 🚀 Server is gestart op http://localhost:3000
✅ SUCCESS: ⏱️ Server is actief en klaar voor verzoeken...
```

### 2. Server Testen

Open je browser en ga naar:
- **Homepage:** http://localhost:3000
- **About Pagina:** http://localhost:3000/about
- **API Status:** http://localhost:3000/api/status

### 3. Server Stoppen

Druk op `Ctrl + C` in de terminal waar de server draait.

---

## 📝 Logging

De server logt alle verzoeken automatisch met kleurcodes:

```
📨 INFO: GET /
✅ SUCCESS: ✅ Homepage geladen
📨 INFO: GET /about
✅ SUCCESS: ✅ About pagina geladen
📨 INFO: GET /api/status
✅ SUCCESS: ✅ API status gecontroleerd
```

---

## 📦 Project Structuur

```
NODE_JS/
├── .git/              (Git repository)
├── .gitignore         (Git ignore rules)
├── node_modules/      (Installed packages)
├── server.js          (Main server file mit Logging)
├── package.json       (Project configuration)
├── package-lock.json  (Dependency lock)
├── README.md          (Project documentation)
└── GETTING_STARTED.md (This file)
```

---

## 🔧 Installatie van Scratch

Mocht je dit project opnieuw opzetten:

```bash
# 1. Dependencies installeren
npm install

# 2. Server starten
npm start
```

---

## 🌐 Deployment naar Webserver

Voor productie deployment naar een echte webserver:

1. **VPS/Cloud Server:** Upload files via SFTP
2. **Install Node.js + npm** op de server
3. **Run:** `npm install && npm start`
4. **Process Manager:** Gebruik `pm2` voor background execution
   ```bash
   npm install -g pm2
   pm2 start server.js
   pm2 save
   ```

---

## 📊 API Documentation

### GET /
Retourneert de homepage HTML.

### GET /about
Retourneert de about pagina HTML.

### GET /api/status
Retourneert JSON status:
```json
{
  "status": "online",
  "timestamp": "2026-02-09T...",
  "server": "Node.js + Express + Chalk Logging",
  "uptime": 123.45
}
```

---

## 🛠️ Development

### Ontwikkelingsmodus starten:
```bash
npm run dev
```

### Dependencies toevoegen:
```bash
npm install <package-name>
```

### Dependencies verwijderen:
```bash
npm uninstall <package-name>
```

---

## 🔒 Security Notes

- Server is standaard op `localhost:3000` (alleen voor lokaal gebruik)
- Voor productie: firewall configureren, SSL enablen
- Environment variables gebruiken voor gevoelige data

---

## 📚 Gebruikte Technologieën

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Chalk** - Terminal string styling (logging)
- **Git** - Version control

---

## 🐛 Troubleshooting

### Port 3000 is al in gebruik?
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# of verander PORT in server.js
```

### npm install fails?
```bash
npm cache clean --force
npm install
```

### Server start niet?
Zorg dat Node.js en npm geïnstalleerd zijn:
```bash
node --version
npm --version
```

---

## 📝 Notes

Dit is een educatief project voor leerling. Voor productie moeten extra security measures worden ingesteld.

**Gemaakt:** Februari 2026
**Framework:** Express.js
**Logging:** Chalk
