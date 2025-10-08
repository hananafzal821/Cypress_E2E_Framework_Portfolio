describe('Project sanity', () => {
  it('baseUrl resolves & app reachable', () => {
    expect(Cypress.config('baseUrl'), 'baseUrl set').to.be.a('string').and.not.be.empty
    cy.request('/').its('status').should('be.oneOf', [200, 301, 302])
  })

  it('env credentials loaded', () => {
    const creds = Cypress.env('credentials')
    expect(creds, 'credentials env exists').to.be.an('object')
    expect(creds.validUser.username).to.be.a('string').and.not.be.empty
    expect(creds.validUser.password).to.be.a('string').and.not.be.empty
  })

  it('fixtures load', () => {
    cy.fixture('contact').then(data => {
      expect(data).to.have.keys(['name','email','body'])
    })
  })

  it('custom commands wired', () => {
    cy.wrap(null).then(() => {
      expect(typeof cy.shouldHaveFlash, 'shouldHaveFlash').to.equal('function')
    })
  })
})
