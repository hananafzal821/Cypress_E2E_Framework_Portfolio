describe('Broken Images', () => {
  it('detects broken image elements', () => {
    cy.visit('https://the-internet.herokuapp.com/broken_images')
    cy.get('img').each(($img) => {
      cy.wrap($img)
        .should('have.prop', 'naturalWidth')
        .then(w => {
          if (w === 0) cy.log('Broken image:', $img.attr('src'))
        })
    })
  })
})
