// Cookie banner acceptance helper (best-effort)
Cypress.Commands.add('acceptCookiesIfPresent', () => {
  const selectors = [
    'button:contains("Accept")',
    '[data-testid="onetrust-accept-btn-handler"]',
    '#onetrust-accept-btn-handler',
    'button:contains("I agree")'
  ];
  selectors.forEach(sel => {
    cy.get('body').then($b => {
      if ($b.find(sel).length) cy.wrap($b).find(sel).first().click({ force: true });
    });
  });
});
