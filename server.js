const express = require('express');
const chalk = require('chalk');

// Initialize Express app
const app = express();
const PORT = 3000;

// Custom PrettyLog functions using Chalk
const log = {
  info: (msg) => console.log(chalk.blue('ℹ️  INFO:'), msg),
  success: (msg) => console.log(chalk.green('✅ SUCCESS:'), msg),
  warn: (msg) => console.log(chalk.yellow('⚠️  WARN:'), msg),
  error: (msg) => console.log(chalk.red('❌ ERROR:'), msg)
};

// Middleware
app.use(express.json());

// Custom logging middleware
app.use((req, res, next) => {
  log.info(`📨 ${req.method} ${req.path}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  log.success('✅ Homepage geladen');
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Node.js Webserver</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 50px; background-color: #f5f5f5; }
        .container { background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 600px; }
        h1 { color: #333; }
        p { color: #666; line-height: 1.6; }
        .info { background-color: #e3f2fd; padding: 15px; border-left: 4px solid #2196F3; margin: 20px 0; }
        a { color: #2196F3; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🎉 Welkom op de Node.js Webserver!</h1>
        <p>Deze server is gemaakt met <strong>Express.js</strong> en voorzien van <strong>PrettyLog</strong> logging.</p>
        
        <div class="info">
          <h3>📝 Beschikbare endpoints:</h3>
          <ul>
            <li><a href="/">GET /</a> - Homepage</li>
            <li><a href="/about">GET /about</a> - About pagina</li>
            <li><a href="/api/status">GET /api/status</a> - API status</li>
          </ul>
        </div>
        
        <div class="info">
          <h3>🔧 Technologie:</h3>
          <ul>
            <li>Node.js runtime</li>
            <li>Express.js webframework</li>
            <li>PrettyLog voor gestructureerde logging</li>
          </ul>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/about', (req, res) => {
  log.success('✅ About pagina geladen');
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>About</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 50px; background-color: #f5f5f5; }
        .container { background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 600px; }
        h1 { color: #333; }
        a { color: #2196F3; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>📌 Over deze server</h1>
        <p>Dit is een eenvoudige Node.js webserver, gebouwd met Express.js.</p>
        <p>De server gebruikt PrettyLog voor duidelijke en geformatteerde logging van alle verzoeken.</p>
        <a href="/">← Terug naar home</a>
      </div>
    </body>
    </html>
  `);
});

app.get('/api/status', (req, res) => {
  log.success('✅ API status gecontroleerd');
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    server: 'Node.js + Express + PrettyLog',
    uptime: process.uptime()
  });
});

// Error handling for 404
app.use((req, res) => {
  log.warn(`⚠️ 404 Not Found: ${req.path}`);
  res.status(404).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>404 - Niet gevonden</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 50px; background-color: #f5f5f5; }
        .container { background-color: white; padding: 30px; border-radius: 8px; text-align: center; }
        h1 { color: #f44336; }
        a { color: #2196F3; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>404 - Pagina niet gevonden</h1>
        <p>De pagina die je zoekt bestaat niet.</p>
        <a href="/">← Terug naar home</a>
      </div>
    </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () => {
  log.success(`🚀 Server is gestart op http://localhost:${PORT}`);
  log.info(`⏱️ Server is actief en klaar voor verzoeken...`);
});
