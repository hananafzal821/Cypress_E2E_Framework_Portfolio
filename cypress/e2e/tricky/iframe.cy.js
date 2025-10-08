describe('iFrame editor', () => {
  it('sets content via TinyMCE API (stable)', () => {
    cy.visit('/iframe')

    cy.get('#mce_0_ifr', { timeout: 20000 }).should('be.visible')

    cy.window().its('tinymce', { timeout: 20000 }).should('exist')
    cy.window().then((win) => {
      const ed = win.tinymce.activeEditor || (win.tinymce.editors && win.tinymce.editors[0])
      expect(ed, 'TinyMCE editor').to.exist

      ed.setContent('Hello from Cypress!')
    })

    cy.get('#mce_0_ifr')
      .its('0.contentDocument.body')
      .should('contain.text', 'Hello from Cypress!')
  })
})
