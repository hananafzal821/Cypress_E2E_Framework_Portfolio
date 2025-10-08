export class LoginPage {
  visit() { cy.visit('/login') }

  fillUser(u) {
    cy.get('#username').clear().type(u)
  }

  fillPass(p) {
    cy.get('#password').clear().type(p, { log: false }) 
  }

  submit() {
    cy.get('button[type=submit]').click()
  }

  assertFlash(expected) {
    cy.get('#flash', { timeout: 10000 })
      .should('be.visible')
      .should(($el) => {
        const t = $el.text().replace(/[×\n]/g, ' ').replace(/\s+/g, ' ').trim()
        expect(t).to.include(expected)
      })
  }
}
