describe('Navigation', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234'); // تأكدي أن السيرفر شغال
  });

  it('should navigate to Home', () => {
    cy.get('[data-cy=menu-home]').click();
    cy.url().should('include', '/');
    cy.get('h1').should('contain', 'Study Night Flashcards');
  });

  it('should navigate to Card Set page', () => {
    cy.get('[data-cy=menu-card-set]').click();
    cy.url().should('include', '/card-set');
    cy.get('h2').should('contain', 'Your Card Sets');
  });

  it('should navigate to About page', () => {
    cy.get('[data-cy=menu-about]').click();
    cy.url().should('include', '/about');
    cy.get('h2').should('contain', 'About Study Night');
  });

  // Unhappy path: non-existing page
  it('should show 404 for invalid route', () => {
    cy.visit('http://localhost:1234/non-existing-page', { failOnStatusCode: false });
    cy.get('h1').should('contain', 'Page Not Found');
  });
});
