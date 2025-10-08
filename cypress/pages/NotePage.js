export class NotePage {
  titleField = '[data-testid="note-title"]';
  bodyArea = '[data-testid="note-editor"]';
  notesListTitles = '[data-testid="note-list"]';

  writeNote(title, body) {
    cy.get(this.titleField).should('be.visible').type(title);
    cy.get(this.bodyArea).should('be.visible').type(body);
    return this;
  }

  verifyNoteInList(title) {
    cy.get(this.notesListTitles, { timeout: 20000 }).contains(title, { matchCase: false });
    return this;
  }
}
