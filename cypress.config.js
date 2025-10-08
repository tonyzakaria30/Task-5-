const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://accounts.evernote.com',
    viewportWidth: 1440,
    viewportHeight: 900,
    defaultCommandTimeout: 20000,
    video: false,
    setupNodeEvents(on, config) {
      // Node-side hooks (none needed)
      return config;
    },
  },
});
