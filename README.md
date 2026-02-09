# Node.js Webserver met PrettyLog

Een eenvoudige Node.js webserver gebouwd met Express.js en PrettyLog voor gestructureerde logging.

## Features

- 🚀 Express.js webserver
- 📝 PrettyLog integratatie voor mooie logging
- 🎨 HTML interface met Bootstrap styling
- 📡 REST API endpoint
- ⚡ Lightweight en snel

## Installatie

1. Clone de repository
2. Installeer dependencies:
```bash
npm install
```

3. Start de server:
```bash
npm start
```

## Gebruik

De server draait standaard op `http://localhost:3000`

### Endpoints:

- **GET /** - Homepage met overzicht
- **GET /about** - About pagina
- **GET /api/status** - JSON API status endpoint

## Dependencies

- **express** - Web framework
- **pretty-log** - Gestructureerde logging

## Logging

De server logt alle verzoeken met PrettyLog:
- ✅ Succesvolle requests
- ⚠️ Waarschuwingen (bijv. 404 errors)
- 📨 Verzoek informatie

## Project Structuur

```
NODE_JS/
├── server.js      (Main server file)
├── package.json   (Configuratie)
├── README.md      (Dit bestand)
└── .gitignore     (Git configuratie)
```

## Toekomstige uitbreidingen

- Database integratie
- Authenticatie
- WebSocket support
- More API endpoints

## Author

School project - Leerjaar 3
