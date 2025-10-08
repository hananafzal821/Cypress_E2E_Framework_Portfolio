describe('Auth smoke', () => {
  it('valid login works', () => {
    const { username, password } = Cypress.env('credentials').validUser
    cy.loginUI(username, password)
    cy.url().should('include', '/secure')
    cy.shouldHaveFlash('You logged into a secure area!')
  })

  it('invalid username shows error', () => {
    cy.loginUI('wrong', 'SuperSecretPassword!')
    cy.url().should('include', '/login')
    cy.shouldHaveFlash('Your username is invalid!')
  })
})
