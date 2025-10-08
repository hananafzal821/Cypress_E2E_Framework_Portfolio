import { LoginPage } from '../pages/LoginPage'
const login = new LoginPage()

describe('Authentication (POM)', () => {
  it('valid login', () => {
    login.visit()
    login.fillUser('tomsmith')
    login.fillPass('SuperSecretPassword!')
    login.submit()
    cy.url().should('include', '/secure')
    login.assertFlash('You logged into a secure area!')
  })

  it('invalid password', () => {
    login.visit()
    login.fillUser('tomsmith')
    login.fillPass('wrong')
    login.submit()
    login.assertFlash('Your password is invalid!')
  })
})
