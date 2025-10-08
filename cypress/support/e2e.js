import './commands'
import './helpers'
import 'cypress-iframe'
import 'cypress-file-upload'
import 'cypress-real-events/support'

// keep it simple; no cy.intercept for now
beforeEach(() => {
  cy.viewport(1366, 768)
})
