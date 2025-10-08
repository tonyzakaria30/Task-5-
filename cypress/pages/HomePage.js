export class HomePage {
  newNoteBtn = '[data-testid="new-note-button"]';
  userMenuBtn = '[data-testid="user-menu"]';

  assertLoaded() {
    cy.get(this.newNoteBtn, { timeout: 30000 }).should('be.visible');
    return this;
  }

  createNewNote() {
    cy.get(this.newNoteBtn).click();
    return this;
  }

  logout() {
    cy.get(this.userMenuBtn).click();
    cy.contains('button', /Sign out|Log out/i, { timeout: 15000 }).click();
    return this;
  }
}
