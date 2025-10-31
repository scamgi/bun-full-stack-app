const App = require('./src/App').default;
const React = require('react');
const ReactDOMServer = require('react-dom/server');

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    // Serve static files from the 'public' directory
    if (url.pathname.startsWith('/public/')) {
      const filePath = `.${url.pathname}`;
      const file = Bun.file(filePath);
      return new Response(file);
    }

    // API endpoint
    if (url.pathname === '/api/hello') {
      return new Response(JSON.stringify({ message: 'Hello from the Bun server!' }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }
    
    // Server-side render the React app
    if (url.pathname === '/') {
        const appHtml = ReactDOMServer.renderToString(<App />);
        const html = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Bun Full-Stack App</title>
            </head>
            <body>
                <div id="root">${appHtml}</div>
                <script src="/public/index.js"></script>
            </body>
            </html>
        `;
        return new Response(html, {
            headers: { 'Content-Type': 'text/html' },
        });
    }

    // Handle 404
    return new Response('Not Found', { status: 404 });
  },
});

console.log(`Listening on http://localhost:${server.port}`);