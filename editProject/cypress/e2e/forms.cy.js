describe('Forms', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234');
  });

  it('should create a new set (happy path)', () => {
    cy.get('[data-cy=create-set-input]').type('My New Set');
    cy.get('[data-cy=create-set-submit]').click();
    cy.get('[data-cy=create-set-success]').should('contain', 'Set created!');
  });

  it('should show error for empty Create Set input (unhappy path)', () => {
    cy.get('[data-cy=create-set-input]').clear();
    cy.get('[data-cy=create-set-submit]').click();
    cy.get('[data-cy=create-set-error]').should('contain', 'This field is required');
  });

  it('should show error for empty Add Card input (unhappy path)', () => {
    cy.get('[data-cy=add-card-input]').clear();
    cy.get('[data-cy=add-card-submit]').click();
    cy.get('[data-cy=add-card-error]').should('contain', 'This field is required');
  });
});
