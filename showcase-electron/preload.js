// Preload runs in a privileged context between Electron and the web app.
// Keep this minimal. Do not expose Node.js APIs to the renderer.
window.addEventListener('DOMContentLoaded', () => {
  // Reserved for any future bridge needs (e.g. hardware events -> web app)
});
