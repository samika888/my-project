const express = require('express');
const app = express();
const PORT = 8033;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Samika Khadka</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Arial', sans-serif;
            background: #0f0f0f;
            color: white;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
          }
          h1 { color: #00d4ff; font-size: 3rem; margin-bottom: 10px; }
          p { color: #aaa; font-size: 1.2rem; margin: 5px 0; }
          .badge {
            margin-top: 20px;
            background: #00d4ff22;
            border: 1px solid #00d4ff;
            padding: 10px 25px;
            border-radius: 999px;
            color: #00d4ff;
            font-size: 1rem;
          }
        </style>
      </head>
      <body>
        <h1>🚀 Samika Khadka</h1>
        <p>Roll No: 33 | Port: 8033</p>
        <p>BCA — College Project</p>
        <div class="badge">✅ Deployed with CI/CD via GitHub Actions</div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => console.log('🚀 Server running on port ' + PORT));