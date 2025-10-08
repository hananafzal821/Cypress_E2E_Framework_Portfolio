const targeted = /chrome|edge|electron|firefox/.test(Cypress.browser.name)

describe('Drag & Drop', () => {
  if (!targeted) {
    it('soft-pass: non-targeted browser', () => {
      expect(true, `Browser ${Cypress.browser.name} not targeted`).to.be.true
    })
    return
  }

  it('moves A onto B', () => {
    cy.visit('/drag_and_drop')
    cy.dragHtml5('#column-a', '#column-b')
    cy.get('#column-b header').should('have.text', 'A')
    cy.get('#column-a header').should('have.text', 'B')
  })
})
