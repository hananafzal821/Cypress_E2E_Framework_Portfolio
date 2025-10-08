Cypress.Commands.add('safeClick', (selector) => {
  cy.get(selector).should('be.visible').and('not.be.disabled').click()
})

Cypress.Commands.add('withinIframe', (iframeSelector, cb) => {
  cy.get(iframeSelector)
    .its('0.contentDocument.body').should('not.be.empty')
    .then(cy.wrap)
    .within(cb)
})

