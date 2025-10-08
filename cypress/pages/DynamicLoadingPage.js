export class DynamicLoadingPage {
  visitExample(num) {
    cy.visit(`/dynamic_loading/${num}`)
  }
  clickStart() {
    cy.contains('#start button', 'Start').click({ force: true })
  }
  assertHelloWorld() {
    cy.contains('#finish', 'Hello World!', { timeout: 30000 })
      .should(($el) => expect($el.text().trim()).to.eq('Hello World!'))
  }
}
