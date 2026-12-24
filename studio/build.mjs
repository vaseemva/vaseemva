// Draws everything into ../assets. The last piece needs GITHUB_TOKEN; without it the others are still drawn.
await import('./hero.mjs');
await import('./flow.mjs');
await import('./passbook.mjs');
await import('./notes.mjs');
await import('./ticker.mjs');
if (process.env.GITHUB_TOKEN) await import('./live.mjs');
else console.log('Skipped coin city: GITHUB_TOKEN is not set');
