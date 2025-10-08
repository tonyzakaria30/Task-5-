// Load custom commands
import './commands'

// Ignore frontend React/Okta errors to keep tests flowing
Cypress.on('uncaught:exception', () => false);
