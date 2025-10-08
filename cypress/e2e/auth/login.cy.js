describe('Authentication', () => {
  it('valid login → secure area', () => {
    const { username, password } = Cypress.env('credentials').validUser
    cy.loginUI(username, password)
    cy.url().should('include', '/secure')
    cy.get('h2').should('contain.text', 'Secure Area')
    cy.shouldHaveFlash('You logged into a secure area!')
  })

  it('invalid username', () => {
    cy.loginUI('wrong', 'SuperSecretPassword!')
    cy.url().should('include', '/login')
    cy.shouldHaveFlash('Your username is invalid!')
  })
})
