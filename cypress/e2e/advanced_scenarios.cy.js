describe('Advanced Scenarios', () => {

  it('/hovers shows caption on hover', () => {
    cy.visit('https://the-internet.herokuapp.com/hovers')

    cy.get('.figure').first().scrollIntoView().realHover()

    cy.get('.figure').first()
      .find('.figcaption', { timeout: 8000 })
      .should('be.visible')
      .and(($cap) => {
        expect($cap.text().trim().length).to.be.greaterThan(0)
      })
  })

it('/iframe switch and type', () => {
  cy.visit('https://the-internet.herokuapp.com/iframe')

  const iframeSel = 'iframe#mce_0_ifr, iframe[id^="mce_"][id$="_ifr"]'

  cy.getIframeBodyJQ(iframeSel)        
    .invoke('removeClass', 'mce-content-readonly')
    .invoke('attr', 'contenteditable', 'true')
    .click({ force: true })            
    .type('{selectall}{backspace}', { delay: 0 })
    .type('Hello iframe!', { delay: 0 })
    .find('p')                         
    .should('have.text', 'Hello iframe!')

  cy.contains('h3', 'TinyMCE WYSIWYG').should('be.visible')
})

  it('/tables read a cell value', () => {
    cy.visit('https://the-internet.herokuapp.com/tables')
    cy.get('#table1 tbody tr').first().within(() => {
      cy.get('td').eq(2).invoke('text').should('match', /\w+@\w+\.\w+/)
    })
  })

  it('/context_menu right-click shows alert', () => {
    cy.visit('https://the-internet.herokuapp.com/context_menu')
    cy.on('window:alert', (txt) => expect(txt).to.include('You selected a context menu'))
    cy.get('#hot-spot').rightclick()
  })

  it('/disappearing_elements tolerate flakiness', () => {
    cy.visit('https://the-internet.herokuapp.com/disappearing_elements')
    cy.get('ul li a').then(($links) => {
      const texts = $links.toArray().map(el => el.textContent.trim())
      const hasGallery = texts.includes('Gallery')
      cy.log('Gallery present: ' + hasGallery)
    })
  })

  it('/infinite_scroll loads more on scroll', () => {
    cy.visit('https://the-internet.herokuapp.com/infinite_scroll')
    cy.get('.jscroll-added').its('length').then(initial => {
      cy.scrollTo('bottom')
      cy.wait(1000)
      cy.get('.jscroll-added').its('length').should('be.greaterThan', initial)
    })
  })

  it('/key_presses keyboard event', () => {
    cy.visit('https://the-internet.herokuapp.com/key_presses')
    cy.get('#target').click().type('{esc}')
    cy.get('#result').should('contain.text', 'ESC')
  })
})
