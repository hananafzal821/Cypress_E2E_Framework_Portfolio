describe('File Upload', () => {
  it('uploads a file successfully', () => {
    cy.visit('/upload')
    cy.get('#file-upload').attachFile('sample.txt') 
    cy.get('#file-submit').click()
    cy.contains('h3', 'File Uploaded!').should('be.visible')
    cy.contains('#uploaded-files', 'sample.txt').should('be.visible')
  })
})
