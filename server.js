// Startup file for cPanel's "Setup Node.js App". Run `npm run build` before starting.
// Elsewhere, `npm start` does the same job.
const { createServer } = require('http');
const next = require('next');

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(process.env.PORT || 3000);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
