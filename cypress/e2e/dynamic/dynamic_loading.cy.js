describe('Dynamic Loading — ultra-stable', () => {
  const waitForHelloWorld = () => {
    cy.contains('#finish', 'Hello World!', { timeout: 60000 })
      .should(($el) => {
        expect($el.text().trim()).to.eq('Hello World!')
      })
  }

  it('Example 1: element hidden then shown', () => {
    cy.visit('https://the-internet.herokuapp.com/dynamic_loading/1')
    cy.contains('#start button', 'Start').should('be.enabled').click({ force: true })
    waitForHelloWorld()
  })

  it('Example 2: element not present then added to DOM', () => {
    cy.visit('https://the-internet.herokuapp.com/dynamic_loading/2')
    cy.contains('#start button', 'Start').should('be.enabled').click({ force: true })
    waitForHelloWorld()
  })
})

describe('Network-aware wait demo', () => {
  it('waits on XHR before asserting', () => {
    cy.intercept('GET', '**/dynamic_loading/**').as('dyn')
    cy.visit('/dynamic_loading/2')
    cy.contains('#start button', 'Start').click()
    cy.wait('@dyn')
    cy.contains('#finish', 'Hello World!').should('be.visible')
  })
})
