describe('Form Validation', () => {
  it('/inputs number input', () => {
    cy.visit('https://the-internet.herokuapp.com/inputs')
    cy.get('input[type=number], input').as('num')
    cy.get('@num').clear().type('12345')
    cy.get('@num').should('have.value', '12345')
    cy.get('@num').clear().type('abc123')
    cy.get('@num').invoke('val').then(v => expect(v).to.contain('123'))
  })

  it('/dropdown selection', () => {
    cy.visit('https://the-internet.herokuapp.com/dropdown')
    cy.get('#dropdown').select('Option 2')
    cy.get('#dropdown').find(':selected').should('have.text', 'Option 2')
  })

  it('/checkboxes interactions', () => {
    cy.visit('https://the-internet.herokuapp.com/checkboxes')
    cy.get('#checkboxes input[type=checkbox]').eq(0).check().should('be.checked')
    cy.get('#checkboxes input[type=checkbox]').eq(1).uncheck().should('not.be.checked')
  })
})
