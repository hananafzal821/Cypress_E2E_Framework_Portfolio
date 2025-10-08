describe('Authentication', () => {
  const creds = Cypress.env('credentials')?.validUser || {
    username: 'tomsmith',
    password: 'SuperSecretPassword!',
  }

  it('valid login -> secure area', () => {
    cy.loginUI(creds.username, creds.password)
    cy.url().should('include', '/secure')
    cy.get('h2').should('contain.text', 'Secure Area')
    cy.shouldHaveFlash('You logged into a secure area!')
  })

  ;[
    { name: 'invalid username', u: 'wrong', p: creds.password, flash: 'Your username is invalid!' },
    { name: 'invalid password', u: creds.username, p: 'wrong', flash: 'Your password is invalid!' },
  ].forEach(({ name, u, p, flash }) => {
    it(name, () => {
      cy.loginUI(u, p)
      cy.url().should('include', '/login')         
      cy.shouldHaveFlash(flash)
    })
  })

  it('logout works', () => {
    cy.loginUI(creds.username, creds.password)
    cy.contains('a', 'Logout').click()
    cy.url().should('include', '/login')
    cy.shouldHaveFlash('You logged out of the secure area!')
  })

  it('HTTP Basic Auth', () => {
    cy.visit('https://admin:admin@the-internet.herokuapp.com/basic_auth')
    cy.contains('Congratulations!').should('be.visible')
  })
})
