describe('Checkboxes & Dropdown', () => {
  it('toggles checkboxes', () => {
    cy.visit('/checkboxes')
    const boxes = '#checkboxes input[type="checkbox"]'
    cy.get(boxes).eq(0).uncheck().should('not.be.checked')
    cy.get(boxes).eq(1).check().should('be.checked')
  })

  it('selects a dropdown value', () => {
    cy.visit('/dropdown')
    cy.get('#dropdown').select('Option 2').should('have.value', '2')
  })
})
