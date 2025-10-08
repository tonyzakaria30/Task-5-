export class LoginPage {
  emailInput = 'input[id="email"]';
  continueBtn = 'button[type="submit"]';
  passwordInput = 'input[placeholder="Password"]';
  errorBanner = '//span[@class="block w-full text-r14 text-secondary-red-400 my-4 text-left"]';

  visit(baseUrl, loginPath = '/login') {
    cy.visit(`${baseUrl}${loginPath}`);
    cy.acceptCookiesIfPresent();
    cy.url().should('include', '/login');
    cy.get(this.emailInput, { timeout: 20000 }).should('be.visible');
    return this;
  }

  typeEmail(email) {
    cy.get(this.emailInput).clear().type(email);
    return this;
  }

  clickContinue() {
    cy.get(this.continueBtn).should('be.enabled').click();
    return this;
  }

  typePasswordAndSubmit(pwd) {
    cy.get(this.passwordInput, { timeout: 20000 }).should('be.visible').clear().type(pwd, { log: false });
    cy.get(this.continueBtn).should('be.enabled').click();
    return this;
  }

  expectError() {
  cy.get(this.errorBanner, { timeout: 10000 })
    .should('contain', 'Please verify your credentials. The password entered is incorrect.');
}

}
