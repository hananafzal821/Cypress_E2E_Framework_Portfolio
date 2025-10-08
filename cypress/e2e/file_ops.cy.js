describe('File Upload / Download', () => {

  it('uploads a file successfully', () => {
    cy.visit('https://the-internet.herokuapp.com/upload')

    cy.get('input#file-upload').selectFile('cypress/fixtures/sample.txt')
    cy.get('#file-submit').click()

    cy.contains('h3', 'File Uploaded!').should('be.visible')
    cy.get('#uploaded-files').should('contain.text', 'sample.txt')
  })

it('verifies a downloadable file returns 200', () => {
  cy.visit('https://the-internet.herokuapp.com/download')

  cy.get('#content a').first().then(($a) => {
    const href = $a.attr('href')
    expect(href).to.include('download')

    const url = new URL(href, 'https://the-internet.herokuapp.com').href

    cy.request({ url, timeout: 30000 })
      .its('status')
      .should('eq', 200)
  })
})

  })
