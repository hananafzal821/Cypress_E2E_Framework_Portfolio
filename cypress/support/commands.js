import LoginPage from '../pages/LoginPage'
Cypress.Commands.add('loginUI', (u, p) => {
  LoginPage.login(u, p)
})

Cypress.Commands.add('loginUI', (username, password) => {
  cy.visit('/login')
  cy.get('#username').clear().type(username)
  cy.get('#password').clear().type(password, { log: false })
  cy.get('button[type="submit"]').click()
})

Cypress.Commands.add('shouldHaveFlash', (partialText) => {
  cy.get('#flash', { timeout: 10000 })
    .should('be.visible')
    .should(($el) => {
      const t = $el.text()
        .replace(/[×\n]/g, ' ')  
        .replace(/\s+/g, ' ')    
        .trim()
      expect(t).to.include(partialText)
    })
})


Cypress.Commands.add('dragHtml5', (fromSel, toSel) => {
  cy.get(fromSel).then(($from) => {
    const from = $from[0]
    cy.get(toSel).then(($to) => {
      const to = $to[0]
      const dataTransfer = new DataTransfer()

      const fire = (el, type) =>
        el.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer }))

      fire(from, 'dragstart')
      fire(to, 'dragenter')
      fire(to, 'dragover')
      fire(to, 'drop')
      fire(from, 'dragend')
    })
  })
})

Cypress.Commands.add('getIframeBody', (selector) => {
  return cy
    .get(selector, { timeout: 20000 })
    .should('exist')
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap)
})


Cypress.Commands.add('getIframeBodyJQ', (selector) => {
  return cy.get(selector, { timeout: 20000 })
    .should(($ifr) => {
      const doc = $ifr[0].contentDocument
      expect(doc, 'iframe.contentDocument').to.exist
      expect(doc.readyState, 'iframe readyState').to.match(/interactive|complete/)
    })
    .then(($ifr) => {
      const $body = Cypress.$($ifr[0].contentDocument.body) 
      expect($body, 'iframe body').to.have.length(1)
      expect($body.text().length + $body.find('*').length, 'body not empty').to.be.greaterThan(0)
      return cy.wrap($body) 
    })
})


