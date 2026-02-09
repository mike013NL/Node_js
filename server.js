const express = require('express');
const chalk = require('chalk');

// Initialize Express app
const app = express();
const PORT = 3000;

// Custom PrettyLog functions using Chalk
const log = {
  info: (msg) => console.log(chalk.blue('[INFO]'), msg),
  success: (msg) => console.log(chalk.green('[SUCCESS]'), msg),
  warn: (msg) => console.log(chalk.yellow('[WARN]'), msg),
  error: (msg) => console.log(chalk.red('[ERROR]'), msg)
};

// Middleware
app.use(express.json());

// Custom logging middleware
app.use((req, res, next) => {
  log.info(`${req.method} ${req.path}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  log.success('Homepage accessed');
  res.send(`
    <!DOCTYPE html>
    <html lang="nl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Node.js Webserver</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        
        .container {
          background-color: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          max-width: 700px;
          width: 100%;
        }
        
        h1 {
          color: #333;
          margin-bottom: 20px;
          font-size: 2.5em;
        }
        
        p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 30px;
          font-size: 1.1em;
        }
        
        .section {
          background-color: #f8f9ff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          border-left: 5px solid #667eea;
        }
        
        .section h3 {
          color: #667eea;
          margin-bottom: 15px;
          font-size: 1.3em;
        }
        
        ul {
          list-style: none;
          padding-left: 20px;
        }
        
        li {
          margin-bottom: 10px;
          color: #555;
          font-size: 1em;
        }
        
        li:before {
          content: "▸ ";
          color: #667eea;
          font-weight: bold;
          margin-right: 8px;
        }
        
        a {
          color: #667eea;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        
        a:hover {
          color: #764ba2;
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Node.js Webserver</h1>
        <p>Welkom op deze eenvoudige Node.js webserver, gebouwd met Express.js en voorzien van professionele logging.</p>
        
        <div class="section">
          <h3>Beschikbare Endpoints</h3>
          <ul>
            <li><a href="/">homepage</a> - Welkomstpagina</li>
            <li><a href="/about">about</a> - Informatie over deze server</li>
            <li><a href="/api/status">api/status</a> - JSON status informatie</li>
          </ul>
        </div>
        
        <div class="section">
          <h3>Technologie Stack</h3>
          <ul>
            <li>Node.js - JavaScript runtime</li>
            <li>Express.js - Web framework</li>
            <li>Chalk - Gestructureerde logging</li>
          </ul>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/about', (req, res) => {
  log.success('About page accessed');
  res.send(`
    <!DOCTYPE html>
    <html lang="nl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Over Deze Server</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        
        .container {
          background-color: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          max-width: 700px;
          width: 100%;
        }
        
        h1 {
          color: #333;
          margin-bottom: 20px;
          font-size: 2.5em;
        }
        
        p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 20px;
          font-size: 1.1em;
        }
        
        .nav {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 2px solid #f0f0f0;
        }
        
        a {
          color: #667eea;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          display: inline-block;
        }
        
        a:hover {
          color: #764ba2;
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Over Deze Server</h1>
        <p>Dit is een eenvoudige Node.js webserver, gebouwd met Express.js als framework.</p>
        <p>De server maakt gebruik van Chalk voor duidelijke en geformatteerde logging in de console van alle inkomende verzoeken en server activiteiten.</p>
        <p>Dit project demonstreert de basis functies van een moderne Node.js applicatie, inclusief routing, middleware, en professionele logging.</p>
        
        <div class="nav">
          <a href="/">Terug naar homepage</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/api/status', (req, res) => {
  log.success('API status retrieved');
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    server: 'Node.js + Express + Chalk Logging',
    uptime: process.uptime()
  });
});

// Error handling for 404
app.use((req, res) => {
  log.warn(`404 Not Found: ${req.path}`);
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="nl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>404 - Pagina Niet Gevonden</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        
        .container {
          background-color: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          max-width: 700px;
          width: 100%;
          text-align: center;
        }
        
        .error-code {
          font-size: 5em;
          color: #e74c3c;
          font-weight: bold;
          margin-bottom: 10px;
        }
        
        h1 {
          color: #333;
          margin-bottom: 20px;
          font-size: 2em;
        }
        
        p {
          color: #666;
          line-height: 1.8;
          font-size: 1.1em;
          margin-bottom: 30px;
        }
        
        a {
          display: inline-block;
          color: white;
          background-color: #667eea;
          text-decoration: none;
          padding: 12px 30px;
          border-radius: 5px;
          font-weight: 500;
          transition: background-color 0.3s ease;
        }
        
        a:hover {
          background-color: #764ba2;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="error-code">404</div>
        <h1>Pagina Niet Gevonden</h1>
        <p>De pagina die je zoekt bestaat niet of is verplaatst.</p>
        <a href="/">Terug naar homepage</a>
      </div>
    </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () => {
  log.success(`Server started on http://localhost:${PORT}`);
  log.info(`Server is running and ready to accept requests...`);
});
