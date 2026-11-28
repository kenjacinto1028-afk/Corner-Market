'use strict';

const { readFile } = require('node:fs/promises');
const { createServer } = require('node:http');
const { networkInterfaces } = require('node:os');
const { join } = require('node:path');

const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/stocked-save.html', ['stocked-save.html', 'text/html; charset=utf-8']],
  ['/stockroom-save.html', ['stockroom-save.html', 'text/html; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
  ['/sound.js', ['sound.js', 'text/javascript; charset=utf-8']],
  ['/game.js', ['game.js', 'text/javascript; charset=utf-8']],
  ['/market.png', ['market.png', 'image/png']],
  ['/corner-market-storefront.jpg', ['corner-market-storefront.jpg', 'image/jpeg']],
  ['/corner-market-characters.png', ['corner-market-characters.png', 'image/png']],
  ['/portraits-v2.png', ['portraits-v2.png', 'image/png']],
  ['/grocer-looks.png', ['grocer-looks.png', 'image/png']],
  ['/filipino-grocer-looks.png', ['filipino-grocer-looks.png', 'image/png']],
  ['/supplier-tala.png', ['supplier-tala.png', 'image/png']],
  ['/supplier-belen.png', ['supplier-belen.png', 'image/png']],
  ['/supplier-tala-v2.png', ['supplier-tala-v2.png', 'image/png']],
  ['/supplier-belen-v2.png', ['supplier-belen-v2.png', 'image/png']],
  ['/supplier-portraits.png', ['supplier-portraits.png', 'image/png']],
]);
const port = Number(process.argv[2] || 8080);
const server = createServer(async (request, response) => {
  const asset = files.get(request.url.split('?')[0]);
  if (!asset || !['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(404).end('Page not found');
    return;
  }
  try {
    const [file, type] = asset;
    const content = await readFile(join(__dirname, file));
    response.writeHead(200, { 'Content-Type': type, 'Content-Length': content.length });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    response.writeHead(500).end('Could not read the game file');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`This computer: http://localhost:${server.address().port}`);
  for (const addresses of Object.values(networkInterfaces())) {
    for (const address of addresses) {
      if (address.family === 'IPv4' && !address.internal) {
        console.log(`Phone on the same network: http://${address.address}:${server.address().port}`);
      }
    }
  }
});
