export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page did not load | Axterion</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 17px/1.6 Inter, system-ui, sans-serif; background: #0b1f3a; color: #fff; display: grid; align-items: center; min-height: 100vh; margin: 0; padding: 2rem; box-sizing: border-box; }
      .message { max-width: 40rem; margin: 0 auto; width: 100%; }
      h1 { font: 500 clamp(2rem, 6vw, 3.25rem)/1.1 Poppins, system-ui, sans-serif; letter-spacing: -0.03em; margin: 0 0 1rem; }
      p { color: #b6c3d8; margin: 0 0 2rem; }
      .actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }
      a, button { padding: 0.8rem 1.4rem; border-radius: 2px; font: inherit; font-weight: 500; cursor: pointer; text-decoration: none; color: #fff; border: 1px solid transparent; }
      .primary { background: #1166ff; }
      .secondary { border-color: rgba(255, 255, 255, 0.4); }
    </style>
  </head>
  <body>
    <div class="message">
      <h1>This page did not load</h1>
      <p>Something went wrong on our side. Try again in a moment.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go to the homepage</a>
      </div>
    </div>
  </body>
</html>`;
}
