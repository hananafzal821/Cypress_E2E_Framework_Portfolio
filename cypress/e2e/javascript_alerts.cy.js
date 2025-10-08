describe('JavaScript Alerts', () => {
  beforeEach(() => cy.visit('https://the-internet.herokuapp.com/javascript_alerts'))

  it('JS Alert', () => {
    cy.on('window:alert', (txt) => expect(txt).to.include('I am a JS Alert'))
    cy.contains('button', 'Click for JS Alert').click()
    cy.get('#result').should('contain.text', 'You successfully clicked an alert')
  })

  it('JS Confirm — Cancel', () => {
    cy.on('window:confirm', () => false) 
    cy.contains('button', 'Click for JS Confirm').click()
    cy.get('#result').should('contain.text', 'You clicked: Cancel')
  })

  it('JS Prompt — enter text', () => {
    cy.window().then((win) => cy.stub(win, 'prompt').returns('Robia'))
    cy.contains('button', 'Click for JS Prompt').click()
    cy.get('#result').should('contain.text', 'Robia')
  })
})
