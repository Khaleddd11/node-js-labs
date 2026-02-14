const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/style.css') {
    const cssPath = path.join(__dirname, 'public', 'style.css');

    fs.readFile(cssPath, (err, css) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Error loading CSS');
      }
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(css);
    });

    return;
  }

  if (method === 'GET' && url === '/astronomy.jpg') {
    const imgPath = path.join(__dirname, 'public', 'astronomy.jpg');

    fs.readFile(imgPath, (err, img) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Astronomy image not found');
      }
      res.writeHead(200, { 'Content-Type': 'image/jpeg' });
      res.end(img);
    });

    return;
  }

  if (method === 'GET' && url === '/serbal.jpg') {
    const imgPath = path.join(__dirname, 'public', 'serbal.jpg');

    fs.readFile(imgPath, (err, img) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Serbal image not found');
      }
      res.writeHead(200, { 'Content-Type': 'image/jpeg' });
      res.end(img);
    });

    return;
  }


  if (method === 'GET' && url === '/') {
    const filePath = path.join(__dirname, '../node-lab1/inventory.json');

    let  data = '';
    const stream = fs.createReadStream(filePath, 'utf-8');

    stream.on('data', chunk => {
        data += chunk;
    });

    stream.on('end', () => {
      const inventory = JSON.parse(data);

      const itemsHtml = inventory
        .map(item => `
          <li>
            <strong>${item.name}</strong><br/>
            Quantity: ${item.quantity}<br/>
            Category: ${item.category}
          </li>
        `)
        .join('');

      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Home - Inventory</title>
            <link rel="stylesheet" href="/styles.css">
          </head>
          <body>
            <h1>Inventory List</h1>
            <ul>${itemsHtml}</ul>
          </body>
        </html>
      `;

      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
    });

  } else if (method === 'GET' && url === '/astronomy') {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Astronomy Page</title>
          <link rel="stylessheet" href="/style.css">
        </head>
        <body>
          <h1>Astronomy</h1>

          <img src="/astronomy.jpg" alt="Astronomy image" />

          <p style="text-align:center;">
            Astronomy is the study of space, stars, planets, and galaxies.
          </p>
          <p style="text-align:center;">
            Scientists use it to understand how the universe formed and evolves.
          </p>
        </body>
      </html>
    `;

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);

  } else if (method === 'GET' && url === '/serbal') {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Serbal Page</title>
          <link rel="stylesheet" href="/style.css">
        </head>
        <body>
          <h1>Serbal</h1>

          <img src="/serbal.jpg" alt="Serbal image" />

          <p style="text-align:center;">
            This page shows a photo from Sinai, Egypt.
          </p>
          <p style="text-align:center;">
            It highlights the mountain scenery and sunlight.
          </p>
        </body>
      </html>
    `;

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);

  } else {
    // -------- Page Four: 404 (simple html) --------
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>404 Page Not Found</title>
        </head>
        <body style="font-family: Arial; text-align: center; padding: 50px;">
          <h1 style="color: red; font-size: 50px;">404</h1>
          <h2>Page Not Found</h2>
          <p>The page you are looking for does not exist.</p>
        </body>
      </html>
    `;

    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end(html);
  }
});

server.listen(5005, () => {
  console.log('Server running at http://localhost:5005');
});
